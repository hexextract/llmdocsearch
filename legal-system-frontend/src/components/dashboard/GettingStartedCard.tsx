import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Play } from 'lucide-react';

interface GettingStartedCardProps {
  totalDocuments: number;
}

const GettingStartedCard: React.FC<GettingStartedCardProps> = ({ totalDocuments }) => {
  const navigate = useNavigate();

  if (totalDocuments > 0) {
    return null;
  }

  return (
    <Card className="bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200">
      <CardHeader>
        <CardTitle className="text-lg text-amber-800 flex items-center">
          <Play className="h-5 w-5 mr-2" />
          Getting Started
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-amber-700 mb-4">
          Start by uploading your first document to experience AI-powered search!
        </p>
        <Button 
          size="sm" 
          className="w-full bg-amber-600 hover:bg-amber-700 text-white"
          onClick={() => navigate('/documents')}
        >
          Upload First Document
        </Button>
      </CardContent>
    </Card>
  );
};

export default GettingStartedCard;