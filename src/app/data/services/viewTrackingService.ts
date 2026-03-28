// src/services/viewTrackingService.ts

const STRAPI_URL = process.env.NEXT_PUBLIC_API_URL;
const STRAPI_TOKEN = process.env.NEXT_PUBLIC_STRAPI_TOKEN;
const CACHE_DURATION = 3600000; // 1 hour in milliseconds
const BATCH_INTERVAL = 30000; // 30 seconds for batching requests;

interface BatchItem {
  articleId: string;
  timestamp: number;
}

interface StrapiViewTrackAttributes {
  item_id: string;
  contentt_type: string;
  total_views: number;
  createdAt?: string;
  updatedAt?: string;
  publishedAt?: string;
}

interface StrapiViewTrackItem {
  id: string;
  attributes: StrapiViewTrackAttributes;
}

interface StrapiCollectionResponse<T> {
  data: T[];
  meta?: {
    pagination?: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}

interface StrapiSingleResponse<T> {
  data: T;
  meta?: Record<string, unknown>;
}

class ViewTrackingService {
  private static instance: ViewTrackingService;
  private memoryCache: Map<string, { views: number; timestamp: number }>;
  private batchQueue: BatchItem[];
  private batchTimeout: NodeJS.Timeout | null;

  private constructor() {
    this.memoryCache = new Map();
    this.batchQueue = [];
    this.batchTimeout = null;
    this.setupBatchProcessing();
  }

  public static getInstance(): ViewTrackingService {
    if (!ViewTrackingService.instance) {
      ViewTrackingService.instance = new ViewTrackingService();
    }
    return ViewTrackingService.instance;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {},
    queryParams?: Record<string, string>
  ): Promise<T> {
    if (!STRAPI_URL) {
      throw new Error("NEXT_PUBLIC_API_URL is not defined");
    }

    const url = new URL(`${STRAPI_URL}${endpoint}`);

    if (queryParams) {
      Object.entries(queryParams).forEach(([key, value]) => {
        url.searchParams.append(key, value);
      });
    }

    const response = await fetch(url.toString(), {
      ...options,
      headers: {
        Authorization: `Bearer ${STRAPI_TOKEN}`,
        "Content-Type": "application/json",
        ...(options.headers || {}),
      },
    });

    const contentType = response.headers.get("content-type") || "";
    const isJson = contentType.includes("application/json");

    if (!response.ok) {
      const errorBody = isJson ? await response.json() : await response.text();
      throw new Error(
        typeof errorBody === "string"
          ? errorBody
          : errorBody?.error?.message || "Request failed"
      );
    }

    return isJson ? await response.json() : ({} as T);
  }

  private getLocalStorageKey(articleId: string): string {
    return `view_track_${articleId}`;
  }

  private isRecentlyViewed(articleId: string): boolean {
    const memCache = this.memoryCache.get(articleId);
    if (memCache && Date.now() - memCache.timestamp < CACHE_DURATION) {
      return true;
    }

    if (typeof window === "undefined") return false;

    const key = this.getLocalStorageKey(articleId);
    const stored = localStorage.getItem(key);

    if (!stored) return false;

    try {
      const { timestamp } = JSON.parse(stored) as { timestamp: number };
      return Date.now() - timestamp < CACHE_DURATION;
    } catch {
      return false;
    }
  }

  private setRecentlyViewed(articleId: string, views: number): void {
    const timestamp = Date.now();

    this.memoryCache.set(articleId, {
      views,
      timestamp,
    });

    if (typeof window === "undefined") return;

    const key = this.getLocalStorageKey(articleId);
    localStorage.setItem(
      key,
      JSON.stringify({
        timestamp,
        views,
      })
    );
  }

  private setupBatchProcessing(): void {
    const processBatch = async () => {
      if (this.batchQueue.length === 0) return;

      const batchToProcess = [...this.batchQueue];
      this.batchQueue = [];

      const groupedUpdates = batchToProcess.reduce((acc, item) => {
        acc[item.articleId] = (acc[item.articleId] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);

      for (const [articleId, incrementBy] of Object.entries(groupedUpdates)) {
        try {
          const existingView = await this.getArticleViews(articleId);
          const trackId = await this.getOrCreateTrackId(articleId);

          if (trackId) {
            await this.request<StrapiSingleResponse<StrapiViewTrackItem>>(
              `/api/view-tracks/${trackId}`,
              {
                method: "PUT",
                body: JSON.stringify({
                  data: {
                    total_views: existingView + incrementBy,
                  },
                }),
              }
            );
          }
        } catch (error) {
          console.error(
            `Error processing batch update for article ${articleId}:`,
            error
          );
        }
      }
    };

    setInterval(processBatch, BATCH_INTERVAL);
  }

  private async getOrCreateTrackId(articleId: string): Promise<string | null> {
    try {
      const existing = await this.request<
        StrapiCollectionResponse<StrapiViewTrackItem>
      >("/api/view-tracks", {
        method: "GET",
      }, {
        "filters[item_id][$eq]": articleId,
        "filters[contentt_type][$eq]": "articles",
      });

      if (existing.data.length > 0) {
        return existing.data[0].id;
      }

      const created = await this.request<StrapiSingleResponse<StrapiViewTrackItem>>(
        "/api/view-tracks",
        {
          method: "POST",
          body: JSON.stringify({
            data: {
              item_id: articleId,
              contentt_type: "articles",
              total_views: 0,
            },
          }),
        }
      );

      return created.data.id;
    } catch (error) {
      console.error("Error getting/creating track ID:", error);
      return null;
    }
  }

  public async trackArticleView(articleId: string): Promise<number> {
    try {
      if (this.isRecentlyViewed(articleId)) {
        const cachedData = this.memoryCache.get(articleId);
        return cachedData?.views || 0;
      }

      this.batchQueue.push({
        articleId,
        timestamp: Date.now(),
      });

      const currentViews = await this.getArticleViews(articleId);

      this.setRecentlyViewed(articleId, currentViews + 1);

      return currentViews + 1;
    } catch (error) {
      console.error("Error tracking view:", error);
      return 0;
    }
  }

  public async getArticleViews(articleId: string): Promise<number> {
    try {
      const cachedData = this.memoryCache.get(articleId);
      if (cachedData && Date.now() - cachedData.timestamp < CACHE_DURATION) {
        return cachedData.views;
      }

      const response = await this.request<
        StrapiCollectionResponse<StrapiViewTrackItem>
      >("/api/view-tracks", {
        method: "GET",
      }, {
        "filters[item_id][$eq]": articleId,
        "filters[contentt_type][$eq]": "articles",
      });

      const viewData = response.data[0];
      const views = viewData ? viewData.attributes.total_views : 0;

      this.setRecentlyViewed(articleId, views);

      return views;
    } catch (error) {
      console.error("Error fetching views:", error);
      return 0;
    }
  }

  public formatViews(views: number): string {
    if (views >= 1000000) {
      return `${(views / 1000000).toFixed(1)}M`;
    }
    if (views >= 1000) {
      return `${(views / 1000).toFixed(1)}K`;
    }
    return views.toString();
  }
}

export const viewTrackingService = ViewTrackingService.getInstance();

export const { trackArticleView, getArticleViews, formatViews } =
  viewTrackingService;