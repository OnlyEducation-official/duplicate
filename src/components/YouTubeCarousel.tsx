import YouTubeCarouselClient from "./YouTubeCarouselClient";

interface Video {
  iframVideo: string;
  videoTitle: string;
  id: number;
}

interface YouTubeCarouselProps {
  data: {
    sideBarVideo?: Video[];
  };
}

export default function YouTubeCarousel({ data }: YouTubeCarouselProps) {
  const videos = data?.sideBarVideo ?? [];

  if (!videos.length) return null;

  return <YouTubeCarouselClient videos={videos} />;
}
