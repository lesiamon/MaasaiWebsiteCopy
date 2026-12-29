import { ExternalLink, Play } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useRef, useState } from "react";

const video = {
  id: "2zuXCgCt4gg",
  title: "MAASAI TRIBE: Origin and Culture [Kenya and Tanzania]",
  channel: "The African Script",
  duration: "7:07",
};

export function VideoSection() {
  const [playerOpen, setPlayerOpen] = useState(false);
  const playerRef = useRef<HTMLDivElement>(null);

  return (
    <section aria-labelledby="culture-video-heading" className="py-20 px-4 bg-black text-white">
      <div className="max-w-7xl mx-auto">
        <h2 id="culture-video-heading" className="text-4xl md:text-5xl text-center mb-10">
          Experience Our Culture
        </h2>
        
        <figure className="max-w-5xl mx-auto">
          <div
            ref={playerRef}
            tabIndex={-1}
            role="group"
            aria-label="Maasai culture video player"
            className="relative aspect-video overflow-hidden rounded-2xl bg-gray-900 focus:outline-2 focus:outline-offset-4 focus:outline-white"
          >
            {playerOpen ? (
              <iframe
                title={video.title}
                src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1`}
                className="absolute inset-0 size-full"
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
            ) : (
              <button
                type="button"
                aria-label={`Play ${video.title}`}
                onClick={() => {
                  setPlayerOpen(true);
                  playerRef.current?.focus();
                }}
                className="group absolute inset-0 grid size-full place-items-center focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
              >
                <ImageWithFallback
                  src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
                  alt=""
                  className="absolute inset-0 size-full object-cover"
                />
                <span className="absolute inset-0 bg-black/25" aria-hidden="true" />
                <span className="relative grid size-16 place-items-center rounded-full bg-red-800 text-white shadow-lg group-hover:bg-red-900 sm:size-20">
                  <Play aria-hidden="true" className="ml-1 size-7 fill-current sm:size-9" />
                </span>
              </button>
            )}
          </div>
          <figcaption className="mt-5 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="text-lg sm:text-xl">{video.title}</h3>
              <p className="mt-1 text-sm text-stone-300">{video.channel} · {video.duration}</p>
            </div>
            <a
              href={`https://www.youtube.com/watch?v=${video.id}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Watch ${video.title} on YouTube (opens in a new tab)`}
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-stone-400 px-4 text-sm font-medium hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Watch on YouTube <ExternalLink aria-hidden="true" className="size-4" />
            </a>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
