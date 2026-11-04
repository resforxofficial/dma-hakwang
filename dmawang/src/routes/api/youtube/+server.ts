import { API_KEY } from "$app/env/private";
import type { RequestHandler } from "@sveltejs/kit";

const VIDEO_IDS = {
    youtube: ["zUIWSoYkIFA", "-wc_zL4zPsk"],
    live: ["pbl7ykVkJTc", "yh00JpS1NvU"],
};

type Video = {
    id: string;
    snippet: {
        title: string;
        description: string;
        publishedAt: string;
        thumbnails: {
            default?: { url: string };
            medium?: { url: string };
            high?: { url: string };
            standard?: { url: string };
            maxres?: { url: string };
        };
    };
    liveStreamingDetails?: {
        actualStartTime?: string;
        scheduledStartTime?: string;
        actualEndTime?: string;
    };
};

export const GET: RequestHandler = async ({ fetch }) => {
    const ids = [...new Set([...VIDEO_IDS.youtube, ...VIDEO_IDS.live])];

    const url = new URL("https://www.googleapis.com/youtube/v3/videos");

    url.searchParams.set("part", "snippet,liveStreamingDetails");
    url.searchParams.set("id", ids.join(","));
    url.searchParams.set("key", API_KEY);

    const response = await fetch(url);
    const result = (await response.json()) as {
        items?: Video[];
        error?: {
            message?: string;
        };
    };

    if (!response.ok) {
        return Response.json(
            {
                error: result.error?.message ?? "YouTube API 요청 실패",
            },
            { status: response.status },
        );
    }

    const videos = result.items ?? [];

    const youtube = videos
        .filter((video) => VIDEO_IDS.youtube.includes(video.id))
        .sort(
            (a, b) =>
                Date.parse(b.snippet.publishedAt) - Date.parse(a.snippet.publishedAt),
        );

    const live = videos
        .filter((video) => VIDEO_IDS.live.includes(video.id))
        .sort((a, b) => {
            const aDate =
                a.liveStreamingDetails?.actualStartTime ??
                a.liveStreamingDetails?.scheduledStartTime ??
                a.snippet.publishedAt;

            const bDate =
                b.liveStreamingDetails?.actualStartTime ??
                b.liveStreamingDetails?.scheduledStartTime ??
                b.snippet.publishedAt;

            return Date.parse(bDate) - Date.parse(aDate);
        });

    return Response.json({
        youtube,
        live,
    });
};
