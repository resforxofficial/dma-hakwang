function toggleMode(isModeActive: boolean): boolean {
    const nextMode = !isModeActive;

    localStorage.setItem("theme", nextMode ? "dark" : "light");
    document.documentElement.classList.toggle("dark", nextMode);

    return nextMode;
}

import type { YoutubeResponse } from "#lib/index.ts";

async function loadVideos(): Promise<YoutubeResponse> {
    const response = await fetch("/api/youtube");

    if (!response.ok) {
        throw new Error("영상을 불러오지 못했어요.");
    }

    return (await response.json()) as YoutubeResponse;
}

export { toggleMode, loadVideos };
