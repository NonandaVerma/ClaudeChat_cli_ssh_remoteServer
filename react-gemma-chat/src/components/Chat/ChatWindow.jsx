import ChatHeader from './ChatHeader';
import MessageContainer from './MessageContainer';
import InputBox from './InputBox';

const ChatWindow = ({
  onToggleSidebar,
  activeSession,
  messages,
  isTyping,
  error,
  onSendMessage,
  onClearError,
  onClearMessages,
  onNewChat,
  isClaudeReady,
}) => {

  return (

    <div className="flex flex-col h-full w-full bg-(--color-ui-window-bg) relative transition-colors duration-300">

      <ChatHeader
        onToggleSidebar={onToggleSidebar}
        activeSession={activeSession}
        onClearMessages={onClearMessages}
      />

      <div className="flex-1 overflow-hidden relative">

        <MessageContainer
          messages={messages}
          isTyping={isTyping}
          error={error}
          onClearError={onClearError}
          onNewChat={onNewChat}
          isClaudeReady={isClaudeReady}
        />

      </div>

      <InputBox
        onSendMessage={onSendMessage}
        isLoading={isTyping}
        activeSession={activeSession}
        isClaudeReady={isClaudeReady}
      />

    </div>
  );
};

export default ChatWindow;