import { useEffect } from 'react';
import './index.css';
import { siteConfig } from './config';
import { ThemeProvider } from './contexts/ThemeContext';
import Hero from './sections/Hero';
import AlbumCube from './sections/AlbumCube';
import ParallaxGallery from './sections/ParallaxGallery';
import TourSchedule from './sections/TourSchedule';
import Footer from './sections/Footer';

function App() {
  useEffect(() => {
    if (siteConfig.title) {
      document.title = siteConfig.title;
    }
  }, []);

  return (
    <ThemeProvider>
      <main style={{ backgroundColor: '#1a1512', minHeight: '100vh' }}>
        <Hero />
        <AlbumCube />
        <ParallaxGallery />
        <TourSchedule />
        <Footer />
      </main>
    </ThemeProvider>
  );
}

export default App;
