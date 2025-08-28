import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import ChatInterface from '@/components/ChatInterface';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ChatMessage, Client } from '@/types';
import { User, Loader2 } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';
import { useToast } from "@/components/ui/use-toast";
import { apiService } from '@/lib/apiService';

const Chatbot = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedClientId, setSelectedClientId] = useState<string>('');
  const [clients, setClients] = useState<Client[]>([]);
  const [isLoadingClients, setIsLoadingClients] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    fetchClients();
  }, []);

  const fetchClients = async () => {
    setIsLoadingClients(true);
    try {
      const response = await apiService.getClients();
      setClients(response);
    } catch (error) {
      console.error('Error fetching clients:', error);
      if (error instanceof Error) {
        toast({
          title: "Error",
          description: error.message,
          variant: "destructive",
          duration: 3000,
        });
      } else {
        toast({
          title: "Error",
          description: "Failed to load clients",
          variant: "destructive",
          duration: 3000,
        });
      }
    } finally {
      setIsLoadingClients(false);
    }
  };

  const handleClientChange = (clientId: string) => {
    if (messages.length > 0) {
      setMessages([]);
      toast({
        title: "New conversation started",
        description: "Changing client context starts a new conversation",
        duration: 3000,
      });
    }
    
    setSelectedClientId(clientId);
  };

  const handleSendMessage = async (content: string) => {
    if (!selectedClientId) {
      toast({
        title: "Error",
        description: "Please select a client first",
        variant: "destructive",
        duration: 3000,
      });
      return;
    }
    
    const userMessage: ChatMessage = {
      id: uuidv4(),
      content,
      isUser: true,
      timestamp: new Date().toISOString()
    };
    
    setMessages((prevMessages) => [...prevMessages, userMessage]);
    
    setIsLoading(true);
    
    try {
      const response = await apiService.sendMessageToLLM(content, messages, selectedClientId);
      
      if (response) {
        let aiMessage: ChatMessage;
        
        if (typeof response === 'string') {
          aiMessage = {
            id: uuidv4(),
            content: response,
            isUser: false,
            timestamp: new Date().toISOString()
          };
        } else {
          aiMessage = {
            id: uuidv4(),
            content: JSON.stringify(response),
            isUser: false,
            timestamp: new Date().toISOString(),
            sourceDocuments: Array.isArray(response.sourceDocuments) ? response.sourceDocuments : undefined
          };
        }
        
        setMessages((prevMessages) => [...prevMessages, aiMessage]);
      } else {
        throw new Error("Failed to get response from AI");
      }
    } catch (error) {
      console.error('API error:', error);
      if (error instanceof Error) {
        toast({
          title: "Error",
          description: error.message,
          variant: "destructive",
          duration: 3000,
        });
      } else {
        toast({
          title: "Error",
          description: "Failed to get response from AI",
          variant: "destructive",
          duration: 3000,
        });
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-legal-900">Search Assistant</h1>
            <p className="text-legal-600">Ask questions and search through your project documents with AI</p>
          </div>
          
          <div className="mt-4 md:mt-0 w-full md:w-64">
            {isLoadingClients ? (
              <div className="flex items-center space-x-2 text-legal-600">
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Loading clients...</span>
              </div>
            ) : (
              <Select value={selectedClientId} onValueChange={handleClientChange}>
                <SelectTrigger className="border-legal-200">
                  <div className="flex items-center">
                    <User className="w-4 h-4 mr-2 text-legal-400" />
                    <SelectValue placeholder="Select a client" />
                  </div>
                </SelectTrigger>
                <SelectContent>
                  {clients.map((client) => (
                    <SelectItem key={client.id} value={client.id}>
                      {client.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          </div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-1 gap-6">
          <div className="h-[70vh]">
            <ChatInterface
              messages={messages}
              onSendMessage={handleSendMessage}
              isLoading={isLoading}
              clientId={selectedClientId}
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Chatbot;
