import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { X, Plus, Upload, File, FileText, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Document, Project } from '@/types';
import { apiService } from '@/lib/apiService';
import { toast } from 'sonner';
import { parseFile, validateFile } from '@/lib/fileParser';
import ProjectForm from './ProjectForm';

interface DocumentFormProps {
  onSubmit: (document: Partial<Document>) => void;
  onCancel: () => void;
  initialValues?: Partial<Document>;
  isSubmitting?: boolean;
}

const DocumentForm: React.FC<DocumentFormProps> = ({
  onSubmit,
  onCancel,
  initialValues = {},
  isSubmitting = false
}) => {
  const [formValues, setFormValues] = useState<Partial<Document>>({
    title: '',
    content: '',
    type: '',
    projectId: '',
    ...initialValues
  });
  const [isLoadingProjects, setIsLoadingProjects] = useState(false);
  const [projects, setProjects] = useState<Array<{id: string, name: string}>>([]);
  const [isProjectFormOpen, setIsProjectFormOpen] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [isProcessingFile, setIsProcessingFile] = useState(false);
  const [inputMethod, setInputMethod] = useState<'manual' | 'upload'>('manual');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const isEditing = !!initialValues.id;

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    setIsLoadingProjects(true);
    try {
      const response = await apiService.getProjects();
      setProjects(response.map(project => ({
        id: project.id,
        name: project.name
      })));
    } catch (error) {
      console.error('Error fetching projects:', error);
      toast.error('Failed to load projects');
    } finally {
      setIsLoadingProjects(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formValues.title || !formValues.projectId) {
      toast.error('Please fill out all required fields');
      return;
    }

    if (!formValues.content) {
      toast.error('Please enter document content or upload a file');
      return;
    }
    
    try {
      const documentData = {
        ...formValues,
        type: formValues.type || 'Document'
      };
      
      onSubmit(documentData);
    } catch (error) {
      console.error('Error submitting document:', error);
      toast.error('An unexpected error occurred');
    }
  };

  const handleCreateProject = async (projectData: Partial<Project>) => {
    try {
      const newProject = await apiService.addProject(projectData);
      if (newProject) {
          await fetchProjects();
        setFormValues(prev => ({ ...prev, projectId: newProject.id }));
        setIsProjectFormOpen(false);
        toast.success('Project created successfully');
      }
    } catch (error) {
      console.error('Error creating project:', error);
      toast.error('Failed to create project');
    }
  };

  const handleFileSelect = async (file: File) => {
    const validation = validateFile(file);
    if (!validation.isValid) {
      toast.error(validation.error || 'Invalid file');
      console.log('File validation failed:', { name: file.name, type: file.type, size: file.size });
      return;
    }

    setUploadedFile(file);
    setIsProcessingFile(true);

    try {
      if (!formValues.title) {
        const fileName = file.name.replace(/\.[^/.]+$/, "");
        setFormValues(prev => ({ ...prev, title: fileName }));
      }

      const result = await parseFile(file);
      
      if (result.error) {
        toast.error(result.error);
        setUploadedFile(null);
        return;
      }

      if (!result.content.trim()) {
        toast.error('No text content could be extracted from the file');
        setUploadedFile(null);
        return;
      }

      setFormValues(prev => ({ ...prev, content: result.content }));
      
      const fileType = file.name.toLowerCase().split('.').pop()?.toUpperCase() || 'File';
      toast.success(`${fileType} file processed successfully! Extracted ${result.content.length} characters.`);
      
    } catch (error) {
      console.error('Error processing file:', error);
      toast.error('Error processing file. Please try again.');
      setUploadedFile(null);
    } finally {
      setIsProcessingFile(false);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const clearFile = () => {
    setUploadedFile(null);
    setFormValues(prev => ({ ...prev, content: '' }));
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="bg-white rounded-lg shadow-lg overflow-hidden max-w-2xl w-full"
    >
      <div className="px-6 py-4 border-b border-legal-100 flex justify-between items-center">
        <h2 className="text-lg font-medium text-legal-800">
          {initialValues.id ? 'Edit Document' : 'Add New Document'}
        </h2>
        <Button variant="ghost" size="icon" onClick={onCancel} disabled={isSubmitting}>
          <X className="h-4 w-4" />
        </Button>
      </div>
      
      <form onSubmit={handleSubmit} className="p-6 space-y-4">
        <div className="space-y-2">
          <Label htmlFor="title">Document Title</Label>
          <Input
            id="title"
            name="title"
            value={formValues.title}
            onChange={handleChange}
            placeholder="Enter document title"
            required
          />
        </div>
        
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="projectId">Project</Label>
            <Dialog open={isProjectFormOpen} onOpenChange={setIsProjectFormOpen}>
              <DialogTrigger asChild>
                <Button variant="outline" size="sm" type="button">
                  <Plus className="h-4 w-4 mr-2" />
                  New Project
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <ProjectForm
                  onSubmit={handleCreateProject}
                  onCancel={() => setIsProjectFormOpen(false)}
                />
              </DialogContent>
            </Dialog>
          </div>
          <Select
            value={formValues.projectId}
            onValueChange={(value) => handleSelectChange('projectId', value)}
            disabled={isLoadingProjects || isEditing}
          >
            <SelectTrigger>
              <SelectValue placeholder={isLoadingProjects ? "Loading projects..." : "Select project"} />
            </SelectTrigger>
            <SelectContent>
              {projects.map((project) => (
                <SelectItem key={project.id} value={project.id}>
                  {project.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        
        <div className="space-y-2">
          <Label>Document Content</Label>
          <Tabs value={inputMethod} onValueChange={(value) => setInputMethod(value as 'manual' | 'upload')} className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="manual" className="flex items-center gap-2">
                <FileText className="h-4 w-4" />
                Manual Entry
              </TabsTrigger>
              <TabsTrigger value="upload" className="flex items-center gap-2">
                <Upload className="h-4 w-4" />
                File Upload
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="manual" className="space-y-2">
              <Textarea
                id="content"
                name="content"
                value={formValues.content}
                onChange={handleChange}
                placeholder="Enter document content manually"
                rows={8}
                required={inputMethod === 'manual'}
              />
            </TabsContent>
            
            <TabsContent value="upload" className="space-y-2">
              {!uploadedFile ? (
                <>
                  <div
                    className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-legal-400 transition-colors cursor-pointer"
                    onDrop={handleDrop}
                    onDragOver={handleDragOver}
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <Upload className="h-8 w-8 mx-auto mb-2 text-gray-400" />
                    <p className="text-sm text-gray-600 mb-1">
                      Drop your file here or click to browse
                    </p>
                    <p className="text-xs text-gray-500">
                      Supports PDF, DOCX, DOC, and TXT files (max 10MB)
                    </p>
                  </div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".pdf,.docx,.doc,.txt,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/msword,text/plain"
                    onChange={handleFileInputChange}
                    className="hidden"
                  />
                </>
              ) : (
                <div className="border rounded-lg p-4 bg-gray-50">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <File className="h-4 w-4 text-legal-600" />
                      <span className="font-medium text-sm">{uploadedFile.name}</span>
                      <span className="text-xs text-gray-500">
                        ({(uploadedFile.size / 1024 / 1024).toFixed(2)} MB)
                      </span>
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={clearFile}
                      className="text-red-600 hover:text-red-700"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                  {isProcessingFile && (
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <div className="w-4 h-4 border-2 border-legal-600 border-t-transparent rounded-full animate-spin"></div>
                      Processing file...
                    </div>
                  )}
                  <Textarea
                    value={formValues.content}
                    onChange={handleChange}
                    name="content"
                    placeholder="File content will appear here"
                    rows={6}
                    className="mt-2 text-sm"
                  />
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
        
        <div className="flex justify-end space-x-2 pt-2">
          <Button type="button" variant="outline" onClick={onCancel} disabled={isSubmitting}>
            Cancel
          </Button>
          <Button 
            type="submit" 
            className="bg-legal-600 hover:bg-legal-700 text-white"
            disabled={isSubmitting || isProcessingFile}
          >
            {isSubmitting ? 'Submitting...' : initialValues.id ? 'Update Document' : 'Add Document'}
          </Button>
        </div>
      </form>
    </motion.div>
  );
};

export default DocumentForm;
