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

type AboutCandidate = {
  title: string;
  thumbnail?: string;
  description: string;
};

type AboutRecord = {
  type: string;
  text: string;
  tone: "blue" | "gray" | "orange";
  actionLabel?: string;
  actionUrl?: string;
};

type AboutEntry = {
  title: string;
  subtitle?: string;
  thumbnail: string;
  externalUrl?: string;
  externalLabel?: string;
  records: AboutRecord[];
  candidates?: AboutCandidate[];
};

type AboutSection = {
  id: string;
  title: string;
  meta: string[];
  groupLabel?: string;
  entries: AboutEntry[];
};

export type { YoutubeResponse, YoutubeVideo, Link, AboutRecord, AboutEntry, AboutSection };
