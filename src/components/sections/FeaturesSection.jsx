import {
  Car,
  Crosshair,
  Users,
  Radio,
  Building2,
  Waves,
} from 'lucide-react';
import { motion } from 'framer-motion';
import SectionHeader from '../common/SectionHeader';
import AnimateOnScroll from '../common/AnimateOnScroll';

const features = [
  {
    Icon: Users,
    title: 'Dual Protagonists',
    description:
      'Experience the story through Lucia and Jason. Switch between them seamlessly as their lives intertwine.',
    color: '#FF2D78',
  },
  {
    Icon: Building2,
    title: 'Living World',
    description:
      'The most detailed open world ever created. Every NPC has a routine, every block tells a story.',
    color: '#00F0FF',
  },
  {
    Icon: Car,
    title: 'Next-Gen Vehicles',
    description:
      'Over 200 vehicles with realistic physics. Boats, planes, supercars — all with full interiors.',
    color: '#FF6B35',
  },
  {
    Icon: Crosshair,
    title: 'Evolved Combat',
    description:
      'Revamped shooting mechanics, melee combos, and tactical options. Every encounter plays differently.',
    color: '#A78BFA',
  },
  {
    Icon: Radio,
    title: 'Dynamic Radio',
    description:
      'AI-powered radio stations that react to in-game events. Over 500 licensed tracks across 15 stations.',
    color: '#4ADE80',
  },
  {
    Icon: Waves,
    title: 'Water World',
    description:
      'Dive into the ocean, explore underwater caves, or just surf the waves. Water has never looked this real.',
    color: '#F472B6',
  },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="relative py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <SectionHeader subtitle="Game Features" title="Redefining Open World" />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feat, i) => (
            <AnimateOnScroll key={feat.title} variant="fadeUp" delay={i * 0.1}>
              <motion.div
                className="group relative bg-dark-card border border-white/5 rounded-lg p-8 h-full cursor-default"
                whileHover={{ y: -8, borderColor: `${feat.color}30` }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              >
                {/* Icon */}
                <div
                  className="w-14 h-14 rounded-lg flex items-center justify-center mb-6"
                  style={{ backgroundColor: `${feat.color}15` }}
                >
                  <feat.Icon size={28} style={{ color: feat.color }} />
                </div>

                {/* Text */}
                <h3 className="font-heading text-2xl text-white mb-3 tracking-wider">
                  {feat.title}
                </h3>
                <p className="text-white/45 leading-relaxed text-sm">
                  {feat.description}
                </p>

                {/* Hover glow */}
                <div
                  className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background: `radial-gradient(circle at 50% 0%, ${feat.color}08 0%, transparent 70%)`,
                  }}
                />
              </motion.div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
