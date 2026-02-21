import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import SectionHeader from '../common/SectionHeader';
import AnimateOnScroll from '../common/AnimateOnScroll';

const locations = [
  {
    id: 'downtown',
    name: 'Downtown Vice City',
    x: '50%',
    y: '35%',
    description: 'The beating heart of the city. Towering skyscrapers, luxury cars, and power players at every corner.',
    color: '#FF2D78',
  },
  {
    id: 'beach',
    name: 'Vice Beach',
    x: '75%',
    y: '45%',
    description: 'Sun, sand, and scandal. The iconic beachfront is a playground for the rich and the reckless.',
    color: '#00F0FF',
  },
  {
    id: 'port',
    name: 'Port Gellhorn',
    x: '30%',
    y: '60%',
    description: 'The industrial underbelly. Smuggling operations and territorial disputes make this the most dangerous zone.',
    color: '#FF6B35',
  },
  {
    id: 'everglades',
    name: 'The Everglades',
    x: '20%',
    y: '75%',
    description: 'Vast swamplands hiding secrets, safehouses, and creatures you don\'t want to meet after dark.',
    color: '#4ADE80',
  },
  {
    id: 'keys',
    name: 'Leonida Keys',
    x: '65%',
    y: '80%',
    description: 'Paradise islands connected by bridges. Home to luxury resorts and hidden cartel operations.',
    color: '#A78BFA',
  },
];

export default function WorldSection() {
  const [activeLocation, setActiveLocation] = useState(null);
  const [isNight, setIsNight] = useState(true);

  return (
    <section id="world" className="relative py-24 md:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <SectionHeader subtitle="Open World" title="Explore Leonida" />

        {/* Day/Night toggle */}
        <AnimateOnScroll variant="fadeUp" className="flex justify-center mb-8">
          <button
            onClick={() => setIsNight(!isNight)}
            className="flex items-center gap-3 bg-dark-surface border border-white/10 rounded-full px-5 py-2.5 cursor-pointer text-white/60 hover:text-white transition-colors"
          >
            {isNight ? <Moon size={18} className="text-neon-cyan" /> : <Sun size={18} className="text-neon-orange" />}
            <span className="font-body text-sm tracking-wider">
              {isNight ? 'Night Mode' : 'Day Mode'}
            </span>
          </button>
        </AnimateOnScroll>

        {/* Interactive map */}
        <AnimateOnScroll variant="scaleUp">
          <div
            className="relative aspect-[16/10] rounded-xl overflow-hidden border border-white/5 transition-all duration-700"
            style={{
              background: isNight
                ? 'linear-gradient(135deg, #0a0a2e 0%, #1a0030 30%, #001a2e 60%, #0a1a1a 100%)'
                : 'linear-gradient(135deg, #1a3050 0%, #2a4060 30%, #1a5060 60%, #2a6050 100%)',
            }}
          >
            {/* Water texture */}
            <div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage: `radial-gradient(ellipse at 70% 50%, ${
                  isNight ? 'rgba(0,240,255,0.15)' : 'rgba(0,150,200,0.2)'
                } 0%, transparent 60%)`,
              }}
            />

            {/* Land mass */}
            <div
              className="absolute rounded-[40%] transition-colors duration-700"
              style={{
                top: '15%',
                left: '15%',
                width: '65%',
                height: '60%',
                background: isNight
                  ? 'linear-gradient(160deg, #1a1a2e 0%, #12121a 100%)'
                  : 'linear-gradient(160deg, #3a5a40 0%, #4a6a3a 100%)',
                boxShadow: isNight
                  ? '0 0 60px rgba(255,45,120,0.1)'
                  : '0 0 60px rgba(0,0,0,0.2)',
              }}
            />

            {/* Location pins */}
            {locations.map((loc) => (
              <motion.button
                key={loc.id}
                className="absolute z-10 cursor-pointer bg-transparent border-none p-0"
                style={{ left: loc.x, top: loc.y, transform: 'translate(-50%, -50%)' }}
                whileHover={{ scale: 1.3 }}
                onClick={() =>
                  setActiveLocation(activeLocation?.id === loc.id ? null : loc)
                }
              >
                <div
                  className="w-4 h-4 rounded-full border-2 border-white"
                  style={{
                    backgroundColor: loc.color,
                    boxShadow: `0 0 20px ${loc.color}80`,
                  }}
                />
                <span className="absolute top-5 left-1/2 -translate-x-1/2 whitespace-nowrap font-body text-xs text-white/70">
                  {loc.name}
                </span>
              </motion.button>
            ))}

            {/* Tooltip */}
            <AnimatePresence>
              {activeLocation && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute z-20 bg-dark-bg/90 backdrop-blur-md border border-white/10 rounded-lg p-5 max-w-xs"
                  style={{
                    left: `min(max(${activeLocation.x}, 20%), 60%)`,
                    top: '10%',
                  }}
                >
                  <h4
                    className="font-heading text-2xl mb-2"
                    style={{ color: activeLocation.color }}
                  >
                    {activeLocation.name}
                  </h4>
                  <p className="text-white/50 text-sm leading-relaxed">
                    {activeLocation.description}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Neon glow accents for night mode */}
            {isNight && (
              <>
                <div className="absolute top-[30%] left-[45%] w-2 h-2 rounded-full bg-neon-pink animate-pulse" />
                <div className="absolute top-[40%] left-[55%] w-1.5 h-1.5 rounded-full bg-neon-cyan animate-pulse" style={{ animationDelay: '0.5s' }} />
                <div className="absolute top-[35%] left-[50%] w-1 h-1 rounded-full bg-neon-orange animate-pulse" style={{ animationDelay: '1s' }} />
              </>
            )}
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
