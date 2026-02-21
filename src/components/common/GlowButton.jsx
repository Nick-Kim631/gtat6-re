import { motion } from 'framer-motion';

export default function GlowButton({
  children,
  onClick,
  href,
  variant = 'pink',
  size = 'md',
  className = '',
}) {
  const colorMap = {
    pink: {
      bg: 'bg-neon-pink',
      shadow: 'shadow-[0_0_30px_rgba(255,45,120,0.4)]',
      hoverShadow: '0 0 50px rgba(255,45,120,0.6)',
    },
    cyan: {
      bg: 'bg-neon-cyan',
      shadow: 'shadow-[0_0_30px_rgba(0,240,255,0.4)]',
      hoverShadow: '0 0 50px rgba(0,240,255,0.6)',
    },
    orange: {
      bg: 'bg-neon-orange',
      shadow: 'shadow-[0_0_30px_rgba(255,107,53,0.4)]',
      hoverShadow: '0 0 50px rgba(255,107,53,0.6)',
    },
  };

  const sizeMap = {
    sm: 'px-5 py-2 text-sm',
    md: 'px-8 py-3 text-base',
    lg: 'px-10 py-4 text-lg',
  };

  const { bg, shadow, hoverShadow } = colorMap[variant];
  const textColor = variant === 'cyan' ? 'text-dark-bg' : 'text-white';

  const classes = `
    inline-block font-heading tracking-widest uppercase
    ${bg} ${textColor} ${shadow} ${sizeMap[size]}
    rounded-sm cursor-pointer select-none
    ${className}
  `.trim();

  const Tag = href ? motion.a : motion.button;

  return (
    <Tag
      href={href}
      onClick={onClick}
      className={classes}
      whileHover={{ scale: 1.05, boxShadow: hoverShadow }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 400, damping: 17 }}
    >
      {children}
    </Tag>
  );
}
