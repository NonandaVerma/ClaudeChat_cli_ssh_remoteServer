import { useEffect, useRef } from 'react';
import UserMessage from './UserMessage';
import AIMessage from './AIMessage';
import LoadingIndicator from './LoadingIndicator';


const WelcomeScreen = () => {
  const username = localStorage.getItem('username') || 'workspace';

  return (
    <div className="flex flex-col items-center justify-center h-full text-center px-4">
      <div className="bg-brand-orange/10 border border-brand-orange/20 p-5 rounded-2xl mb-6">
        <div className="text-5xl mb-2">⚡</div>
      </div>
      <h2 className="text-2xl font-black text-brand-light mb-2 tracking-tight"> Claude Workspace </h2>
      <p className="text-sm text-brand-medium max-w-xs leading-relaxed mb-2"> Connected to your isolated Claude runtime environment </p>
      <p className="text-[11px] text-brand-orange/70 uppercase tracking-[0.2em] font-bold"> /shared/{username}
      </p>
    </div>
  );
};

const ErrorBanner = ({ error, onClear, }) => {
  return (
    <div className="mx-4 lg:mx-8 mb-4 p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-start justify-between gap-3">
      <div>
        <p className="text-xs font-bold text-red-400 uppercase tracking-wider mb-1"> Claude Runtime Error </p>
        <p className="text-xs text-red-300/80 leading-relaxed"> {error} </p>
      </div>
      <button onClick={onClear} className="text-red-400 hover:text-red-300 text-xs font-bold shrink-0 mt-0.5">  ✕ </button>
    </div>
  );
};


const MessageContainer = ({ messages, isTyping, error, onClearError, isClaudeReady, }) => {

  const bottomRef = useRef(null);
  const containerRef = useRef(null);

  // auto scroll
  useEffect(() => {
    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({
        behavior: 'smooth'
      });
    }
  }, [messages, isTyping]);

  
  const isEmpty =  messages.length === 0 && !isTyping && isClaudeReady;  // no messages yet

  return (

    <div ref={containerRef} className="h-full overflow-y-auto custom-scrollbar p-4 lg:p-8">
      {/* ERROR */}
      {error && (
        <ErrorBanner error={error} onClear={onClearError}/>
      )}

      <div className="max-w-3xl mx-auto flex flex-col gap-2 pb-32">
        {/* WELCOME */}
        {isEmpty && (<WelcomeScreen /> )}

        {/* SAVED MESSAGES */}
        {messages.map((msg, index) => ( msg.role === 'user' ? 
          ( <UserMessage key={index} content={msg.content}/> ) : (  <AIMessage key={index} content={msg.content} />  )
        ))}
        
        {/* WAITING */}
        {isTyping && ( <LoadingIndicator /> )}

        {/* AUTO SCROLL TARGET */}
        <div ref={bottomRef} />
      </div>
    </div>
  );
};

export default MessageContainer;