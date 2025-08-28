import React, { useState } from 'react';
import { X, Info, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const DemoBanner: React.FC = () => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -50 }}
        className="relative bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 px-4 z-50"
      >
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2">
              <Zap className="h-5 w-5 text-yellow-300" />
              <span className="font-semibold">DEMO SHOWCASE</span>
            </div>
            <div className="hidden sm:flex items-center space-x-2">
              <Info className="h-4 w-4 text-blue-200" />
              <span className="text-sm">
                This is a mockup demonstration showcasing AI-powered document search capabilities. Documents shown are dummy content - create your own projects and upload documents to verify results here.
              </span>
            </div>
          </div>
          
          <button
            onClick={() => setIsVisible(false)}
            className="p-1 rounded-full hover:bg-white/20 transition-colors"
            aria-label="Close demo banner"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        
        {/* Mobile text */}
        <div className="sm:hidden mt-2 text-sm text-center">
          <Info className="h-4 w-4 inline mr-1" />
          Mockup demonstration - dummy content shown. Create your own projects to verify results.
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default DemoBanner;