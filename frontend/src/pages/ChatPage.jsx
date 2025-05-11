import React, { useEffect, useRef } from 'react';
import { MessageSquare } from 'lucide-react';
import useChat from '../hooks/useChat';
import ChatMessage from '../components/ChatMessage';
import ChatInput from '../components/ChatInput';

const ChatPage = () => {
  const { messages, inputValue, setInputValue, isLoading, handleSendMessage, sessionId } = useChat();
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="flex flex-col h-screen w-full bg-white relative">
      {/* Header - fixed at top */}
      <div className="sticky top-0 border-b border-gray-200 bg-white z-10">
        <div className="flex justify-between items-center p-4">
          <div className="flex items-center gap-2">
            <MessageSquare className="h-5 w-5 text-blue-500" />
            <h2 className="text-xl font-semibold text-gray-800">Agent Chat</h2>
          </div>
          {sessionId && (
            <div className="text-xs text-gray-500 bg-gray-100 py-1 px-2 rounded-md">
              Session: <span className="font-mono">{sessionId}</span>
            </div>
          )}
        </div>
      </div>

      {/* Chat messages - scrollable area */}
      <div className="flex-grow overflow-y-auto p-4 pb-24">
        {messages.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <p className="text-gray-400 text-center">
              Start a conversation by sending a message below
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {messages.map((msg) => (
              <ChatMessage key={msg.id} message={msg} />
            ))}
            <div ref={messagesEndRef} className="h-1" />
          </div>
        )}
      </div>

      {/* Input - fixed at bottom */}
      <div className="sticky bottom-0 border-t border-gray-200 bg-gray-50 p-4 z-10">
        <ChatInput
          value={inputValue}
          onChange={setInputValue}
          onSubmit={handleSendMessage}
          isLoading={isLoading}
        />
      </div>
    </div>
  );
};

export default ChatPage;