
import { useNavigate } from 'react-router-dom';
import ThemeToggle from '../components/Sidebar/ThemeToggle';
import HeroSection from '../components/Home/HeroSection';
import FeatureGrid from '../components/Home/FeatureGrid';

const Home = () => {
  const navigate = useNavigate();
 
  return (
    <div className="min-h-screen bg-(--color-ui-window-bg) text-white relative overflow-hidden">

      <div className="absolute top-6 right-6 z-20">
        <ThemeToggle />
      </div>

      {/* Glow */}
      <div className="absolute w-125 h-125 bg-brand-orange/20 blur-[140px] rounded-full -top-25 left-1/2 -translate-x-1/2"></div>

      <HeroSection
        onLaunch={() => navigate('/connect')}
        onOpenChat={() => navigate('/connect')}
      />

      <FeatureGrid />

      <div className="text-center text-xs text-brand-medium/50 pb-6">
        Local AI • Claude Interface • Powered by Ollama
      </div>

    </div>
  );
};

export default Home;