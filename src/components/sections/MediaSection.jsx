import { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import { motion, AnimatePresence } from 'framer-motion';
import { Play } from 'lucide-react';
import SectionHeader from '../common/SectionHeader';
import AnimateOnScroll from '../common/AnimateOnScroll';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const tabs = ['All', 'Screenshots', 'Concept Art', 'Trailers'];

const mediaItems = [
  { id: 1, type: 'Screenshots', label: 'Vice Beach Sunset', gradient: 'from-orange-500/30 via-pink-500/20 to-purple-900/40', icon: null },
  { id: 2, type: 'Screenshots', label: 'Downtown Nightlife', gradient: 'from-neon-pink/30 via-purple-700/20 to-blue-900/40', icon: null },
  { id: 3, type: 'Concept Art', label: 'Lucia Character Design', gradient: 'from-pink-600/30 via-red-900/20 to-gray-900/40', icon: null },
  { id: 4, type: 'Trailers', label: 'Official Trailer #1', gradient: 'from-cyan-500/30 via-blue-800/20 to-gray-900/40', icon: 'play' },
  { id: 5, type: 'Screenshots', label: 'Everglades at Dawn', gradient: 'from-green-600/30 via-teal-800/20 to-gray-900/40', icon: null },
  { id: 6, type: 'Concept Art', label: 'Vehicle Concepts', gradient: 'from-amber-500/30 via-orange-800/20 to-gray-900/40', icon: null },
  { id: 7, type: 'Trailers', label: 'Gameplay Reveal', gradient: 'from-neon-cyan/30 via-blue-700/20 to-gray-900/40', icon: 'play' },
  { id: 8, type: 'Screenshots', label: 'Ocean Highway', gradient: 'from-blue-500/30 via-indigo-800/20 to-gray-900/40', icon: null },
];

export default function MediaSection() {
  const [activeTab, setActiveTab] = useState('All');

  const filtered =
    activeTab === 'All'
      ? mediaItems
      : mediaItems.filter((item) => item.type === activeTab);

  return (
    <section id="media" className="relative py-24 md:py-32 bg-dark-card">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <SectionHeader subtitle="Gallery" title="See Vice City" />

        {/* Filter tabs */}
        <AnimateOnScroll variant="fadeUp" className="flex justify-center gap-2 md:gap-4 mb-12 flex-wrap">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`font-body text-sm tracking-wider px-5 py-2 rounded-full border cursor-pointer transition-all duration-300 ${
                activeTab === tab
                  ? 'bg-neon-cyan text-dark-bg border-neon-cyan'
                  : 'bg-transparent text-white/50 border-white/10 hover:border-white/30 hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </AnimateOnScroll>

        {/* Swiper gallery */}
        <AnimateOnScroll variant="fadeUp" delay={0.2}>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <Swiper
                modules={[Navigation, Pagination, Autoplay]}
                spaceBetween={20}
                slidesPerView={1}
                navigation
                pagination={{ clickable: true }}
                autoplay={{ delay: 4000, disableOnInteraction: false }}
                breakpoints={{
                  640: { slidesPerView: 2 },
                  1024: { slidesPerView: 3 },
                  1280: { slidesPerView: 4 },
                }}
                className="pb-12"
              >
                {filtered.map((item) => (
                  <SwiperSlide key={item.id}>
                    <div className="group relative aspect-video rounded-lg overflow-hidden cursor-pointer border border-white/5 hover:border-neon-cyan/30 transition-colors">
                      {/* Gradient placeholder */}
                      <div
                        className={`absolute inset-0 bg-gradient-to-br ${item.gradient}`}
                      />

                      {/* Play button for trailers */}
                      {item.icon === 'play' && (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center group-hover:bg-neon-cyan/20 transition-colors">
                            <Play
                              size={28}
                              className="text-white ml-1"
                            />
                          </div>
                        </div>
                      )}

                      {/* Label */}
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                        <p className="text-white text-sm font-body">
                          {item.label}
                        </p>
                        <p className="text-white/40 text-xs">{item.type}</p>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </motion.div>
          </AnimatePresence>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
