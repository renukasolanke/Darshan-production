import HeroSlider from '../components/HeroSlider';
import MoviesSection from '../components/MoviesSection';
import NataksBanner from '../components/NataksBanner';
import StatsBar from '../components/StatsBar';
import AboutSection from '../components/AboutSection';
import VenturesSection from '../components/VenturesSection';
import Founder from '../components/Founder';


export default function Home() {
  return (
    <>
      <HeroSlider />
      <MoviesSection />
      <NataksBanner />
      <StatsBar />
      <AboutSection />
      <VenturesSection />
      <Founder />
    </>
  );
}