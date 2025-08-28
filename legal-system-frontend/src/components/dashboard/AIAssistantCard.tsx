import React, { useRef } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Brain, MessageCircle } from 'lucide-react';
import { Project, ChatMessage } from '@/types';
import DashboardSearchInterface from './DashboardSearchInterface';
import DashboardChatInterface from './DashboardChatInterface';

interface AIAssistantCardProps {
  selectedProject: string;
  projects: Project[];
  viewMode: 'search' | 'chat';
  messages: ChatMessage[];
  searchQuery: string;
  isSearching: boolean;
  isLoadingResponse: boolean;
  onProjectChange: (value: string) => void;
  onSearchQueryChange: (query: string) => void;
  onSearch: () => void;
  onSendMessage: (message: string) => void;
  onClearChat: () => void;
  onKeyPress: (e: React.KeyboardEvent) => void;
}

const AIAssistantCard: React.FC<AIAssistantCardProps> = ({
  selectedProject,
  projects,
  viewMode,
  messages,
  searchQuery,
  isSearching,
  isLoadingResponse,
  onProjectChange,
  onSearchQueryChange,
  onSearch,
  onSendMessage,
  onClearChat,
  onKeyPress,
}) => {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  return (
    <Card className="shadow-lg border-0 bg-white/70 backdrop-blur-sm">
      <CardHeader className="pb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center">
              <Brain className="h-6 w-6 text-white" />
            </div>
            <div>
              <CardTitle className="text-2xl font-bold text-gray-900">AI Document Assistant</CardTitle>
              <p className="text-gray-600 mt-1">Ask questions and get intelligent responses from your documents</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            {viewMode === 'chat' && messages.length > 0 && (
              <Badge variant="secondary" className="flex items-center space-x-1">
                <MessageCircle className="h-3 w-3" />
                <span>Chat Mode ({messages.length})</span>
              </Badge>
            )}
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-6">
        <div className="flex items-center space-x-4">
          <label className="text-sm font-medium text-gray-700 whitespace-nowrap">Search in:</label>
          <Select value={selectedProject} onValueChange={onProjectChange}>
            <SelectTrigger className="max-w-xs">
              <SelectValue placeholder="Select project..." />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Projects</SelectItem>
              {projects.map((project) => (
                <SelectItem key={project.id} value={project.id}>
                  {project.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {selectedProject !== 'all' ? (
            <Badge variant="outline" className="flex items-center space-x-1">
              <span>Filtered</span>
            </Badge>
          ) : (
            <Badge variant="secondary" className="flex items-center space-x-1 text-xs">
              <span>Searching across all projects</span>
            </Badge>
          )}
        </div>

        {viewMode === 'search' ? (
          <DashboardSearchInterface
            searchQuery={searchQuery}
            isSearching={isSearching}
            onSearchQueryChange={onSearchQueryChange}
            onSearch={onSearch}
            onKeyPress={onKeyPress}
          />
        ) : (
          <DashboardChatInterface
            messages={messages}
            searchQuery={searchQuery}
            isLoadingResponse={isLoadingResponse}
            selectedProject={selectedProject}
            projects={projects}
            onSearchQueryChange={onSearchQueryChange}
            onSendMessage={onSendMessage}
            onClearChat={onClearChat}
            onKeyPress={onKeyPress}
            messagesEndRef={messagesEndRef}
          />
        )}
      </CardContent>
    </Card>
  );
};

export default AIAssistantCard;