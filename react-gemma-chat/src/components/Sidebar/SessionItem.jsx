import { HiChatAlt2, HiDotsHorizontal, HiTrash } from 'react-icons/hi';
import { useState, useRef, useEffect } from 'react';

const SessionItem = ({ title, isActive, onClick, onDelete }) => {
  const [showMenu, setShowMenu] = useState(false);
  const menuRef = useRef(null);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setShowMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleDelete = (e) => {
    e.stopPropagation(); // prevent switching session when deleting
    setShowMenu(false);
    onDelete();
  };

  return (
    <div
      onClick={onClick}
      className={`
        group flex items-center justify-between px-3 py-2.5 rounded-xl cursor-pointer transition-all duration-200
        ${isActive
          ? 'bg-white/10 text-brand-orange ring-1 ring-white/10 shadow-sm'
          : 'text-brand-medium hover:bg-white/5 hover:text-brand-light'}
      `}
    >
      {/* Left: icon + title */}
      <div className="flex items-center gap-3 overflow-hidden">
        <HiChatAlt2
          className={`shrink-0 ${isActive ? 'text-brand-orange' : 'text-brand-medium group-hover:text-brand-light'}`}
          size={18}
        />
        <span className="text-sm font-medium truncate tracking-tight">
          {title}
        </span>
      </div>

      {/* Right: 3-dot menu button */}
      <div className="relative shrink-0" ref={menuRef}>
        <button
          onClick={(e) => {
            e.stopPropagation(); // prevent switching session
            setShowMenu((prev) => !prev);
          }}
          className={`
            p-1 hover:bg-white/10 rounded-lg transition-opacity
            ${isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}
          `}
        >
          <HiDotsHorizontal size={16} />
        </button>

        {/* Dropdown menu */}
        {showMenu && (
          <div className="absolute right-0 top-8 z-50 w-36 bg-(--color-ui-sidebar) border border-white/10 rounded-xl shadow-2xl overflow-hidden">
            <button
              onClick={handleDelete}
              className="flex items-center gap-2 w-full px-3 py-2.5 text-xs font-bold text-red-400 hover:bg-red-400/10 transition-colors"
            >
              <HiTrash size={14} />
              Delete Chat
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default SessionItem;