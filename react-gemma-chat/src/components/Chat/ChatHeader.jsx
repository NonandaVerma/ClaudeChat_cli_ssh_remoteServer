import { HiMenuAlt1 } from 'react-icons/hi';

const ChatHeader = ({
  onToggleSidebar,
}) => {

  const username =
    localStorage.getItem('username') || 'workspace';

  return (

    <header className="h-16 border-b border-white/5 flex items-center justify-between px-4 lg:px-8 bg-black/10 backdrop-blur-md z-10">
      <div className="flex items-center gap-4">
        <button onClick={onToggleSidebar} className="lg:hidden p-2 hover:bg-white/10 rounded-lg text-brand-orange transition-colors">
          <HiMenuAlt1 size={24} />
        </button>
        <div>
          <h2 className="font-bold text-white truncate max-w-50 sm:max-w-xs">  Claude Workspace </h2>
          <p className="text-[10px] text-brand-orange/70 font-bold uppercase tracking-widest">  /shared/{username} </p>
        </div>
      </div>
    </header>
  );
};

export default ChatHeader;