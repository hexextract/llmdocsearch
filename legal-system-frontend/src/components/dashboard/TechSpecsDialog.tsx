import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
  Settings,
  CheckCircle,
  Database,
  Brain,
  Zap
} from 'lucide-react';

const TechSpecsDialog: React.FC = () => {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button 
          variant="outline" 
          size="sm"
          className="fixed bottom-4 right-4 shadow-lg bg-white hover:bg-gray-50 border-gray-300 z-50"
        >
          <Settings className="h-4 w-4 mr-2" />
          Tech Specs
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <Settings className="h-5 w-5" />
            <span>DocuMind Technical Specifications</span>
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-6">
          <div>
            <h3 className="font-semibold text-lg mb-3">Technology Stack</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div>
                <Badge variant="secondary" className="mb-2">Frontend</Badge>
                <div className="space-y-1">
                  <p className="text-sm text-gray-600">React + TypeScript</p>
                  <p className="text-sm text-gray-600">Vite Build Tool</p>
                  <p className="text-sm text-gray-600">Tailwind CSS</p>
                  <p className="text-sm text-gray-600">Shadcn/ui Components</p>
                </div>
              </div>
              <div>
                <Badge variant="secondary" className="mb-2">Backend</Badge>
                <div className="space-y-1">
                  <p className="text-sm text-gray-600">Python FastAPI</p>
                  <p className="text-sm text-gray-600">SQLAlchemy ORM</p>
                  <p className="text-sm text-gray-600">PostgreSQL Database</p>
                  <p className="text-sm text-gray-600">Uvicorn ASGI Server</p>
                </div>
              </div>
              <div>
                <Badge variant="secondary" className="mb-2">AI/ML</Badge>
                <div className="space-y-1">
                  <p className="text-sm text-gray-600">OpenAI GPT-4</p>
                  <p className="text-sm text-gray-600">LangChain Framework</p>
                  <p className="text-sm text-gray-600">Vector Embeddings</p>
                  <p className="text-sm text-gray-600">Semantic Search</p>
                </div>
              </div>
            </div>
          </div>
          
          <Separator />
          
          <div>
            <h3 className="font-semibold text-lg mb-3">AI Engine</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Badge variant="secondary" className="mb-2">Language Model</Badge>
                <p className="text-sm text-gray-600 mb-1">OpenAI GPT-4</p>
                <p className="text-xs text-gray-500">Advanced reasoning and context understanding</p>
              </div>
              <div>
                <Badge variant="secondary" className="mb-2">Embeddings</Badge>
                <p className="text-sm text-gray-600 mb-1">text-embedding-ada-002</p>
                <p className="text-xs text-gray-500">High-dimensional vector representations</p>
              </div>
              <div>
                <Badge variant="secondary" className="mb-2">Vector Database</Badge>
                <p className="text-sm text-gray-600 mb-1">PostgreSQL with pgvector</p>
                <p className="text-xs text-gray-500">Efficient similarity search and retrieval</p>
              </div>
              <div>
                <Badge variant="secondary" className="mb-2">Search Method</Badge>
                <p className="text-sm text-gray-600 mb-1">Cosine Similarity</p>
                <p className="text-xs text-gray-500">Semantic document matching</p>
              </div>
            </div>
          </div>
          
          <Separator />
          
          <div>
            <h3 className="font-semibold text-lg mb-3">Supported File Formats</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Badge variant="outline" className="mb-2">Document Formats</Badge>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="text-sm">PDF - Portable Document Format</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="text-sm">DOCX - Microsoft Word Documents</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="text-sm">TXT - Plain Text Files</span>
                  </div>
                </div>
              </div>
              <div>
                <Badge variant="outline" className="mb-2">Processing Features</Badge>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="text-sm">Text extraction and parsing</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="text-sm">Automatic content chunking</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="text-sm">Vector embedding generation</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <Separator />
          
          <div>
            <h3 className="font-semibold text-lg mb-3">Core Features</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Badge variant="outline" className="mb-2">Search Capabilities</Badge>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="text-sm">Semantic search across all documents</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="text-sm">Multi-project search capability</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="text-sm">Context-aware responses</span>
                  </div>
                </div>
              </div>
              <div>
                <Badge variant="outline" className="mb-2">User Experience</Badge>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="text-sm">Real-time chat interface</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="text-sm">Source document citations</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="text-sm">Drag-and-drop file uploads</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <Separator />
          
          <div>
            <h3 className="font-semibold text-lg mb-3">System Architecture</h3>
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                <div className="space-y-2">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                    <Database className="h-6 w-6 text-blue-600" />
                  </div>
                  <h4 className="font-medium">Data Layer</h4>
                  <p className="text-xs text-gray-600">PostgreSQL + pgvector for document storage and similarity search</p>
                </div>
                <div className="space-y-2">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                    <Brain className="h-6 w-6 text-green-600" />
                  </div>
                  <h4 className="font-medium">AI Layer</h4>
                  <p className="text-xs text-gray-600">OpenAI GPT-4 with LangChain for document understanding</p>
                </div>
                <div className="space-y-2">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto">
                    <Zap className="h-6 w-6 text-purple-600" />
                  </div>
                  <h4 className="font-medium">Interface</h4>
                  <p className="text-xs text-gray-600">React TypeScript frontend with real-time interactions</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default TechSpecsDialog;