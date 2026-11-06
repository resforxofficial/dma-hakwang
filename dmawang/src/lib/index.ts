// place files you want to import through the `#lib` alias in this folder.
interface YoutubeVideo {
  id: string;
  snippet: {
    title: string;
    description: string;
    publishedAt: string;
    thumbnails: {
      medium?: { url: string };
      high?: { url: string };
    };
  };
}

interface YoutubeResponse {
  youtube: YoutubeVideo[];
  live: YoutubeVideo[];
}

interface Link {
  href: string;
  label: string;
  external?: boolean;
}

export type { YoutubeResponse, YoutubeVideo, Link };
