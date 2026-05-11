
import { HiUserCircle, HiOutlineCog } from 'react-icons/hi';
import ThemeToggle from './ThemeToggle';

const UserInfoBar = () => {
  return (
    <div className="p-4 bg-black/30 border-t border-white/5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative shrink-0">
            <HiUserCircle size={36} className="text-brand-medium" />
            <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-[#1e2930] rounded-full"></div>
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-xs font-bold text-brand-light truncate">Gemma 2b-it</span>
            <span className="text-[10px] text-brand-medium uppercase font-bold tracking-tight">Admin Mode</span>
          </div>
        </div>
        
        <div className="flex items-center gap-1 shrink-0">
          <button className="p-2 text-brand-medium hover:text-brand-light transition-colors">
            <HiOutlineCog size={20} />
          </button>
          <ThemeToggle />
        </div>
      </div>
    </div>
  );
};

export default UserInfoBar;