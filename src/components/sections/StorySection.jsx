import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionHeader from '../common/SectionHeader';
import AnimateOnScroll from '../common/AnimateOnScroll';

const characters = [
  {
    id: 'lucia',
    name: 'Lucia',
    role: 'The Survivor',
    color: '#FF2D78',
    bio: 'Born and raised in Vice City, Lucia has spent her life navigating the harsh realities of the streets. Determined to break free from her past, she teams up with Jason for one last shot at the American Dream.',
    traits: ['Resourceful', 'Fearless', 'Strategic'],
    gradient: 'from-neon-pink/20 to-transparent',
  },
  {
    id: 'jason',
    name: 'Jason',
    role: 'The Outsider',
    color: '#00F0FF',
    bio: 'A small-time hustler from the north, Jason arrives in Vice City chasing fortune. His charm and recklessness make him a wild card — the perfect partner for Lucia\'s meticulous plans.',
    traits: ['Charismatic', 'Impulsive', 'Loyal'],
    gradient: 'from-neon-cyan/20 to-transparent',
  },
  {
    id: 'vice-city',
    name: 'Vice City',
    role: 'The Playground',
    color: '#FF6B35',
    bio: 'A sun-soaked metropolis teeming with opportunity and danger. From neon-lit nightclubs to sprawling everglades, Vice City is a character in its own right — beautiful, corrupt, and always alive.',
    traits: ['Vibrant', 'Dangerous', 'Iconic'],
    gradient: 'from-neon-orange/20 to-transparent',
  },
];

export default function StorySection() {
  const [selected, setSelected] = useState(characters[0]);

  return (
    <section id="story" className="relative py-24 md:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <SectionHeader subtitle="The Story" title="Two Lives, One Destiny" />

        {/* Character selector tabs */}
        <div className="flex justify-center gap-4 md:gap-8 mb-12">
          {characters.map((char) => (
            <button
              key={char.id}
              onClick={() => setSelected(char)}
              className={`bg-transparent border-none font-heading text-xl md:text-3xl tracking-wider cursor-pointer transition-all duration-300 ${
                selected.id === char.id
                  ? 'opacity-100 scale-105'
                  : 'opacity-40 hover:opacity-70'
              }`}
              style={{ color: char.color }}
            >
              {char.name}
              {selected.id === char.id && (
                <motion.div
                  layoutId="story-underline"
                  className="h-0.5 rounded-full mt-1"
                  style={{ backgroundColor: char.color }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Character detail */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selected.id}
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -60 }}
            transition={{ duration: 0.4 }}
            className="grid md:grid-cols-2 gap-8 md:gap-16 items-center"
          >
            {/* Character visual */}
            <div
              className={`relative aspect-[3/4] rounded-lg bg-gradient-to-b ${selected.gradient} border border-white/5 flex items-center justify-center`}
            >
              <span
                className="font-heading text-[10rem] md:text-[14rem] opacity-10"
                style={{ color: selected.color }}
              >
                {selected.name[0]}
              </span>
              <div
                className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-dark-bg to-transparent"
              />
            </div>

            {/* Character info */}
            <div>
              <h3
                className="font-heading text-5xl md:text-7xl mb-2"
                style={{ color: selected.color }}
              >
                {selected.name}
              </h3>
              <p className="font-heading text-xl text-white/40 tracking-wider mb-6">
                {selected.role}
              </p>
              <p className="text-white/60 leading-relaxed text-base md:text-lg mb-8">
                {selected.bio}
              </p>
              <div className="flex gap-3 flex-wrap">
                {selected.traits.map((trait) => (
                  <span
                    key={trait}
                    className="px-4 py-1.5 rounded-full text-sm tracking-wider border"
                    style={{
                      borderColor: `${selected.color}40`,
                      color: selected.color,
                      backgroundColor: `${selected.color}10`,
                    }}
                  >
                    {trait}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Background accent */}
      <AnimateOnScroll variant="scaleUp" className="absolute -top-20 -right-40 w-[500px] h-[500px] rounded-full bg-neon-pink/5 blur-[120px] pointer-events-none" />
    </section>
  );
}
