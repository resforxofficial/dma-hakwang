type Song = {
    id: string;
    title: string;
    titleAliases: string[];
    artists: string[];
    artistAliases: string[];
    chartYear: number;
    chart: { source: string; rank: number; score: number };
    metadata: {
        album: string | null;
        releaseDate: string | null;
        artworkUrl: string | null;
        appleMusicUrl: string | null;
        status: "pending" | "matched" | "review";
    };
};

type Dataset = {
    year: number;
    chartName: string;
    scope: string;
    source: Record<string, string>;
    songs: Song[];
};

type ITunesResult = {
    trackName?: string;
    artistName?: string;
    collectionName?: string;
    releaseDate?: string;
    artworkUrl100?: string;
    trackViewUrl?: string;
};

type ITunesResponse = { resultCount: number; results: ITunesResult[] };

export type { Song, Dataset, ITunesResponse, ITunesResult };
