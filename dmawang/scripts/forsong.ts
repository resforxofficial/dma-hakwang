import { readFile, writeFile } from "node:fs/promises";
import { EnrichedData, EnrichedSong } from "./ts/t2.ts";

async function main() {
    const inputPath = process.argv[2] ?? "src/lib/songs/24_enrich.json";
    const outputPath = process.argv[3] ?? "src/lib/songs/pret.json";

    if (!inputPath || !outputPath) {
        throw new Error(
            "사용법: npx tsx scripts/format-songs.ts [입력 JSON] [출력 JSON]",
        );
    }

    const raw = await readFile(inputPath, "utf-8");
    const data = JSON.parse(raw) as EnrichedData;
    const songs = data.songs.map((song) => ({
        id: song.id,
        title: song.title,
        artist: song.artists.join(", "),
        thumbnail: song.metadata.artworkUrl,
        album: song.metadata.album,
        releaseDate: song.metadata.releaseDate,
        chartYear: song.chartYear,
        rank: song.chart.rank,
        score: song.chart.score,
        musicUrl: song.metadata.appleMusicUrl,
        aliases: [...song.titleAliases, ...song.artistAliases],
    }));

    const result = {
        year: data.year,
        total: songs.length,
        songs
    };

    await writeFile(
        outputPath,
        JSON.stringify(result, null, 2),
        "utf-8"
    );

    console.log("du");
    console.log(`총 ${songs.length}곡`);
}

main().catch((e: unknown) => {
    console.error(e);
    process.exitCode = 1;
});
