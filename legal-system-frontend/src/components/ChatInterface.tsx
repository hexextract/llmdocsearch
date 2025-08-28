
import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SendHorizontal, FileText, RotateCw, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ChatMessage } from '@/types';
import { apiService } from '@/lib/apiService';
import { useToast } from '@/components/ui/use-toast';

interface ChatInterfaceProps {
  messages: ChatMessage[];
  onSendMessage: (message: string) => void;
  isLoading?: boolean;
  clientId?: string;
}

const ChatInterface: React.FC<ChatInterfaceProps> = ({
  messages,
  onSendMessage,
  isLoading = false,
  clientId
}) => {
  const [input, setInput] = useState('');
  const endOfMessagesRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!clientId) {
      toast({
        title: "Error",
        description: "Please select a client first",
        variant: "destructive",
        duration: 3000,
      });
      return;
    }
    
    if (input.trim() && !isLoading) {
      onSendMessage(input);
      setInput('');
    }
  };

  useEffect(() => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const renderSourceDocuments = (sourceDocIds?: string[]) => {
    if (!sourceDocIds || sourceDocIds.length === 0) return null;
    
    return (
      <div className="mt-2 pt-2 border-t border-legal-100">
        <p className="text-xs text-muted-foreground mb-1">Sources:</p>
        <div className="space-y-1">
          {sourceDocIds.map((docId, index) => (
            <div key={index} className="flex items-center text-xs text-legal-600">
              <FileText className="h-3 w-3 mr-1" />
              <span>{typeof docId === 'string' ? docId : JSON.stringify(docId)}</span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderAIMessageContent = (content: string) => {
    try {
      if (content.trim().startsWith('{') && content.trim().endsWith('}')) {
        const parsedContent = JSON.parse(content);
        
        if (parsedContent.answer && Array.isArray(parsedContent.sources)) {
          return (
            <>
              <p className="text-sm mb-3">{parsedContent.answer}</p>
              {parsedContent.sources && parsedContent.sources.length > 0 && (
                <div className="mt-2 pt-2 border-t border-legal-100">
                  <p className="text-xs text-legal-600 font-medium mb-1">Sources:</p>
                  <div className="space-y-1.5">
                    {parsedContent.sources.map((source: any, index: number) => (
                      <div key={index} className="flex items-start text-xs bg-legal-50 rounded p-1.5">
                        <BookOpen className="h-3 w-3 mr-1.5 mt-0.5 text-legal-500" />
                        <div>
                          <p className="font-medium text-legal-700">{source.title || `Document #${source.id}`}</p>
                          {source.similarity && (
                            <p className="text-legal-500 text-xs">Relevance: {Math.round(source.similarity * 100) / 100}</p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          );
        }
      }
      
      return <p className="text-sm">{content}</p>;
    } catch (e) {
      return <p className="text-sm">{content}</p>;
    }
  };

  return (
    <div className="flex flex-col h-full bg-legal-50/50 rounded-lg overflow-hidden border border-legal-100">
      {clientId && (
        <div className="px-4 py-2 bg-legal-100 text-xs text-legal-600">
          Searching documents for selected client
        </div>
      )}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 hide-scrollbar">
        {messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-6">
            <div className="w-16 h-16 bg-legal-100 rounded-full flex items-center justify-center mb-4">
              <FileText className="h-8 w-8 text-legal-500" />
            </div>
            <h3 className="text-lg font-medium text-legal-900 mb-2">Select a client to begin</h3>
            <p className="text-legal-600 max-w-md">
              Choose a client from the dropdown above to search through their specific documents
            </p>
          </div>
        ) : (
          <AnimatePresence initial={false}>
            {messages.map((message) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] rounded-lg px-4 py-3 ${
                    message.isUser
                      ? 'bg-legal-600 text-white'
                      : 'bg-white border border-legal-100'
                  }`}
                >
                  {message.isUser ? (
                    <p className="text-sm">{message.content}</p>
                  ) : (
                    renderAIMessageContent(message.content)
                  )}
                  {!message.isUser && !message.content.includes('"sources"') && message.sourceDocuments && 
                    renderSourceDocuments(message.sourceDocuments)}
                </div>
              </motion.div>
            ))}
            
            {isLoading && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex justify-start"
              >
                <div className="max-w-[80%] rounded-lg px-4 py-3 bg-white border border-legal-100">
                  <div className="flex items-center space-x-2">
                    <RotateCw className="h-4 w-4 animate-spin text-legal-500" />
                    <p className="text-sm text-legal-500">Thinking...</p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        )}
        <div ref={endOfMessagesRef} />
      </div>

      <div className="border-t border-legal-100 p-4 bg-white">
        <form onSubmit={handleSubmit} className="flex items-center space-x-2">
          <Input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={clientId ? "Ask about this client's documents..." : "Select a client first"}
            className="flex-1 border-legal-200 focus:ring-legal-500 focus:border-legal-500"
            disabled={isLoading || !clientId}
          />
          <Button 
            type="submit" 
            disabled={isLoading || !input.trim() || !clientId}
            className="bg-legal-600 hover:bg-legal-700 text-white"
          >
            <SendHorizontal className="h-4 w-4" />
          </Button>
        </form>
      </div>
    </div>
  );
};

export default ChatInterface;
