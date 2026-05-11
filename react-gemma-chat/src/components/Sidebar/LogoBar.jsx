import { HiLightningBolt, HiX } from 'react-icons/hi';

const LogoBar = ({ onClose }) => {
  return (
    <div className="flex items-center justify-between p-5 border-b border-white/5 shrink-0">
      {/* Brand Identity */}
      <div className="flex items-center gap-3 group cursor-default">
        <div className="bg-brand-orange p-1.5 rounded-lg shadow-[0_0_15px_rgba(255,155,81,0.3)] group-hover:scale-110 transition-transform duration-300">
          <HiLightningBolt className="text-brand-dark text-xl" />
        </div>
        <div className="flex flex-col">
          <h1 className="font-bold text-lg tracking-tight leading-none text-brand-light">
            Gemma Chat
          </h1>
          <span className="text-[9px] font-bold text-brand-orange uppercase tracking-[0.2em] mt-1 opacity-80">
            v2.0 Turbo
          </span>
        </div>
      </div>
      
      {/* Mobile Close Button - Only visible on small screens */}
      <button 
        onClick={onClose}
        aria-label="Close sidebar"
        className="lg:hidden p-2 text-brand-medium hover:text-brand-light hover:bg-white/10 rounded-xl transition-all active:scale-90"
      >
        <HiX size={22} />
      </button>
    </div>
  );
};

export default LogoBar;