import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Music, Play, Pause, SkipForward, SkipBack, Volume2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface Song {
  id: number;
  title: string;
  artist: string;
  duration: string;
  description: string;
  category: string;
}

export function MusicPlayer() {
  const [currentSong, setCurrentSong] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const songs: Song[] = [
    {
      id: 1,
      title: "Warrior's Chant",
      artist: "Maasai Elders Ensemble",
      duration: "4:32",
      description: "Traditional chant performed during coming-of-age ceremonies",
      category: "Ceremonial"
    },
    {
      id: 2,
      title: "Adumu (Jumping Dance)",
      artist: "Young Warriors Collective",
      duration: "3:45",
      description: "Energetic song accompanying the famous jumping dance",
      category: "Dance"
    },
    {
      id: 3,
      title: "Mother's Lullaby",
      artist: "Mama Nashipai",
      duration: "5:12",
      description: "Soothing traditional lullaby sung to children",
      category: "Traditional"
    },
    {
      id: 4,
      title: "Cattle Song",
      artist: "Pastoral Singers",
      duration: "6:20",
      description: "Celebrating the bond between Maasai and their cattle",
      category: "Pastoral"
    },
    {
      id: 5,
      title: "Wedding Celebration",
      artist: "Community Choir",
      duration: "4:55",
      description: "Joyful songs performed during marriage ceremonies",
      category: "Ceremonial"
    },
    {
      id: 6,
      title: "Rain Prayer",
      artist: "Spiritual Leaders",
      duration: "7:08",
      description: "Sacred chant calling for rain during dry seasons",
      category: "Spiritual"
    }
  ];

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

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
    if (!isPlaying) {
      toast.success(`Now playing: ${songs[currentSong].title}`);
    } else {
      toast.info("Paused");
    }
  };

  const nextSong = () => {
    const next = (currentSong + 1) % songs.length;
    setCurrentSong(next);
    toast.info(`Next: ${songs[next].title}`);
  };

  const prevSong = () => {
    const prev = currentSong === 0 ? songs.length - 1 : currentSong - 1;
    setCurrentSong(prev);
    toast.info(`Previous: ${songs[prev].title}`);
  };

  return (
    <section id="music" className="py-20 px-4 bg-gradient-to-br from-purple-50 via-fuchsia-50 to-pink-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            whileInView={{ scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 200 }}
            className="inline-block mb-4"
          >
            <Music className="w-16 h-16 text-red-600 mx-auto" />
          </motion.div>
          <h2 className="text-4xl md:text-5xl mb-4 text-gray-900">
            Traditional Maasai Music
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Experience the rhythms and melodies that have been part of Maasai culture for centuries
          </p>
        </motion.div>

        {/* Featured Player */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-purple-600 via-pink-600 to-red-500 rounded-2xl p-8 mb-12 shadow-2xl"
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <motion.div
              animate={{ scale: isPlaying ? [1, 1.05, 1] : 1 }}
              transition={{ repeat: isPlaying ? Infinity : 0, duration: 2 }}
              className="relative h-80 rounded-xl overflow-hidden shadow-xl"
            >
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1625994761169-bf23651dfb2b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWFzYWklMjB0cmFkaXRpb25hbCUyMG11c2ljJTIwZHJ1bXN8ZW58MXx8fHwxNzczMDc5NzE1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Traditional Music"
                className="w-full h-full object-cover"
              />
              {isPlaying && (
                <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ repeat: Infinity, duration: 1 }}
                    className="w-20 h-20 border-4 border-white rounded-full flex items-center justify-center"
                  >
                    <Music className="w-10 h-10 text-white" />
                  </motion.div>
                </div>
              )}
            </motion.div>

            <div className="text-white">
              <h3 className="text-3xl md:text-4xl mb-2">{songs[currentSong].title}</h3>
              <p className="text-xl text-white/90 mb-4">{songs[currentSong].artist}</p>
              <p className="text-white/80 mb-6">{songs[currentSong].description}</p>
              
              {/* Progress Bar */}
              <div className="mb-6">
                <div className="bg-white/30 rounded-full h-2 overflow-hidden">
                  <motion.div
                    initial={{ width: "0%" }}
                    animate={{ width: isPlaying ? "100%" : "0%" }}
                    transition={{ duration: 60, ease: "linear" }}
                    className="bg-white h-full"
                  ></motion.div>
                </div>
                <div className="flex justify-between text-sm text-white/70 mt-2">
                  <span>0:00</span>
                  <span>{songs[currentSong].duration}</span>
                </div>
              </div>

              {/* Controls */}
              <div className="flex items-center justify-center gap-6">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={prevSong}
                  className="bg-white/20 hover:bg-white/30 p-3 rounded-full transition-colors"
                >
                  <SkipBack className="w-6 h-6" />
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={togglePlay}
                  className="bg-white text-red-600 p-5 rounded-full shadow-lg hover:shadow-xl transition-all"
                >
                  {isPlaying ? <Pause className="w-8 h-8" /> : <Play className="w-8 h-8 ml-1" />}
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={nextSong}
                  className="bg-white/20 hover:bg-white/30 p-3 rounded-full transition-colors"
                >
                  <SkipForward className="w-6 h-6" />
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="bg-white/20 hover:bg-white/30 p-3 rounded-full transition-colors"
                >
                  <Volume2 className="w-6 h-6" />
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Playlist */}
        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          <div className="lg:col-span-2">
            <h3 className="text-2xl mb-6">Playlist</h3>
            <div className="space-y-3">
              {songs.map((song, index) => (
                <motion.div
                  key={song.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ x: 10 }}
                  onClick={() => setCurrentSong(index)}
                  className={`bg-white rounded-lg p-4 shadow cursor-pointer transition-all ${
                    currentSong === index ? "ring-2 ring-red-600" : ""
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 flex-1">
                      <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                        currentSong === index ? "bg-red-600" : "bg-gray-100"
                      }`}>
                        {currentSong === index && isPlaying ? (
                          <Pause className={`w-6 h-6 ${currentSong === index ? "text-white" : "text-gray-400"}`} />
                        ) : (
                          <Play className={`w-6 h-6 ${currentSong === index ? "text-white" : "text-gray-400"}`} />
                        )}
                      </div>
                      <div className="flex-1">
                        <h4 className="text-lg">{song.title}</h4>
                        <p className="text-sm text-gray-600">{song.artist}</p>
                      </div>
                      <span className="text-gray-500 text-sm">{song.duration}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Instruments Info */}
          <div>
            <h3 className="text-2xl mb-6">Traditional Instruments</h3>
            <div className="space-y-4">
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