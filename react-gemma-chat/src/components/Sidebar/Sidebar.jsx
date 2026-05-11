import LogoBar from './LogoBar';
import ActionsBar from './ActionsBar';
import SessionList from './SessionList';
import UserInfoBar from './UserInfoBar';

const Sidebar = ({
  onClose,
  groupedSessions,
  activeSessionId,
  searchQuery,
  onSearchChange,
  onNewChat,
  onSwitchSession,
  onDeleteSession,
}) => {
  return (
    <aside className="flex flex-col h-full bg-(--color-ui-sidebar) border-r border-white/5 overflow-hidden">
      <LogoBar onClose={onClose} />

      <div className="p-4 bg-black/10 border-b border-white/5">
        <ActionsBar
          onNewChat={onNewChat}
          searchQuery={searchQuery}
          onSearchChange={onSearchChange}
        />
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar px-2">
        <SessionList
          groupedSessions={groupedSessions}
          activeSessionId={activeSessionId}
          onSwitchSession={onSwitchSession}
          onDeleteSession={onDeleteSession}
        />
      </div>

      <UserInfoBar />
    </aside>
  );
};

export default Sidebar;