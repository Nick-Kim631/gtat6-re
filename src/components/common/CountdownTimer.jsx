import { useState, useEffect } from 'react';

const RELEASE_DATE = new Date('2026-05-26T00:00:00');

function calcTimeLeft() {
  const diff = RELEASE_DATE - new Date();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function Digit({ value, label }) {
  return (
    <div className="flex flex-col items-center">
      <span className="font-heading text-4xl md:text-6xl lg:text-7xl text-white tabular-nums">
        {String(value).padStart(2, '0')}
      </span>
      <span className="text-xs md:text-sm tracking-widest uppercase text-neon-cyan/70 mt-1">
        {label}
      </span>
    </div>
  );
}

export default function CountdownTimer() {
  const [time, setTime] = useState(calcTimeLeft);

  useEffect(() => {
    const id = setInterval(() => setTime(calcTimeLeft()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="flex gap-4 md:gap-8">
      <Digit value={time.days} label="Days" />
      <span className="font-heading text-4xl md:text-6xl lg:text-7xl text-neon-pink/50 self-start">:</span>
      <Digit value={time.hours} label="Hours" />
      <span className="font-heading text-4xl md:text-6xl lg:text-7xl text-neon-pink/50 self-start">:</span>
      <Digit value={time.minutes} label="Min" />
      <span className="font-heading text-4xl md:text-6xl lg:text-7xl text-neon-pink/50 self-start">:</span>
      <Digit value={time.seconds} label="Sec" />
    </div>
  );
}
