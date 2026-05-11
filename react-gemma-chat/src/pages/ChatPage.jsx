import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Sidebar from '../components/Sidebar/Sidebar';
import ChatWindow from '../components/Chat/ChatWindow';
import useChat from '../hooks/useChat';
import useSessions from '../hooks/useSessions';


const ChatPage = () => {
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // BACKEND HEALTH CHECK
  useEffect(() => {
    const checkConnection = async () => {
      try {
        await axios.get('http://localhost:3001/' );
      }
      catch (err) {
        console.log('Backend unreachable',err);
        navigate('/connect');
      }
    };

    checkConnection();
  }, [navigate]);

  // CHAT SESSIONS
  const {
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
  } = useSessions();

  // CHAT HOOK
  const {
    messages,
    isTyping,
    error,
    sendMessage,
    clearError,
    clearMessages,
  } = useChat(activeSession, updateSessionMessages  );

  const isClaudeReady = true; // bcz approval from client side rn

  return (

    <main className=" flex h-screen w-full overflow-hidden bg-(--color-ui-window-bg)">

      {/* MOBILE OVERLAY */}
      {isSidebarOpen && (
        <div className=" fixed inset-0 z-40 bg-black/60 lg:hidden  backdrop-blur-sm" onClick={() => setIsSidebarOpen(false) } />
      )}

      {/* SIDEBAR */}
      <div className={`fixed inset-y-0 left-0 z-50  w-(--sidebar-width) transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0
         ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} `}>

        <Sidebar
          onClose={() => setIsSidebarOpen(false) }
          groupedSessions={ groupSessionsByDate(  filteredSessions ) }
          activeSessionId={ activeSessionId }
          searchQuery={searchQuery}
          onSearchChange={ setSearchQuery }
          onNewChat={() => {
            createSession();
            setIsSidebarOpen(false);
          }}
          onSwitchSession={(id) => {
            switchSession(id);
            setIsSidebarOpen(false);
          }}
          onDeleteSession={ deleteSession }
        />
      </div>

      {/* CHAT WINDOW */}
      <div className="  flex-1 min-w-0 flex flex-col  ">
        <ChatWindow
          onToggleSidebar={() => setIsSidebarOpen(true)}
          activeSession={ activeSession}
          messages={messages}
          isTyping={isTyping}
          error={error}
          onSendMessage={ sendMessage}
          onClearError={ clearError}
          onClearMessages={ clearMessages}
          onNewChat={ createSession}
          isClaudeReady={ isClaudeReady}
        />
      </div>
    </main>
  );
};

export default ChatPage;