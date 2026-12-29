import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ExternalLink, Music, Play } from "lucide-react";
import { useRef, useState } from "react";

const songs = [
  { id: "_WZJznA9EDk", title: "Enkai Ewalata", artist: "Resian Leperes", duration: "3:45" },
  { id: "yMyoFPLQZZ0", title: "Nampa Aai Enkai", artist: "Lydia Naserian", duration: "5:34" },
  { id: "AMypY1X1M4E", title: "Elototo", artist: "Everline Moipaai", duration: "3:11" },
];

export function MusicPlayer() {
  const [currentSong, setCurrentSong] = useState(0);
  const [playerOpen, setPlayerOpen] = useState(false);
  const playerRef = useRef<HTMLDivElement>(null);
  const selectedSong = songs[currentSong];

  const instruments = [
    {
      name: "Enkipaata",
      description: "Traditional horn made from kudu antelope",
      usage: "Used during ceremonies and celebrations"
    },
    {
      name: "Olarinkoi",
      description: "Wooden drum covered with animal hide",
      usage: "Provides rhythm for dances and songs"
    },
    {
      name: "Nkukuroi",
      description: "Ankle bells worn during dances",
      usage: "Creates rhythmic sounds during movements"
    },
    {
      name: "Voice",
      description: "The primary instrument in Maasai music",
      usage: "Harmonious chanting and call-response singing"
    }
  ];

  const selectSong = (index: number) => {
    if (index === currentSong) return;
    setCurrentSong(index);
    setPlayerOpen(false);
  };

  return (
    <section id="music" className="py-20 px-4 bg-gradient-to-br from-purple-50 via-fuchsia-50 to-pink-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <Music aria-hidden="true" className="w-12 h-12 text-red-700 mx-auto mb-4" />
          <h2 className="text-4xl md:text-5xl mb-4 text-gray-900">
            Maasai Music
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Explore Maasai music through official videos from the artists themselves.
          </p>
        </div>

        <div className="grid gap-5 mb-12 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <article className="min-w-0 rounded-2xl bg-[#281521] p-3 text-white shadow-xl sm:p-5">
            <div
              ref={playerRef}
              tabIndex={-1}
              aria-label={`${selectedSong.title} video player`}
              role="group"
              className="relative aspect-video overflow-hidden rounded-xl bg-black focus:outline-2 focus:outline-offset-4 focus:outline-white"
            >
              {playerOpen ? (
                <iframe
                  title={`${selectedSong.title} — ${selectedSong.artist} official music video`}
                  src={`https://www.youtube-nocookie.com/embed/${selectedSong.id}?autoplay=1`}
                  className="absolute inset-0 size-full"
                  allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setPlayerOpen(true);
                    playerRef.current?.focus();
                  }}
                  aria-label={`Play ${selectedSong.title} by ${selectedSong.artist}`}
                  className="group absolute inset-0 grid size-full place-items-center focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
                >
                  <ImageWithFallback
                    key={selectedSong.id}
                    src={`https://i.ytimg.com/vi/${selectedSong.id}/hqdefault.jpg`}
                    alt=""
                    className="absolute inset-0 size-full object-cover"
                  />
                  <span className="absolute inset-0 bg-black/30" aria-hidden="true" />
                  <span className="relative grid size-14 place-items-center rounded-full bg-red-800 text-white shadow-lg group-hover:bg-red-900 sm:size-16">
                    <Play aria-hidden="true" className="size-6 fill-current" />
                  </span>
                </button>
              )}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-2 px-2 pb-1 pt-5">
              <div aria-live="polite" aria-atomic="true">
                <p className="text-xs font-semibold uppercase tracking-widest text-rose-200">Official music video</p>
                <h3 className="mt-1 text-2xl sm:text-3xl">{selectedSong.title}</h3>
                <p className="mt-1 text-sm text-rose-100">{selectedSong.artist}</p>
              </div>
              <a
                href={`https://www.youtube.com/watch?v=${selectedSong.id}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Watch ${selectedSong.title} on YouTube (opens in a new tab)`}
                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-rose-200 px-3 text-sm font-medium text-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Watch on YouTube <ExternalLink aria-hidden="true" className="size-4" />
              </a>
            </div>
          </article>

          <aside aria-labelledby="maa-playlist-heading" className="min-w-0 rounded-2xl border border-rose-100 bg-white p-4 shadow-lg sm:p-6">
            <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-red-800">Official videos</p>
            <h3 id="maa-playlist-heading" className="text-2xl text-stone-900">The playlist</h3>
            <p className="mb-5 mt-1 text-sm text-stone-600">{songs.length} tracks · Choose a song to feature it</p>
            <ol className="space-y-2">
              {songs.map((song, index) => (
                <li key={song.id}>
                  <button
                    type="button"
                    aria-pressed={index === currentSong}
                    onClick={() => selectSong(index)}
                    className={`grid min-h-16 w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-xl border px-3 py-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700 ${
                      index === currentSong ? "border-red-700 bg-rose-50" : "border-stone-200 bg-white hover:bg-stone-50"
                    }`}
                  >
                    <span aria-hidden="true" className="font-mono text-sm text-red-800">{String(index + 1).padStart(2, "0")}</span>
                    <span className="min-w-0">
                      <span className="block font-semibold text-stone-900">{song.title}</span>
                      <span className="block text-sm text-stone-700">{song.artist}</span>
                    </span>
                    <span className="text-sm tabular-nums text-stone-700">{song.duration}</span>
                  </button>
                </li>
              ))}
            </ol>
          </aside>
        </div>

        <div className="mb-12">
          <div>
            <h3 className="text-2xl mb-6">Traditional Instruments</h3>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {instruments.map((instrument, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-lg p-4 shadow"
                >
                  <h4 className="text-lg mb-1 text-red-600">{instrument.name}</h4>
                  <p className="text-sm text-gray-600 mb-2">{instrument.description}</p>
                  <p className="text-xs text-gray-500">{instrument.usage}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Info Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl p-8 shadow-lg text-center"
        >
          <Music className="w-12 h-12 text-red-600 mx-auto mb-4" />
          <h3 className="text-2xl mb-4">Music is the Heart of Maasai Culture</h3>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Every aspect of Maasai life—from birth to death, from daily tasks to special ceremonies—is accompanied by music. 
            These songs preserve history, teach values, and strengthen community bonds.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
