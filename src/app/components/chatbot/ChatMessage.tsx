import { Bot, User } from 'lucide-react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  quickActions?: { label: string; action: string }[];
}

interface ChatMessageProps {
  message: Message;
  onQuickAction: (action: string) => void;
}

export default function ChatMessage({ message, onQuickAction }: ChatMessageProps) {
  const isUser = message.role === 'user';
  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div className={`flex max-w-[80%] ${isUser ? 'flex-row-reverse' : 'flex-row'} items-start space-x-2`}>
        {/* Avatar */}
        {!isUser && (
          <div className="w-8 h-8 rounded-full bg-sky-500 flex items-center justify-center flex-shrink-0">
            <Bot className="w-5 h-5 text-white" />
          </div>
        )}
        <div className="flex flex-col">
          {/* Message Bubble */}
          <div
            className={`px-4 py-2 rounded-2xl ${
              isUser
                ? 'bg-sky-500 text-white rounded-tr-none'
                : 'bg-gray-100 text-gray-900 rounded-tl-none'
            }`}
          >
            <p className="whitespace-pre-wrap">{message.content}</p>
          </div>
          {/* Quick Actions */}
          {message.quickActions && message.quickActions.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-2">
              {message.quickActions.map((action, index) => (
                <button
                  key={index}
                  onClick={() => onQuickAction(action.action)}
                  className="text-xs px-3 py-1 border border-sky-500 text-sky-500 rounded-full hover:bg-sky-500 hover:text-white transition-colors"
                >
                  {action.label}
                </button>
              ))}
            </div>
          )}
          {/* Timestamp */}
          <p className={`text-xs text-gray-500 mt-1 ${isUser ? 'text-right' : 'text-left'}`}>
            {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </p>
        </div>
      </div>
    </div>
  );
}
