import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileText, Users } from 'lucide-react';

interface StatsCardsProps {
  stats: {
    total_projects: number;
    total_documents: number;
  };
  loading: boolean;
}

const StatsCards: React.FC<StatsCardsProps> = ({ stats, loading }) => {
  const navigate = useNavigate();

  if (loading) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="animate-pulse space-y-4">
            <div className="h-4 bg-gray-200 rounded w-3/4"></div>
            <div className="h-8 bg-gray-200 rounded w-1/2"></div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3 }}
      >
        <Card 
          className="bg-gradient-to-br from-green-50 to-emerald-50 border-green-200 cursor-pointer hover:shadow-md transition-shadow"
          onClick={() => navigate('/documents')}
        >
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-600">Total Documents</p>
                <p className="text-2xl font-bold text-green-700">{stats.total_documents}</p>
                <Button 
                  variant="link" 
                  size="sm" 
                  className="p-0 h-auto text-green-600 hover:text-green-700"
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate('/documents');
                  }}
                >
                  View All →
                </Button>
              </div>
              <FileText className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3, delay: 0.1 }}
      >
        <Card 
          className="bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200 cursor-pointer hover:shadow-md transition-shadow"
          onClick={() => navigate('/projects')}
        >
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-600">Total Projects</p>
                <p className="text-2xl font-bold text-blue-700">{stats.total_projects}</p>
                <Button 
                  variant="link" 
                  size="sm" 
                  className="p-0 h-auto text-blue-600 hover:text-blue-700"
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate('/projects');
                  }}
                >
                  View All →
                </Button>
              </div>
              <Users className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};

export default StatsCards;