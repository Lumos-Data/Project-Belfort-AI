
import React from 'react';
import { User, Bot } from 'lucide-react';

const ChatMessage = ({ message }) => {
    const { text, sender, timestamp } = message;
    const isUser = sender === 'user';
  
    // Formatting the timestamp
    const formattedTime = new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  
    return (
      <div className={`flex mb-4 ${isUser ? 'justify-end' : 'justify-start'}`}>
        <div
          className={`max-w-3/4 lg:max-w-2/3 p-3 rounded-xl shadow-md ${
            isUser
              ? 'bg-blue-600 text-white rounded-br-none'
              : 'bg-gray-200 text-gray-800 rounded-bl-none'
          }`}
        >
          <div className="flex items-center mb-1">
            {isUser ? (
              <User className="h-5 w-5 mr-2 text-blue-100" />
            ) : (
              <Bot className="h-5 w-5 mr-2 text-gray-600" />
            )}
            <span className="font-semibold text-sm">{isUser ? 'You' : 'Agent'}</span>
          </div>
          <p className="text-sm whitespace-pre-wrap">{text}</p>
          <p className={`text-xs mt-1 ${isUser ? 'text-blue-200 text-right' : 'text-gray-500 text-left'}`}>
            {formattedTime}
          </p>
        </div>
      </div>
    );
};

export default ChatMessage;