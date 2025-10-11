import type { Metadata } from "next";
import YouTubeLatest from "@/components/YouTubeLatest";

export const metadata: Metadata = {
  title: "YouTube - Chef Jemmy",
  description: "YouTube playlists and highlights.",
};

export default function YouTubePage() {
  const channelUrl = process.env.NEXT_PUBLIC_YOUTUBE_CHANNEL_URL || "https://www.youtube.com/@ChefJemmy";
  const playlistId = process.env.NEXT_PUBLIC_YOUTUBE_PLAYLIST_ID || "https://www.youtube.com/@ChefJemmy/playlists";
  return (
    <div className="section">
      <div className="container-padded">
        <h1 className="heading text-4xl mb-6">YouTube</h1>
        <div className="flex justify-between items-center mb-4">
          <a href={channelUrl} target="_blank" rel="noreferrer" className="btn btn-accent">Visit Channel</a>
        </div>
        {playlistId ? (
          <div className="aspect-video w-full rounded-xl overflow-hidden shadow">
            <iframe
              src={`https://www.youtube.com/embed/videoseries?list=${playlistId}`}
              title="Chef Jemmy Playlist"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
            />
          </div>
        ) : (
          <p className="font-body text-sm text-[var(--color-charcoal)] mt-2">Playlist embed will appear here when NEXT_PUBLIC_YOUTUBE_PLAYLIST_ID is configured.</p>
        )}
         <YouTubeLatest />
      </div>
    </div>
  );
}