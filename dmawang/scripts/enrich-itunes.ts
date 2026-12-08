import { readFile, writeFile } from "node:fs/promises";
import { Song, Dataset, ITunesResponse, ITunesResult } from "./ts/types.ts";

function normalize(value: string): string {
    return value
        .normalize("NFKC")
        .toLocaleLowerCase("ko-KR")
        .replace(/[\p{P}\p{S}\s]/gu, "");
}

function matchtitle(result: ITunesResult, song: Song): boolean {
    if (!result.trackName) {
        return false;
    }

    const titles = [song.title, ...song.titleAliases].map(normalize);
    return titles.includes(normalize(result.trackName));
}

function matchartist(result: ITunesResult, song: Song): boolean {
    if (!result.artistName) {
        return false;
    }

    const resultArtist = normalize(result.artistName);
    const artists = [...song.artists, ...song.artistAliases].map(normalize);
    return artists.some(
        (artist) =>
            artist.length > 0 &&
            (resultArtist === artist ||
                resultArtist.includes(artist) ||
                artist.includes(resultArtist)),
    );
}

async function searchitunes(song: Song): Promise<ITunesResult[]> {
    const countries = ["us", "kr"];

    for (const country of countries) {
        const url = new URL("https://itunes.apple.com/search");

        url.searchParams.set("term", song.title);
        url.searchParams.set("media", "music");
        url.searchParams.set("entity", "song");
        url.searchParams.set("country", country);
        url.searchParams.set("limit", "25");

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`iTunes API error ${response.status}: ${song.title}`);
        }

        const data = (await response.json()) as ITunesResponse;

        if (data.results?.length > 0) {
            console.log(`  storefront: ${country.toUpperCase()}`);
            return data.results;
        }
    }

    return [];
}

async function main(): Promise<void> {
    const inputPath = process.argv[2] ?? "src/lib/songs/2024.json";
    const outputPath = process.argv[3] ?? "src/lib/songs/24_enrich.json";
    const dataset = JSON.parse(await readFile(inputPath, "utf-8")) as Dataset;

    for (const [index, song] of dataset.songs.entries()) {
        console.log(`[${index + 1}/${dataset.songs.length}] ${song.title}`);
        try {
            const results = await searchitunes(song);
            const match = results.find(
                (result) => matchtitle(result, song) && matchartist(result, song),
            );
            if (match) {
                song.metadata = {
                    album: match.collectionName ?? null,
                    releaseDate: match.releaseDate?.slice(0, 10) ?? null,
                    artworkUrl:
                        match.artworkUrl100?.replace("100x100", "600x600") ?? null,
                    appleMusicUrl: match.trackViewUrl ?? null,
                    status: "matched",
                };
                console.log(`  matched: ${match.trackName} - ${match.artistName}`);
            } else {
                song.metadata.status = "review";
                console.warn("  review needed: no exact title + artist match");
            }
        } catch (error) {
            song.metadata.status = "review";
            console.error("  failed:", error);
        }
        if (index < dataset.songs.length - 1)
            await new Promise((resolve) => setTimeout(resolve, 3500));
    }

    await writeFile(outputPath, JSON.stringify(dataset, null, 2), "utf-8");
    const matched = dataset.songs.filter(
        (song) => song.metadata.status === "matched",
    ).length;
    console.log(`\n완료: ${outputPath}`);
    console.log(
        `정확히 매칭: ${matched}곡 / 검토 필요: ${dataset.songs.length - matched}곡`,
    );
}

main().catch((e: unknown) => {
    console.error(e);
    process.exitCode = 1;
});
