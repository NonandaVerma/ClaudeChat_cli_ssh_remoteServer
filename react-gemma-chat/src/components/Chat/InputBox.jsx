import { useState, useRef, useEffect } from 'react';
import { HiPaperAirplane } from 'react-icons/hi';

const InputBox = ({ onSendMessage, isLoading, activeSession, isClaudeReady }) => {

  const [input, setInput] = useState('');
  const textareaRef = useRef(null);

  // auto focus
  useEffect(() => {
    if (textareaRef.current && activeSession && isClaudeReady) {
      textareaRef.current.focus();
    }
  }, [activeSession?.id, isClaudeReady]);

  // auto resize textarea
  useEffect(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;
    textarea.style.height = 'auto';
    textarea.style.height = `${Math.min(textarea.scrollHeight, 160)}px`;
  }, [input]);


  const handleSend = () => {

    if (!input.trim()) return;

    if (isLoading) return;

    if (!activeSession) return;

    if (!isClaudeReady) return;
    
    onSendMessage(input.trim());
    setInput('');

    // reset height
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const isDisabled =   isLoading ||  !activeSession || !isClaudeReady;

  return (
    <div className="p-4 lg:p-8 bg-linear-to-t from-(--color-ui-window-bg) via-(--color-ui-window-bg) to-transparent">

      <div className="max-w-3xl mx-auto">

        {/* STATUS TEXT */}
        {!activeSession && (
          <p className="text-center text-xs text-brand-medium/50 font-bold uppercase tracking-widest mb-3">
            Create a new chat to start typing
          </p>
        )}

        {activeSession && !isClaudeReady && (
          <p className="text-center text-xs text-yellow-300/70 font-bold uppercase tracking-widest mb-3">
            Waiting for Claude workspace approval...
          </p>
        )}

        <div className={` flex items-end gap-2 bg-(--color-ui-window-bg) border-2 border-(--color-ui-border) rounded-2xl p-2 px-4 transition-all duration-300 shadow-2xl
          ${!isDisabled ? 'focus-within:border-brand-orange' : 'opacity-60 cursor-not-allowed'}`}>

          {/* textarea */}
          <textarea
            ref={textareaRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={isDisabled}
            placeholder={
              isLoading ? 'Claude is thinking...'
                : !isClaudeReady? 'Waiting for workspace approval...'
                  : activeSession  ? 'Type your message...' : 'Start a new chat first...'
            }
            rows={1}
            className="
              flex-1 bg-transparent py-3 outline-none text-sm
              text-white placeholder:text-brand-medium/50
              resize-none overflow-hidden leading-relaxed
              disabled:cursor-not-allowed
            "
          />


          {/* send button */}
          <button
            onClick={handleSend}
            disabled={isDisabled || !input.trim()}
            className={`
              p-2.5 rounded-xl transition-all shadow-md mb-1 shrink-0
              ${!isDisabled && input.trim()
                ? 'bg-brand-orange text-brand-dark hover:scale-105 active:scale-95'
                : 'bg-white/10 text-brand-medium/50 cursor-not-allowed'}
            `}
          >

            {isLoading
              ? (
                <span className="
                  w-4.5 h-4.5
                  border-2 border-brand-medium/30
                  border-t-brand-orange
                  rounded-full animate-spin block
                " />
              )
              : (
                <HiPaperAirplane
                  size={18}
                  className="rotate-90"
                />
              )
            }

          </button>

        </div>


        <p className="
          text-[9px] text-center mt-2
          text-brand-medium/50 uppercase
          font-bold tracking-widest
        ">

          { isLoading ? 'Claude is generating a response...'
            : !isClaudeReady  ? 'Workspace approval required before chat activation'
              : 'Powered by Claude + Ollama • Enter to send • Shift+Enter for new line'
          }

        </p>

      </div>

    </div>
  );
};

export default InputBox;