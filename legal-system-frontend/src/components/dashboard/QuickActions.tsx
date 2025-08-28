import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Upload, Users } from 'lucide-react';

const QuickActions: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Quick Actions</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <Button 
          className="w-full justify-start bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white"
          onClick={() => navigate('/documents')}
        >
          <Upload className="h-4 w-4 mr-2" />
          Upload Documents
        </Button>
        
        <Button 
          variant="outline" 
          className="w-full justify-start"
          onClick={() => navigate('/projects')}
        >
          <Users className="h-4 w-4 mr-2" />
          Create Project
        </Button>
      </CardContent>
    </Card>
  );
};

export default QuickActions;