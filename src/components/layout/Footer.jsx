import { useState } from 'react';
import { Github, Twitter, Youtube, Instagram } from 'lucide-react';
import GlowButton from '../common/GlowButton';
import AnimateOnScroll from '../common/AnimateOnScroll';

const socialLinks = [
  { Icon: Twitter, label: 'Twitter', href: '#' },
  { Icon: Youtube, label: 'YouTube', href: '#' },
  { Icon: Instagram, label: 'Instagram', href: '#' },
  { Icon: Github, label: 'GitHub', href: '#' },
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
      setEmail('');
    }
  };

  return (
    <footer className="relative bg-dark-card border-t border-white/5">
      {/* Newsletter */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-24">
        <AnimateOnScroll variant="fadeUp">
          <div className="text-center max-w-xl mx-auto mb-16">
            <h3 className="font-heading text-4xl md:text-5xl text-white mb-4">
              Stay <span className="text-neon-cyan">Connected</span>
            </h3>
            <p className="text-white/50 mb-8">
              Get exclusive updates, trailers, and early access announcements.
            </p>

            {submitted ? (
              <p className="text-neon-cyan text-lg font-heading tracking-wider">
                Thank you for subscribing!
              </p>
            ) : (
              <form onSubmit={handleSubmit} className="flex gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="flex-1 bg-dark-surface border border-white/10 rounded-sm px-4 py-3 text-white placeholder-white/30 outline-none focus:border-neon-cyan transition-colors"
                />
                <GlowButton variant="cyan" size="md">
                  Subscribe
                </GlowButton>
              </form>
            )}
          </div>
        </AnimateOnScroll>

        {/* Bottom */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <span className="font-heading text-xl tracking-widest text-white/40">
            GTA<span className="text-neon-pink/40">VI</span>
          </span>

          <div className="flex gap-4">
            {socialLinks.map(({ Icon, label, href }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-neon-cyan hover:border-neon-cyan transition-colors"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>

          <p className="text-white/30 text-sm">
            &copy; 2026 Rockstar Games. Fan project &mdash; not affiliated.
          </p>
        </div>
      </div>
    </footer>
  );
}
