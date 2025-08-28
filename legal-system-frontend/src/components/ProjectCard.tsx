
import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Project } from '@/types';
import { CalendarDays, FileText, Trash2 } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
  onClick?: () => void;
  onDelete?: (e: React.MouseEvent) => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, onClick, onDelete }) => {
  const navigate = useNavigate();
  const documentsCount = project.documentsLength || 0;
  const createdAt = new Date(project.createdAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  const handleClick = () => {
    if (onClick) {
      onClick();
    } else {
      navigate(`/projects/${project.id}`);
    }
  };

  return (
    <motion.div
      whileHover={{ y: -3 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="glass-card rounded-lg overflow-hidden cursor-pointer"
      onClick={handleClick}
    >
      <div className="p-5">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-base font-semibold text-legal-900">{project.name}</h3>
          <div className="flex items-center text-muted-foreground text-xs">
            <CalendarDays className="h-3 w-3 mr-1" />
            {createdAt}
          </div>
        </div>
        
        
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center text-legal-600">
            <FileText className="h-3.5 w-3.5 mr-1" />
            <span>{documentsCount} document{documentsCount !== 1 ? 's' : ''}</span>
          </div>
          <div className="flex items-center">
            {onDelete && (
              <button
                onClick={onDelete}
                className="text-red-500 hover:text-red-700"
                aria-label="Delete project"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
