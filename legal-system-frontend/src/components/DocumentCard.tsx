
import React from 'react';
import { motion } from 'framer-motion';
import { Document } from '@/types';
import { CalendarDays, FileText, User, Trash2 } from 'lucide-react';

interface DocumentCardProps {
  document: Document;
  onClick?: () => void;
  onDelete?: (e: React.MouseEvent) => void;
}

const DocumentCard: React.FC<DocumentCardProps> = ({ document, onClick, onDelete }) => {
  const createdAt = new Date(document.createdAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  const excerpt = document.content.length > 120 
    ? `${document.content.substring(0, 120)}...` 
    : document.content;

  return (
    <motion.div
      whileHover={{ y: -3 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="glass-card rounded-lg overflow-hidden cursor-pointer"
      onClick={onClick}
    >
      <div className="p-5">
        <div className="flex justify-between items-start mb-3">
          <div className="inline-flex px-2 py-1 rounded text-xs font-medium bg-legal-100 text-legal-800">
            {document.type}
          </div>
          <div className="flex items-center text-muted-foreground text-xs">
            <CalendarDays className="h-3 w-3 mr-1" />
            {createdAt}
          </div>
        </div>
        
        <h3 className="text-base font-semibold mb-2 text-legal-900">{document.title}</h3>
        
        <p className="text-sm text-muted-foreground mb-4 line-clamp-3">{excerpt}</p>
        
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center text-muted-foreground">
            <User className="h-3.5 w-3.5 mr-1" />
            <span>
              {document.clientName || 'Unknown Client'}
            </span>
          </div>
          {onDelete && (
            <button
              onClick={onDelete}
              className="text-red-500 hover:text-red-700"
              aria-label="Delete document"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default DocumentCard;
