import React from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, Clock, Zap, Sparkles, ArrowRight } from 'lucide-react';

interface DashboardSearchInterfaceProps {
  searchQuery: string;
  isSearching: boolean;
  onSearchQueryChange: (query: string) => void;
  onSearch: () => void;
  onKeyPress: (e: React.KeyboardEvent) => void;
}

const DashboardSearchInterface: React.FC<DashboardSearchInterfaceProps> = ({
  searchQuery,
  isSearching,
  onSearchQueryChange,
  onSearch,
  onKeyPress,
}) => {
  const sampleQueries = [
    "What are the payment terms in the software development agreement?",
    "What compliance policies do we have for healthcare?",
    "Show me the solar panel installation details",
    "What projects are in the financial services sector?",
    "Find documents related to AI implementation",
    "What are the key risk factors mentioned?"
  ];

  return (
    <>
      <div className="space-y-4">
        <div className="relative">
          <Input
            placeholder="Ask any question about your documents..."
            value={searchQuery}
            onChange={(e) => onSearchQueryChange(e.target.value)}
            onKeyPress={onKeyPress}
            className="pr-12 py-6 text-lg bg-white/50 border-2 border-gray-200 focus:border-blue-500 focus:bg-white transition-all"
          />
          <Button
            onClick={onSearch}
            disabled={!searchQuery.trim() || isSearching}
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-blue-600 hover:bg-blue-700"
          >
            {isSearching ? (
              <Clock className="h-4 w-4 animate-spin" />
            ) : (
              <Search className="h-4 w-4" />
            )}
          </Button>
        </div>

        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-500">
            Try asking specific questions about your documents
          </p>
          <Button
            onClick={onSearch}
            disabled={!searchQuery.trim() || isSearching}
            size="lg"
            className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
          >
            {isSearching ? (
              <>
                <Clock className="h-5 w-5 mr-2 animate-spin" />
                Searching...
              </>
            ) : (
              <>
                <Zap className="h-5 w-5 mr-2" />
                Start AI Chat
              </>
            )}
          </Button>
        </div>
      </div>

      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-6">
        <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
          <Sparkles className="h-4 w-4 mr-2 text-blue-600" />
          Try these sample questions:
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
          {sampleQueries.map((query, index) => (
            <button
              key={index}
              onClick={() => onSearchQueryChange(query)}
              className="text-left p-3 rounded-lg bg-white/70 hover:bg-white border border-gray-200 hover:border-blue-300 transition-all group"
            >
              <span className="text-sm text-gray-700 group-hover:text-blue-700">"{query}"</span>
              <ArrowRight className="h-3 w-3 ml-2 opacity-0 group-hover:opacity-100 inline-block transition-opacity" />
            </button>
          ))}
        </div>
      </div>
    </>
  );
};

export default DashboardSearchInterface;