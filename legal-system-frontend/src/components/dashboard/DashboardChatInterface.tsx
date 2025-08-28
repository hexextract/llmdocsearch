import React, { useRef } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
  MessageCircle,
  RefreshCw,
  Send,
  Bot,
  User,
  Clock
} from 'lucide-react';
import { ChatMessage, Project } from '@/types';

interface DashboardChatInterfaceProps {
  messages: ChatMessage[];
  searchQuery: string;
  isLoadingResponse: boolean;
  selectedProject: string;
  projects: Project[];
  onSearchQueryChange: (query: string) => void;
  onSendMessage: (message: string) => void;
  onClearChat: () => void;
  onKeyPress: (e: React.KeyboardEvent) => void;
  messagesEndRef: React.RefObject<HTMLDivElement>;
}

const DashboardChatInterface: React.FC<DashboardChatInterfaceProps> = ({
  messages,
  searchQuery,
  isLoadingResponse,
  selectedProject,
  projects,
  onSearchQueryChange,
  onSendMessage,
  onClearChat,
  onKeyPress,
  messagesEndRef,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <MessageCircle className="h-5 w-5 text-blue-600" />
          <span className="font-medium">AI Chat ({messages.length} messages)</span>
        </div>
        {messages.length > 0 && (
          <Button variant="outline" size="sm" onClick={onClearChat}>
            <RefreshCw className="h-4 w-4 mr-2" />
            Clear Chat
          </Button>
        )}
      </div>

      <div className="bg-gray-50 rounded-lg p-4 h-96 overflow-y-auto">
        {messages.length === 0 ? (
          <div className="flex items-center justify-center h-full text-gray-500">
            <div className="text-center">
              <Bot className="h-12 w-12 mx-auto mb-4 text-gray-400" />
              <p className="text-lg font-medium">Start a conversation</p>
              <p className="text-sm">Ask me anything about your documents!</p>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`flex items-start space-x-2 max-w-[80%] ${message.isUser ? 'flex-row-reverse' : 'flex-row'}`}>
                  <Avatar className="w-8 h-8">
                    <AvatarFallback className={message.isUser ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-600'}>
                      {message.isUser ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                    </AvatarFallback>
                  </Avatar>
                  <div className={`rounded-lg p-3 ${
                    message.isUser 
                      ? 'bg-blue-600 text-white' 
                      : 'bg-white border'
                  }`}>
                    <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                    {message.sourceDocuments && message.sourceDocuments.length > 0 && (
                      <div className="mt-2 pt-2 border-t border-gray-200">
                        <p className="text-xs text-gray-500 mb-1">Sources:</p>
                        {message.sourceDocuments.slice(0, 3).map((source: any, idx: number) => (
                          <Badge key={idx} variant="outline" className="mr-1 mb-1 text-xs">
                            {source.title}
                            {source.user_name && selectedProject === 'all' && (
                              <span className="ml-1 text-xs text-gray-500">({source.user_name})</span>
                            )}
                          </Badge>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
            {isLoadingResponse && (
              <div className="flex justify-start">
                <div className="flex items-start space-x-2">
                  <Avatar className="w-8 h-8">
                    <AvatarFallback className="bg-gray-100 text-gray-600">
                      <Bot className="h-4 w-4" />
                    </AvatarFallback>
                  </Avatar>
                  <div className="bg-white border rounded-lg p-3">
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4 animate-spin text-blue-600" />
                      <span className="text-sm text-gray-500">AI is thinking...</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      <div className="flex space-x-2">
        <div className="flex-grow relative">
          <Input
            ref={inputRef}
            placeholder="Type your message..."
            value={searchQuery}
            onChange={(e) => onSearchQueryChange(e.target.value)}
            onKeyPress={onKeyPress}
            disabled={isLoadingResponse}
            className="pr-12"
          />
        </div>
        <Button
          onClick={() => onSendMessage(searchQuery)}
          disabled={!searchQuery.trim() || isLoadingResponse}
          className="bg-blue-600 hover:bg-blue-700"
        >
          <Send className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
};

export default DashboardChatInterface;