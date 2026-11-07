function toggleMode(isModeActive: boolean): boolean {
    const nextMode = !isModeActive;

    localStorage.setItem("theme", nextMode ? "dark" : "light");
    document.documentElement.classList.toggle("dark", nextMode);

    return nextMode;
}

import type { YoutubeResponse } from "#lib/index.ts";

let cachedVideos: YoutubeResponse | null = null;
let cachedAt = 0;
let pendingRequest: Promise<YoutubeResponse> | null = null;

const CACHE_DURATION = 5 * 60 * 1000; // 5분

async function loadVideos(): Promise<YoutubeResponse> {
    // 캐시가 유효하면 재사용
    if (cachedVideos && Date.now() - cachedAt < CACHE_DURATION) {
        return cachedVideos;
    }

    // 이미 요청 중이라면 진행 중인 요청 재사용
    if (pendingRequest) {
        return pendingRequest;
    }

    pendingRequest = (async () => {
        const response = await fetch("/api/youtube");

        if (!response.ok) {
            throw new Error("영상을 불러오지 못했어요.");
        }

        const data = (await response.json()) as YoutubeResponse;

        cachedVideos = data;
        cachedAt = Date.now();

        return data;
    })();

    try {
        return await pendingRequest;
    } finally {
        pendingRequest = null;
    }
}

export { toggleMode, loadVideos };
