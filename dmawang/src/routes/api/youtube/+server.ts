import { API_KEY } from "$app/env/private";
import type { RequestHandler } from "@sveltejs/kit";

const VIDEO_IDS = {
    youtube: "일반영상_ID",
    live: "라이브영상_ID",
};

export const GET: RequestHandler = async ({ fetch }) => {
    const url = new URL("https://www.googleapis.com/youtube/v3/videos");

    url.searchParams.set("part", "snippet,liveStreamingDetails");
    url.searchParams.set("id", Object.values(VIDEO_IDS).join(","));
    url.searchParams.set("key", YOUTUBE_API_KEY);

    const response = await fetch(url);
    const result = await response.json();

    if (!response.ok) {
        return Response.json(
            { error: result.error?.message ?? "YouTube API 요청 실패" },
            { status: response.status },
        );
    }

    const videos = result.items ?? [];

    return Response.json({
        youtube:
            videos.find((video: { id: string }) => video.id === VIDEO_IDS.youtube) ??
            null,

        live:
            videos.find((video: { id: string }) => video.id === VIDEO_IDS.live) ??
            null,
    });
};
