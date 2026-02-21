import '@fontsource/bebas-neue';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';

import Navbar from './components/layout/Navbar';
import HeroSection from './components/sections/HeroSection';
import StorySection from './components/sections/StorySection';
import WorldSection from './components/sections/WorldSection';
import FeaturesSection from './components/sections/FeaturesSection';
import MediaSection from './components/sections/MediaSection';
import SpecsSection from './components/sections/SpecsSection';
import Footer from './components/layout/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-dark-bg">
      <Navbar />
      <main>
        <HeroSection />
        <StorySection />
        <WorldSection />
        <FeaturesSection />
        <MediaSection />
        <SpecsSection />
      </main>
      <Footer />
    </div>
  );
}
