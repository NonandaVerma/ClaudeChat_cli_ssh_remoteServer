
import { useEffect, useRef, useState } from "react";
import socket from "../utils/socket";

const useChat = (activeSession, updateSessionMessages ) => {

  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [error, setError] = useState("");
  const previousSessionIdRef = useRef(null);

  // session switch
  if ( activeSession?.id !== previousSessionIdRef.current) {
    previousSessionIdRef.current = activeSession?.id;

    if (activeSession) {
      const incomingMessages = activeSession.messages || [];

      if (JSON.stringify(incomingMessages) !==  JSON.stringify(messages)) 
      {
        setMessages(incomingMessages);
      }
    }
    else {
      if (messages.length > 0) setMessages([]);
    }
  }

  // socket events
  useEffect(() => {

   // start response
    const handleStart = () => {
      console.log( "Claude response started");    
      setIsTyping(true);
    };

     // FINAL COMPLETE RESPONSE
    const handleComplete = ( response ) => {

      console.log("Claude final response:",  response );

      const assistantMessage = {
        role: "assistant",
        content: response,
      };

      setMessages((prev) => {
        const updated = [
          ...prev,
          assistantMessage
        ];

        if (activeSession) {
          updateSessionMessages(
            activeSession.id,
            updated
          );
        }

        return updated;
      });
      setIsTyping(false);
    };

    // response end
    const handleEnd = () => {
      console.log("Claude response finished");
      setIsTyping(false);
    };


    // errors
    const handleError = (err) => {
      console.log("Claude error:",err);
      setError(typeof err === "string" ? err : "Claude connection failed");
      setIsTyping(false);
    };

    socket.on( "claude-response-start", handleStart );
    socket.on( "claude-response-complete", handleComplete);
    socket.on( "claude-response-end", handleEnd );
    socket.on( "claude-error", handleError );


    return () => {

      socket.off(
        "claude-response-start",
        handleStart
      );

      socket.off(
        "claude-response-complete",
        handleComplete
      );

      socket.off(
        "claude-response-end",
        handleEnd
      );

      socket.off(
        "claude-error",
        handleError
      );
    };

  }, [activeSession?.id]);



  // SEND MESSAGE
  const sendMessage = (prompt) => {

    if (!prompt.trim()) return;

    if (!activeSession) return;

    const userMessage = {
      role: "user",
      content: prompt,
    };

    const updated = [
      ...messages,
      userMessage
    ];

    setMessages(updated);

    updateSessionMessages(
      activeSession.id,
      updated
    );

    socket.emit(
      "claude-message",
      { prompt }
    );
  };


  // clear error
  const clearError = () => {
    setError("");
  };

  // clear chat
  const clearMessages = () => {
    if (!activeSession) return;
    setMessages([]);
    updateSessionMessages(
      activeSession.id,
      []
    );
  };



  return {
    messages,
    isTyping,
    error,
    sendMessage,
    clearError,
    clearMessages,
  };
};

export default useChat;