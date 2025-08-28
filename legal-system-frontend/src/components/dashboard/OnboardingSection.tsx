import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Logo from '@/components/Logo';
import { Button } from '@/components/ui/button';
import { Upload, ArrowRight, Database, Brain, Search } from 'lucide-react';

interface OnboardingSectionProps {
  showOnboarding: boolean;
  totalDocuments: number;
  onDismissOnboarding: () => void;
  onViewModeChange: (mode: 'search' | 'chat') => void;
}

const OnboardingSection: React.FC<OnboardingSectionProps> = ({
  showOnboarding,
  totalDocuments,
  onDismissOnboarding,
  onViewModeChange,
}) => {
  const navigate = useNavigate();

  const onboardingSteps = [
    {
      icon: <Database className="h-6 w-6" />,
      title: "Upload Documents",
      description: "Start by uploading your documents (PDF, DOCX, TXT) to build your knowledge base"
    },
    {
      icon: <Brain className="h-6 w-6" />,
      title: "AI Analysis",
      description: "Our AI automatically analyzes and indexes your documents for intelligent search"
    },
    {
      icon: <Search className="h-6 w-6" />,
      title: "Smart Search",
      description: "Ask questions in natural language and get precise answers from your documents"
    }
  ];

  return (
    <AnimatePresence>
      {showOnboarding && totalDocuments === 0 && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="mb-8"
        >
          <div className="relative overflow-hidden bg-gradient-to-br from-blue-50 to-indigo-100 rounded-2xl p-8 md:p-12 border border-blue-200">
            <div className="absolute inset-0 bg-gradient-to-b from-blue-50/80 to-white/0 pointer-events-none" />
            
            <div className="relative z-10 text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="flex flex-col items-center justify-center"
              >
                <Logo className="h-16 w-16 mb-4" showText={false} />
                <h1 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
                  Welcome to DocuMind
                </h1>
              </motion.div>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="mt-3 text-lg text-gray-600 max-w-2xl mx-auto"
              >
                Intelligent document search powered by AI. Find, analyze, and extract insights from your documents instantly.
              </motion.p>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="mt-6 flex justify-center gap-x-4"
              >
                <Button 
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6"
                  size="lg"
                  onClick={() => navigate('/documents')}
                >
                  <Upload className="h-4 w-4 mr-2" />
                  Upload Documents
                </Button>
                
                <Button 
                  variant="outline" 
                  className="border-blue-300 text-blue-800 hover:bg-blue-50"
                  size="lg"
                  onClick={onDismissOnboarding}
                >
                  <ArrowRight className="h-4 w-4 mr-2" />
                  Skip Tour
                </Button>
              </motion.div>
            </div>
            
            <Button 
              onClick={onDismissOnboarding}
              variant="ghost"
              size="sm"
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
            >
              ✕
            </Button>
          </div>

          <div className="mt-6 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
            <div className="text-center mb-6">
              <h2 className="text-xl font-bold text-gray-900 mb-2">
                🎯 Get Started in 3 Steps
              </h2>
              <p className="text-gray-600">
                Experience the full power of AI-powered document search
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {onboardingSteps.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 * index }}
                  className="bg-white rounded-lg p-4 shadow-sm border border-gray-100 text-center"
                >
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-lg font-bold text-blue-600">{index + 1}</span>
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-sm text-gray-600 mb-3">{step.description}</p>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => {
                      if (index === 0) navigate('/documents');
                      else if (index === 1) onViewModeChange('search');
                      else onViewModeChange('chat');
                    }}
                    className="w-full text-xs"
                  >
                    {index === 0 ? 'Upload Files' : index === 1 ? 'Try Search' : 'Start Chat'} →
                  </Button>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default OnboardingSection;