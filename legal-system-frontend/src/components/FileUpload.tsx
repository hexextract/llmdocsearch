import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { 
  Upload, 
  FileText, 
  File, 
  X, 
  CheckCircle, 
  AlertCircle,
  Cloud,
  Loader2
} from 'lucide-react';
import { Project } from '@/types';

interface FileUploadProps {
  projects: Project[];
  selectedProjectId?: string;
  onUploadComplete?: () => void;
}

interface UploadFile {
  id: string;
  file: File;
  progress: number;
  status: 'pending' | 'uploading' | 'success' | 'error';
  error?: string;
}

const FileUpload: React.FC<FileUploadProps> = ({ 
  projects, 
  selectedProjectId,
  onUploadComplete 
}) => {
  const [files, setFiles] = useState<UploadFile[]>([]);
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const acceptedTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'text/plain'];
  const maxFileSize = 10 * 1024 * 1024; // 10MB

  const getFileIcon = (fileType: string) => {
    if (fileType.includes('pdf')) return <File className="h-8 w-8 text-red-500" />;
    if (fileType.includes('word')) return <FileText className="h-8 w-8 text-blue-500" />;
    return <FileText className="h-8 w-8 text-gray-500" />;
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const validateFile = (file: File): string | null => {
    if (!acceptedTypes.includes(file.type)) {
      return 'File type not supported. Please upload PDF, DOCX, or TXT files.';
    }
    if (file.size > maxFileSize) {
      return 'File size too large. Maximum size is 10MB.';
    }
    return null;
  };

  const addFiles = (newFiles: FileList | File[]) => {
    const fileArray = Array.from(newFiles);
    const validFiles = fileArray
      .filter(file => {
        const error = validateFile(file);
        if (error) {
          console.error(`${file.name}: ${error}`);
          return false;
        }
        return true;
      })
      .map((file): UploadFile => ({
        id: Date.now() + Math.random().toString(),
        file,
        progress: 0,
        status: 'pending'
      }));

    setFiles(prev => [...prev, ...validFiles]);
  };

  const removeFile = (id: string) => {
    setFiles(prev => prev.filter(file => file.id !== id));
  };

  const simulateUpload = async (fileItem: UploadFile) => {
    setFiles(prev => prev.map(f => 
      f.id === fileItem.id ? { ...f, status: 'uploading' as const } : f
    ));

    for (let progress = 0; progress <= 100; progress += 10) {
      await new Promise(resolve => setTimeout(resolve, 200));
      setFiles(prev => prev.map(f => 
        f.id === fileItem.id ? { ...f, progress } : f
      ));
    }

    const success = Math.random() > 0.2;
    
    setFiles(prev => prev.map(f => 
      f.id === fileItem.id 
        ? { 
            ...f, 
            status: success ? 'success' as const : 'error' as const,
            error: success ? undefined : 'Upload failed. Please try again.'
          }
        : f
    ));

    if (success && onUploadComplete) {
      onUploadComplete();
    }
  };

  const uploadFiles = async () => {
    const pendingFiles = files.filter(f => f.status === 'pending');
    
    await Promise.all(
      pendingFiles.map(file => simulateUpload(file))
    );
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    
    if (e.dataTransfer.files) {
      addFiles(e.dataTransfer.files);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      addFiles(e.target.files);
    }
  };

  const clearCompleted = () => {
    setFiles(prev => prev.filter(f => f.status !== 'success' && f.status !== 'error'));
  };

  const hasUploads = files.length > 0;
  const pendingUploads = files.filter(f => f.status === 'pending');
  const completedUploads = files.filter(f => f.status === 'success').length;
  const failedUploads = files.filter(f => f.status === 'error').length;

  return (
    <div className="space-y-6">
      {/* Upload Zone */}
      <Card 
        className={`border-2 border-dashed transition-all cursor-pointer ${
          dragOver 
            ? 'border-blue-500 bg-blue-50' 
            : 'border-gray-300 hover:border-gray-400 hover:bg-gray-50'
        }`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onClick={() => fileInputRef.current?.click()}
      >
        <CardContent className="p-8">
          <div className="text-center">
            <motion.div
              animate={dragOver ? { scale: 1.1 } : { scale: 1 }}
              className="mx-auto mb-4"
            >
              <Cloud className={`h-16 w-16 mx-auto ${dragOver ? 'text-blue-500' : 'text-gray-400'}`} />
            </motion.div>
            
            <h3 className="text-lg font-semibold mb-2">
              {dragOver ? 'Drop files here' : 'Upload Documents'}
            </h3>
            
            <p className="text-gray-600 mb-4">
              Drag and drop your files here, or click to browse
            </p>
            
            <div className="flex justify-center space-x-2 mb-4">
              <Badge variant="outline">PDF</Badge>
              <Badge variant="outline">DOCX</Badge>
              <Badge variant="outline">TXT</Badge>
            </div>
            
            <p className="text-sm text-gray-500">
              Maximum file size: 10MB per file
            </p>
            
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept=".pdf,.docx,.txt"
              onChange={handleFileSelect}
              className="hidden"
            />
          </div>
        </CardContent>
      </Card>

      {/* File List */}
      <AnimatePresence>
        {hasUploads && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold">
                    Upload Queue ({files.length} files)
                  </h3>
                  
                  <div className="flex space-x-2">
                    {pendingUploads.length > 0 && (
                      <Button 
                        onClick={uploadFiles}
                        className="bg-blue-600 hover:bg-blue-700"
                      >
                        <Upload className="h-4 w-4 mr-2" />
                        Upload All ({pendingUploads.length})
                      </Button>
                    )}
                    
                    {(completedUploads > 0 || failedUploads > 0) && (
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={clearCompleted}
                      >
                        Clear Completed
                      </Button>
                    )}
                  </div>
                </div>

                <div className="space-y-3">
                  {files.map((fileItem) => (
                    <motion.div
                      key={fileItem.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg"
                    >
                      {getFileIcon(fileItem.file.type)}
                      
                      <div className="flex-grow">
                        <div className="flex items-center justify-between mb-1">
                          <p className="font-medium text-sm">{fileItem.file.name}</p>
                          <div className="flex items-center space-x-2">
                            {fileItem.status === 'success' && (
                              <CheckCircle className="h-4 w-4 text-green-500" />
                            )}
                            {fileItem.status === 'error' && (
                              <AlertCircle className="h-4 w-4 text-red-500" />
                            )}
                            {fileItem.status === 'uploading' && (
                              <Loader2 className="h-4 w-4 text-blue-500 animate-spin" />
                            )}
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => removeFile(fileItem.id)}
                              className="h-6 w-6 p-0"
                            >
                              <X className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between text-sm text-gray-500">
                          <span>{formatFileSize(fileItem.file.size)}</span>
                          <span className="capitalize">{fileItem.status}</span>
                        </div>
                        
                        {fileItem.status === 'uploading' && (
                          <Progress value={fileItem.progress} className="mt-2" />
                        )}
                        
                        {fileItem.error && (
                          <p className="text-red-500 text-xs mt-1">{fileItem.error}</p>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Upload Summary */}
                {(completedUploads > 0 || failedUploads > 0) && (
                  <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex space-x-4">
                        {completedUploads > 0 && (
                          <span className="text-green-600 font-medium">
                            {completedUploads} uploaded successfully
                          </span>
                        )}
                        {failedUploads > 0 && (
                          <span className="text-red-600 font-medium">
                            {failedUploads} failed
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default FileUpload;