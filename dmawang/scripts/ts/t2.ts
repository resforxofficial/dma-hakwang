type EnrichedSong = {
    id: string;
    title: string;
    artists: string[];
    titleAliases: string[];
    artistAliases: string[];
    chartYear: number;
    chart: {
        source: string;
        rank: number;
        score: number;
    };
    metadata: {
        album: string | null;
        releaseDate: string | null;
        artworkUrl: string | null;
        appleMusicUrl: string | null;
        status: string;
    };
};

type EnrichedData = {
    year: number;
    songs: EnrichedSong[];
};

export { EnrichedData, EnrichedSong };
