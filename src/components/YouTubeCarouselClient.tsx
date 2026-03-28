// YouTubeCarouselClient.tsx
"use client";

import Image from "next/image";
import { useMemo, useState } from "react";

interface Video {
  iframVideo: string;
  videoTitle: string;
  id: number;
}

interface YouTubeCarouselClientProps {
  videos: Video[];
}

type LitePlayerProps = {
  embedUrl: string;
  title: string;
  autoplay?: boolean;
  className?: string;
};

function extractYouTubeEmbedUrl(str: string): string | null {
  const m = str.match(
    /(https?:\/\/)?(www\.)?youtube\.com\/embed\/([a-zA-Z0-9_-]+)/,
  );
  return m ? `https://www.youtube.com/embed/${m[3]}` : null;
}

function getYouTubeIdFromEmbed(str: string): string | null {
  const m = str.match(/youtube\.com\/embed\/([a-zA-Z0-9_-]+)/);
  return m?.[1] ?? null;
}

function getThumbUrl(video: Video) {
  const embed = extractYouTubeEmbedUrl(video.iframVideo);
  const id = embed ? getYouTubeIdFromEmbed(embed) : null;
  return id ? `https://i.ytimg.com/vi/${id}/mqdefault.jpg` : "";
}

function YouTubeLite({
  embedUrl,
  title,
  autoplay = false,
  className,
}: LitePlayerProps) {
  const [play, setPlay] = useState(false);
  const videoId = useMemo(() => getYouTubeIdFromEmbed(embedUrl), [embedUrl]);

  if (!videoId) return null;

  const thumb = `https://i.ytimg.com/vi/${videoId}/mqdefault.jpg`;
  const iframeSrc = `${embedUrl}?autoplay=${autoplay ? 1 : 0}&mute=1&playsinline=1`;

  return (
    <div
      className={`relative w-full aspect-video rounded-t-lg overflow-hidden ${className ?? ""}`}
    >
      {play ? (
        <iframe
          className="w-full h-full"
          src={iframeSrc}
          title={title}
          frameBorder="0"
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlay(true)}
          className="absolute inset-0 w-full h-full"
          aria-label={`Play ${title}`}
        >
          <Image
            src={thumb}
            alt={title}
            fill
            sizes="(max-width: 768px) 100vw, 900px"
            quality={75}
            className="object-cover"
          />
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="rounded-full bg-black/60 text-white px-4 py-2 text-sm">
              ▶ Play
            </span>
          </span>
        </button>
      )}
    </div>
  );
}

export default function YouTubeCarouselClient({
  videos,
}: YouTubeCarouselClientProps) {
  const [selected, setSelected] = useState<Video>(videos[0]);

  const selectedEmbedUrl = useMemo(() => {
    if (!selected?.iframVideo) return null;
    return extractYouTubeEmbedUrl(selected.iframVideo);
  }, [selected]);

  return (
    <section className="bg-gray-50 border-b relative md:px-8 lg:px-12">
      <div className="px-4 py-5 sm:py-9 md:py-9 md:mt-6 mb-6 container max-w-[1300px]">
        <div className="text-center mb-10 bg-gray-50 z-10 py-2">
          <h2 className="text-dark md:text-3xl text-xl sm:text-2xl pl-2 lg:pl-0 font-bold inline-block">
            Learn from Experts on YouTube
          </h2>
          <p className="text-gray-600 text-base max-w-2xl mx-auto mt-3">
            Watch Exclusive Career Guidance Sessions Curated for Students in
            Engineering, Medical, Law, Pharmacy, and more.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:h-[60vh]">
          <div className="md:col-span-9">
            {selected && selectedEmbedUrl && (
              <div className="bg-white rounded-lg shadow-md transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                <div className="md:h-[60vh]">
                  <YouTubeLite
                    embedUrl={selectedEmbedUrl}
                    title={selected.videoTitle}
                    autoplay={false}
                    className="md:h-[60vh]"
                  />
                </div>

                <div className="px-4 py-2">
                  <h3 className="text-lg font-semibold text-gray-800 leading-tight line-clamp-2">
                    {selected.videoTitle}
                  </h3>
                </div>
              </div>
            )}
          </div>

          <div
            className="hidden md:grid grid-cols-2 md:grid-cols-1 gap-4 md:col-span-3 overflow-y-auto overflow-x-hidden"
            style={{ scrollbarWidth: "thin" }}
          >
            {videos.map((video, index) => {
              const isActive = selected?.iframVideo === video.iframVideo;
              const thumb = getThumbUrl(video);

              return (
                <button
                  type="button"
                  key={video.id ?? index}
                  onClick={() => setSelected(video)}
                  className={`text-left relative bg-white rounded-lg shadow-md transition-all duration-300 hover:shadow-xl hover:-translate-y-1 cursor-pointer ${
                    isActive ? "ring-2 ring-blue-500 scale-[1.02]" : ""
                  }`}
                >
                  <div className="relative w-full aspect-video rounded-t-lg overflow-hidden">
                    {thumb ? (
                      <Image
                        src={thumb}
                        alt={video.videoTitle}
                        fill
                        sizes="(max-width: 1024px) 50vw, 300px"
                        quality={70}
                        className="object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-gray-200" />
                    )}
                  </div>

                  {isActive && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center rounded-lg">
                      <div className="flex flex-col items-center space-y-1 animate-pulse">
                        <span className="text-white text-xs bg-blue-600 px-2 py-1 rounded-full">
                          ▶ Selected
                        </span>
                        <div className="w-6 h-6 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
                      </div>
                    </div>
                  )}

                  <div className="px-3 py-1">
                    <h4 className="text-sm font-semibold text-gray-800 leading-tight line-clamp-2">
                      {video.videoTitle}
                    </h4>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="grid md:hidden grid-cols-2 gap-4 lg:col-span-6">
            {videos.slice(0, 4).map((video, index) => {
              const isActive = selected?.iframVideo === video.iframVideo;
              const thumb = getThumbUrl(video);

              return (
                <button
                  type="button"
                  key={video.id ?? index}
                  onClick={() => setSelected(video)}
                  className={`text-left relative bg-white rounded-lg shadow-md overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 cursor-pointer ${
                    isActive ? "ring-2 ring-blue-500 scale-[1.02]" : ""
                  }`}
                >
                  <div className="relative w-full aspect-video rounded-t-lg overflow-hidden">
                    {thumb ? (
                      <Image
                        src={thumb}
                        alt={video.videoTitle}
                        fill
                        sizes="50vw"
                        quality={70}
                        className="object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-gray-200" />
                    )}
                  </div>

                  {isActive && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                      <div className="flex flex-col items-center space-y-1 animate-pulse">
                        <span className="text-white text-xs bg-blue-600 px-2 py-1 rounded-full">
                          ▶ Selected
                        </span>
                        <div className="w-6 h-6 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
                      </div>
                    </div>
                  )}

                  <div className="px-3 py-1">
                    <h4 className="text-sm font-semibold text-gray-800 leading-tight line-clamp-2">
                      {video.videoTitle}
                    </h4>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex relative justify-center mt-10 md:mt-20">
          <a
            href="https://www.youtube.com/@onlyeducationofficial"
            target="_blank"
            rel="noopener noreferrer"
            className="text-md rounded-md px-6 py-2 bg-blue-500 text-white hover:bg-blue-600 transition duration-300 ease-in-out shadow-md"
          >
            View All Videos on YouTube
          </a>
        </div>
      </div>
    </section>
  );
}