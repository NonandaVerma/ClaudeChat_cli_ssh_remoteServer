import { useEffect, useMemo, useState } from 'react';
const STORAGE_KEY = 'claude-ui-sessions';

const useSessions = () => {

  // load sessions from local storage
  const [sessions, setSessions] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    }
    catch {
      return [];
    }
  });

  // load active session
  const [activeSessionId, setActiveSessionId] = useState(() => {
    try {
      const saved =  localStorage.getItem(STORAGE_KEY);
      if (!saved) return null;
      const parsed = JSON.parse(saved);
      return parsed[0]?.id || null;
    }
    catch {
      return null;
    }
  });

  const [searchQuery, setSearchQuery] =  useState('');

  // save the sessions
  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(sessions)
    );
  }, [sessions]);

  // create session
  const createSession = () => {
    const id = Date.now().toString();

    const newSession = {
      id,
      title: 'New Chat',
      messages: [],
      createdAt: Date.now(),
    };

    setSessions(prev => [
      newSession,
      ...prev
    ]);

    setActiveSessionId(id);
  };

  // switch session
  const switchSession = (id) => {
    setActiveSessionId(id);
  };

  // delete session
  const deleteSession = (id) => {

    const updated = sessions.filter(s => s.id !== id);
    setSessions(updated);

    if (activeSessionId === id) {
      setActiveSessionId(
        updated[0]?.id || null
      );
    }
  };


  // update messages
  const updateSessionMessages = ( sessionId, messages ) => {

    setSessions(prev =>
      prev.map(session => {
        if (session.id !== sessionId)
          return session;

        return {
          ...session,
          messages,
          title:  messages[0]?.content?.slice(0, 30)  || 'New Chat'
        };
      })
    );
  };

  // active session
  const activeSession = sessions.find( s => s.id === activeSessionId ) || null;

  // search filter
  const filteredSessions = useMemo(() => {

    if (!searchQuery.trim())
      return sessions;

    return sessions.filter(session =>
      session.title.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [sessions, searchQuery]);

  // group by date
  const groupSessionsByDate = (sessionsToGroup) => {
    return { Today: sessionsToGroup };
  };

  return {
    sessions,
    filteredSessions,
    activeSession,
    activeSessionId,
    searchQuery,
    setSearchQuery,
    createSession,
    switchSession,
    deleteSession,
    updateSessionMessages,
    groupSessionsByDate,
  };
};

export default useSessions;