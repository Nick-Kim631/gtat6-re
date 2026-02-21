import { useInView } from 'react-intersection-observer';
import CountUp from 'react-countup';
import { Monitor, Cpu, HardDrive, MemoryStick } from 'lucide-react';
import SectionHeader from '../common/SectionHeader';
import AnimateOnScroll from '../common/AnimateOnScroll';

const stats = [
  { label: 'Map Size (km²)', value: 150, suffix: '+', color: '#FF2D78' },
  { label: 'Missions', value: 500, suffix: '+', color: '#00F0FF' },
  { label: 'Vehicles', value: 200, suffix: '+', color: '#FF6B35' },
  { label: 'Radio Tracks', value: 500, suffix: '+', color: '#A78BFA' },
];

const specs = [
  {
    tier: 'Minimum',
    color: '#FF6B35',
    items: [
      { Icon: Cpu, label: 'CPU', value: 'Ryzen 5 3600 / i5-10400' },
      { Icon: Monitor, label: 'GPU', value: 'RTX 2060 / RX 5700' },
      { Icon: MemoryStick, label: 'RAM', value: '16 GB' },
      { Icon: HardDrive, label: 'Storage', value: '150 GB SSD' },
    ],
  },
  {
    tier: 'Recommended',
    color: '#00F0FF',
    items: [
      { Icon: Cpu, label: 'CPU', value: 'Ryzen 7 5800X / i7-12700K' },
      { Icon: Monitor, label: 'GPU', value: 'RTX 4070 / RX 7800 XT' },
      { Icon: MemoryStick, label: 'RAM', value: '32 GB' },
      { Icon: HardDrive, label: 'Storage', value: '150 GB NVMe SSD' },
    ],
  },
  {
    tier: 'Ultra',
    color: '#FF2D78',
    items: [
      { Icon: Cpu, label: 'CPU', value: 'Ryzen 9 7950X / i9-13900K' },
      { Icon: Monitor, label: 'GPU', value: 'RTX 4090 / RX 7900 XTX' },
      { Icon: MemoryStick, label: 'RAM', value: '64 GB' },
      { Icon: HardDrive, label: 'Storage', value: '150 GB NVMe Gen4' },
    ],
  },
];

function StatCounter({ stat }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.5 });

  return (
    <div ref={ref} className="text-center">
      <div className="font-heading text-5xl md:text-6xl lg:text-7xl" style={{ color: stat.color }}>
        {inView ? (
          <CountUp end={stat.value} duration={2.5} suffix={stat.suffix} />
        ) : (
          `0${stat.suffix}`
        )}
      </div>
      <p className="text-white/40 text-sm tracking-wider mt-2 uppercase">{stat.label}</p>
    </div>
  );
}

export default function SpecsSection() {
  return (
    <section id="specs" className="relative py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <SectionHeader subtitle="By The Numbers" title="Unprecedented Scale" />

        {/* Stats counters */}
        <AnimateOnScroll variant="fadeUp" className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
          {stats.map((stat) => (
            <StatCounter key={stat.label} stat={stat} />
          ))}
        </AnimateOnScroll>

        {/* Specs heading */}
        <AnimateOnScroll variant="fadeUp">
          <h3 className="font-heading text-3xl md:text-5xl text-center text-white mb-12">
            System <span className="text-neon-cyan">Requirements</span>
          </h3>
        </AnimateOnScroll>

        {/* Spec tiers */}
        <div className="grid md:grid-cols-3 gap-6">
          {specs.map((spec, i) => (
            <AnimateOnScroll key={spec.tier} variant="fadeUp" delay={i * 0.15}>
              <div
                className="bg-dark-card border border-white/5 rounded-lg p-6 md:p-8 h-full hover:border-opacity-30 transition-colors duration-300"
                style={{ '--hover-color': spec.color }}
              >
                <h4
                  className="font-heading text-3xl tracking-wider mb-6 text-center"
                  style={{ color: spec.color }}
                >
                  {spec.tier}
                </h4>
                <div className="space-y-4">
                  {spec.items.map(({ Icon, label, value }) => (
                    <div
                      key={label}
                      className="flex items-center gap-4 bg-dark-surface/50 rounded-md px-4 py-3"
                    >
                      <Icon size={20} style={{ color: spec.color }} className="shrink-0" />
                      <div>
                        <p className="text-white/30 text-xs uppercase tracking-wider">
                          {label}
                        </p>
                        <p className="text-white/80 text-sm">{value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </AnimateOnScroll>
          ))}
        </div>

        {/* Platform badges */}
        <AnimateOnScroll variant="fadeUp" delay={0.3}>
          <div className="flex justify-center gap-4 mt-12 flex-wrap">
            {['PS5', 'Xbox Series X|S', 'PC'].map((platform) => (
              <span
                key={platform}
                className="px-6 py-2 rounded-full border border-white/10 text-white/50 text-sm tracking-wider font-body"
              >
                {platform}
              </span>
            ))}
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
