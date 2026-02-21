import AnimateOnScroll from './AnimateOnScroll';

export default function SectionHeader({ subtitle, title, align = 'center' }) {
  const alignClass = align === 'center' ? 'text-center' : 'text-left';

  return (
    <div className={`mb-12 md:mb-16 ${alignClass}`}>
      <AnimateOnScroll variant="fadeUp">
        <p className="text-neon-cyan font-body text-sm md:text-base tracking-[0.3em] uppercase mb-3">
          {subtitle}
        </p>
      </AnimateOnScroll>
      <AnimateOnScroll variant="fadeUp" delay={0.1}>
        <h2 className="font-heading text-5xl md:text-7xl lg:text-8xl text-white leading-none">
          {title}
        </h2>
      </AnimateOnScroll>
      <AnimateOnScroll variant="scaleUp" delay={0.2}>
        <div className="mt-4 mx-auto h-1 w-24 bg-gradient-to-r from-neon-pink to-neon-orange rounded-full"
          style={align !== 'center' ? { marginLeft: 0 } : {}}
        />
      </AnimateOnScroll>
    </div>
  );
}
