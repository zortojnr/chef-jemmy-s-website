"use client";

import { useEffect, useMemo, useState } from "react";

type VideoItem = {
  id: { videoId: string };
  snippet: {
    title: string;
    description: string;
    thumbnails: { medium?: { url: string } };
    publishedAt: string;
  };
};

export default function YouTubeLatest() {
  const apiKey = process.env.NEXT_PUBLIC_YOUTUBE_API_KEY || "";
  const channelIdEnv = process.env.NEXT_PUBLIC_YOUTUBE_CHANNEL_ID || "";
  const channelUrl = process.env.NEXT_PUBLIC_YOUTUBE_CHANNEL_URL || "";
  const [channelId, setChannelId] = useState<string>(channelIdEnv);
  const [videos, setVideos] = useState<VideoItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handle = useMemo(() => {
    // Extract handle from URL like https://www.youtube.com/@ChefJemmy
    const match = channelUrl.match(/@([A-Za-z0-9_\-.]+)/);
    return match?.[1] || "";
  }, [channelUrl]);

  useEffect(() => {
    async function resolveChannelId() {
      if (!apiKey) return;
      if (channelIdEnv) {
        setChannelId(channelIdEnv);
        return;
      }
      if (!handle) return;
      try {
        setLoading(true);
        setError(null);
        // Search for the channel by handle/name to retrieve the channelId
        const searchUrl = `https://www.googleapis.com/youtube/v3/search?part=snippet&type=channel&q=${encodeURIComponent(handle)}&maxResults=1&key=${apiKey}`;
        const res = await fetch(searchUrl);
        const data = await res.json();
        const foundId = data?.items?.[0]?.id?.channelId;
        if (foundId) {
          setChannelId(foundId);
        } else {
          setError("Could not resolve channel ID");
        }
      } catch (e: any) {
        setError(e?.message || "Failed to resolve channel ID");
      } finally {
        setLoading(false);
      }
    }
    resolveChannelId();
  }, [apiKey, handle, channelIdEnv]);

  useEffect(() => {
    async function fetchLatest() {
      if (!apiKey || !channelId) return;
      try {
        setLoading(true);
        setError(null);
        const url = `https://www.googleapis.com/youtube/v3/search?part=snippet&channelId=${channelId}&order=date&type=video&maxResults=6&key=${apiKey}`;
        const res = await fetch(url);
        const data = await res.json();
        const items: VideoItem[] = data?.items || [];
        setVideos(items);
      } catch (e: any) {
        setError(e?.message || "Failed to load videos");
      } finally {
        setLoading(false);
      }
    }
    fetchLatest();
  }, [apiKey, channelId]);

  if (!apiKey) {
    return (
      <div className="mt-6">
        <p className="font-body text-sm text-[var(--color-charcoal)]">To show latest uploads, set NEXT_PUBLIC_YOUTUBE_API_KEY in your environment.</p>
      </div>
    );
  }

  return (
    <div className="mt-6">
      <h2 className="heading text-2xl mb-4">Latest Uploads</h2>
      {loading && <p className="font-body">Loading videos...</p>}
      {error && <p className="font-body text-red-600">{error}</p>}
      {!loading && !error && videos.length === 0 && (
        <p className="font-body text-sm text-[var(--color-charcoal)]">No videos found yet.</p>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {videos.map((v) => {
          const vid = v.id?.videoId;
          const thumb = v.snippet?.thumbnails?.medium?.url;
          const title = v.snippet?.title;
          return (
            <a key={vid} href={`https://www.youtube.com/watch?v=${vid}`} target="_blank" rel="noreferrer" className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
              <div className="relative w-full h-48">
                {thumb ? (
                  <img src={thumb} alt={title} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full bg-gray-100" />
                )}
              </div>
              <div className="p-4">
                <h3 className="font-heading text-[var(--color-cocoa)] text-lg line-clamp-2">{title}</h3>
              </div>
            </a>
          );
        })}
      </div>
    </div>
  );
}