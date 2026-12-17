import { agency } from "@/data/site";

/**
 * Latest videos from the Kasana Real Estate YouTube channel, fetched
 * server-side from YouTube's public RSS feed (no API key needed) and
 * re-checked hourly. Falls back to the single known video on any failure.
 */

export interface YoutubeVideo {
  id: string;
  title: string;
  thumbnail: string;
  url: string;
  published?: string;
}

function decodeEntities(s: string): string {
  return s
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)));
}

const fallback: YoutubeVideo[] = [
  {
    id: agency.youtubeVideoId,
    title: "DHA Gujranwala Property Guide | Plots, Files & Investment | Kasana Real Estate",
    thumbnail: `https://i.ytimg.com/vi/${agency.youtubeVideoId}/hqdefault.jpg`,
    url: agency.youtubeUrl,
  },
];

export async function getLatestVideos(limit = 6): Promise<YoutubeVideo[]> {
  try {
    const res = await fetch(
      `https://www.youtube.com/feeds/videos.xml?channel_id=${agency.youtubeChannelId}`,
      { next: { revalidate: 3600 } }
    );
    if (!res.ok) return fallback;
    const xml = await res.text();
    const entries = xml.split("<entry>").slice(1);
    const videos: YoutubeVideo[] = [];
    for (const entry of entries) {
      const id = entry.match(/<yt:videoId>([^<]+)<\/yt:videoId>/)?.[1]?.trim();
      const title = entry.match(/<title>([^<]*)<\/title>/)?.[1];
      const published = entry.match(/<published>([^<]+)<\/published>/)?.[1];
      if (!id || !title) continue;
      videos.push({
        id,
        title: decodeEntities(title),
        thumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
        url: `https://www.youtube.com/watch?v=${id}`,
        published,
      });
      if (videos.length >= limit) break;
    }
    return videos.length > 0 ? videos : fallback;
  } catch {
    return fallback;
  }
}
