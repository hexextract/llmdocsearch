import React, { useEffect, useState, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import OnboardingSection from '@/components/dashboard/OnboardingSection';
import AIAssistantCard from '@/components/dashboard/AIAssistantCard';
import StatsCards from '@/components/dashboard/StatsCards';
import QuickActions from '@/components/dashboard/QuickActions';
import GettingStartedCard from '@/components/dashboard/GettingStartedCard';
import TechSpecsDialog from '@/components/dashboard/TechSpecsDialog';
import { apiService } from '@/lib/apiService';
import { Project, ChatMessage } from '@/types';
import { v4 as uuidv4 } from 'uuid';
import { toast } from 'sonner';

const Dashboard = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [projects, setProjects] = useState<Project[]>([]);
  const [selectedProject, setSelectedProject] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [stats, setStats] = useState({
    total_projects: 0,
    total_documents: 0
  });
  const [loading, setLoading] = useState(true);
  const [showOnboarding, setShowOnboarding] = useState(true);
  const [viewMode, setViewMode] = useState<'search' | 'chat'>('search');
  
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoadingResponse, setIsLoadingResponse] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [dashboardData, projectsData] = await Promise.all([
          apiService.getDashboardStats(),
          apiService.getProjects()
        ]);
        setStats(dashboardData);
        setProjects(projectsData);
        
        const hasSeenOnboarding = localStorage.getItem('hasSeenOnboarding');
        setShowOnboarding(!hasSeenOnboarding);

        if (location.state?.initialQuery) {
          setSearchQuery(location.state.initialQuery);
          setSelectedProject(location.state.projectId || 'all');
          setViewMode('chat');
          setTimeout(() => {
            handleSendMessage(location.state.initialQuery);
          }, 100);
        }
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [location.state]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSearch = async () => {
    if (!searchQuery.trim()) return;
    
    setViewMode('chat');
    await handleSendMessage(searchQuery);
  };

  const handleSendMessage = async (messageText: string) => {
    if (!messageText.trim() || isLoadingResponse) return;

    const userMessage: ChatMessage = {
      id: uuidv4(),
      content: messageText,
      isUser: true,
      timestamp: new Date().toISOString(),
    };

    setMessages(prev => [...prev, userMessage]);
    setIsLoadingResponse(true);
    setSearchQuery('');

    try {
      const projectId = selectedProject !== 'all' ? selectedProject : undefined;
      
      const response = await apiService.sendMessageToLLM(messageText, messages, projectId);

      const assistantMessage: ChatMessage = {
        id: uuidv4(),
        content: response.answer || response.message || 'No response received',
        isUser: false,
        timestamp: new Date().toISOString(),
        sourceDocuments: response.sources || [],
      };

      setMessages(prev => [...prev, assistantMessage]);
      
      if (response.sources && response.sources.length > 0) {
        const searchScope = selectedProject === 'all' ? 'across all projects' : 
          `in ${projects.find(p => p.id === projectId)?.name || 'selected project'}`;
        toast.success(`Found ${response.sources.length} relevant document${response.sources.length !== 1 ? 's' : ''} ${searchScope}`);
      } else if (selectedProject === 'all') {
        toast.info('Searched across all projects');
      }
    } catch (error) {
      console.error('Error sending message:', error);
      const errorMessage: ChatMessage = {
        id: uuidv4(),
        content: 'Sorry, I encountered an error while processing your request. Please try again.',
        isUser: false,
        timestamp: new Date().toISOString(),
      };
      setMessages(prev => [...prev, errorMessage]);
      toast.error('Failed to get AI response');
    } finally {
      setIsLoadingResponse(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (viewMode === 'chat') {
        handleSendMessage(searchQuery);
      } else {
        handleSearch();
      }
    }
  };

  const dismissOnboarding = () => {
    setShowOnboarding(false);
    localStorage.setItem('hasSeenOnboarding', 'true');
  };

  const clearChat = () => {
    setMessages([]);
    setViewMode('search'); 
    toast.success('Chat cleared - switched to search mode');
  };


  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8 max-w-7xl">
        <OnboardingSection
          showOnboarding={showOnboarding}
          totalDocuments={stats.total_documents}
          onDismissOnboarding={dismissOnboarding}
          onViewModeChange={setViewMode}
        />

        <div className="grid lg:grid-cols-4 gap-8">
          <div className="lg:col-span-3">
            <AIAssistantCard
              selectedProject={selectedProject}
              projects={projects}
              viewMode={viewMode}
              messages={messages}
              searchQuery={searchQuery}
              isSearching={isSearching}
              isLoadingResponse={isLoadingResponse}
              onProjectChange={setSelectedProject}
              onSearchQueryChange={setSearchQuery}
              onSearch={handleSearch}
              onSendMessage={handleSendMessage}
              onClearChat={clearChat}
              onKeyPress={handleKeyPress}
            />
          </div>

          <div className="lg:col-span-1 space-y-6">
            <StatsCards stats={stats} loading={loading} />
            <QuickActions />
            <GettingStartedCard totalDocuments={stats.total_documents} />
          </div>
        </div>
      </main>
      
      <TechSpecsDialog />
    </div>
  );
};

export default Dashboard;