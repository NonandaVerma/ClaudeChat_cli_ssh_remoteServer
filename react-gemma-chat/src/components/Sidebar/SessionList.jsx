import SessionItem from './SessionItem';

const SessionList = ({
  groupedSessions,
  activeSessionId,
  onSwitchSession,
  onDeleteSession,
}) => {
  // No sessions at all
  if (!groupedSessions || Object.keys(groupedSessions).length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
        <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-4">
          <span className="text-2xl">💬</span>
        </div>
        <p className="text-sm font-bold text-brand-medium">No chats yet</p>
        <p className="text-xs text-brand-medium/50 mt-1">
          Hit "New Chat" to get started
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 py-2">
      {Object.entries(groupedSessions).map(([groupLabel, sessions]) => (
        <section key={groupLabel}>
          {/* Group label: Today / Yesterday / etc */}
          <h3 className="px-3 text-[10px] font-bold uppercase tracking-[0.15em] text-brand-medium/50 mb-3">
            {groupLabel}
          </h3>

          <div className="flex flex-col gap-1">
            {sessions.map((session) => (
              <SessionItem
                key={session.id}
                title={session.title}
                isActive={session.id === activeSessionId}
                onClick={() => onSwitchSession(session.id)}
                onDelete={() => onDeleteSession(session.id)}
              />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
};

export default SessionList;