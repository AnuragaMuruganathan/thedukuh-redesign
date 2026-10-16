"use client";

import { useState } from "react";
import { Play } from "lucide-react";

export type Video = { id: string; title: string };

/**
 * Click-to-play YouTube grid. Only a thumbnail loads up front; the player iframe (and YouTube's ~1MB of
 * scripts) loads when a video is actually played. Uses youtube-nocookie.com for the embed.
 */
export function VideoGrid({ videos }: { videos: Video[] }) {
  const [playing, setPlaying] = useState<string | null>(null);

  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {videos.map((v) => (
        <li key={v.id}>
          <div className="relative aspect-video overflow-hidden rounded-2xl bg-night">
            {playing === v.id ? (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0`}
                title={v.title}
                allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 size-full"
              />
            ) : (
              <button
                type="button"
                onClick={() => setPlaying(v.id)}
                aria-label={`Play video: ${v.title}`}
                className="group absolute inset-0 cursor-pointer"
              >
                {/* Plain img: YouTube already serves a sized JPEG, so it doesn't need Next's image optimizer. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`}
                  alt=""
                  loading="lazy"
                  className="size-full object-cover transition duration-700 group-hover:scale-105"
                />
                <span aria-hidden className="absolute inset-0 bg-night/25 transition-colors group-hover:bg-night/40" />
                <span aria-hidden className="absolute left-1/2 top-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-saffron text-night shadow-xl transition-transform group-hover:scale-110">
                  <Play className="ml-1 size-7 fill-current" />
                </span>
              </button>
            )}
          </div>
          <p className="mt-3 text-[15px] font-semibold leading-snug text-night">{v.title}</p>
        </li>
      ))}
    </ul>
  );
}
