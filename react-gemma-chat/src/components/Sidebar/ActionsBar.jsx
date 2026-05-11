import { HiPlus, HiSearch } from 'react-icons/hi';

const ActionsBar = ({ onNewChat, searchQuery, onSearchChange }) => {
  return (
    <div className="space-y-4">
      <button
        onClick={onNewChat}
        className="flex items-center justify-center gap-2 w-full py-3 bg-brand-orange hover:brightness-110 text-brand-dark font-black rounded-xl transition-all shadow-[0_4px_15px_rgba(255,155,81,0.3)]"
      >
        <HiPlus size={20} strokeWidth={2} />
        <span className="uppercase tracking-tighter">New Chat</span>
      </button>

      <div className="relative group">
        <HiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-medium" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search history..."
          className="w-full bg-brand-dark/50 border border-white/10 py-2.5 pl-10 pr-4 rounded-xl text-xs text-brand-light focus:outline-none focus:border-brand-orange/50 transition-all"
        />
        {/* Clear search button — only shows when there is text */}
        {searchQuery && (
          <button
            onClick={() => onSearchChange('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-medium hover:text-brand-light transition-colors text-xs font-bold"
          >
            ✕
          </button>
        )}
      </div>
    </div>
  );
};

export default ActionsBar;