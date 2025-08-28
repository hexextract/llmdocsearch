import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '@/components/Navbar';
import DocumentCard from '@/components/DocumentCard';
import DocumentForm from '@/components/DocumentForm';
import FileUpload from '@/components/FileUpload';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';
import { Document, Project } from '@/types';
import { apiService } from '@/lib/apiService';
import { Search, Plus, FileText, Trash2, Loader2, Upload, FolderOpen, Grid, List } from 'lucide-react';
import { toast } from 'sonner';

const Documents: React.FC = () => {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingDocument, setEditingDocument] = useState<Partial<Document> | null>(null);
  const [documentToDelete, setDocumentToDelete] = useState<Document | null>(null);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const [documentsData, projectsData] = await Promise.all([
        apiService.getDocuments(),
        apiService.getProjects()
      ]);
      setDocuments(documentsData);
      setProjects(projectsData);
    } catch (error) {
      console.error('Error fetching data:', error);
      if (error instanceof Error) {
        toast.error(error.message);
      } else {
        toast.error('Failed to load data');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  const handleAddDocument = () => {
    setEditingDocument(null);
    setIsFormOpen(true);
  };

  const handleEditDocument = (document: Document) => {
    setEditingDocument(document);
    setIsFormOpen(true);
  };

  const handleFormSubmit = async (document: Partial<Document>) => {
    setIsSubmitting(true);
    try {
      if (document.id) {
        const updatedDocument = await apiService.updateDocument(document);
        if (updatedDocument) {
          setDocuments(prevDocuments =>
            prevDocuments.map(d => d.id === updatedDocument.id ? updatedDocument : d)
          );
          toast.success('Document updated successfully');
          fetchData();
        }
      } else {
        const newDocument = await apiService.addDocument(document);
        if (newDocument) {
          setDocuments(prevDocuments => [newDocument, ...prevDocuments]);
          toast.success('Document added successfully');
          fetchData();
        }
      }
      setIsFormOpen(false);
    } catch (error) {
      console.error('Form submission error:', error);
      if (error instanceof Error) {
        toast.error(error.message);
      } else {
        toast.error('An unexpected error occurred');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const confirmDeleteDocument = (document: Document, e: React.MouseEvent) => {
    e.stopPropagation();
    setDocumentToDelete(document);
    setIsDeleteDialogOpen(true);
  };

  const handleDeleteDocument = async () => {
    if (!documentToDelete) return;

    setIsDeleting(true);
    try {
      const result = await apiService.deleteDocument(
        documentToDelete.projectId || '',
        documentToDelete.id
      );

      if (result.success) {
        setDocuments(prevDocuments =>
          prevDocuments.filter(doc => doc.id !== documentToDelete.id)
        );
        toast.success(result.message);
        fetchData();
      } else {
        toast.error(result.message);
      }
    } catch (error) {
      console.error('Error deleting document:', error);
      if (error instanceof Error) {
        toast.error(error.message);
      } else {
        toast.error('An error occurred while deleting the document');
      }
    } finally {
      setIsDeleting(false);
      setIsDeleteDialogOpen(false);
      setDocumentToDelete(null);
    }
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingDocument(null);
  };

  const handleUploadComplete = () => {
    fetchData();
    toast.success('Files uploaded successfully!');
  };

  const filteredDocuments = documents.filter(document => {
    const matchesSearch = 
      document.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      document.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (document.projectName && document.projectName.toLowerCase().includes(searchTerm.toLowerCase()));
    
    return matchesSearch;
  });

  const groupedDocuments = filteredDocuments.reduce((acc, doc) => {
    const projectName = doc.projectName || 'No Project';
    if (!acc[projectName]) {
      acc[projectName] = [];
    }
    acc[projectName].push(doc);
    return acc;
  }, {} as Record<string, Document[]>);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Document Management</h1>
            <p className="text-gray-600">Upload, organize, and manage your documents for AI search</p>
          </div>
          
          <div className="flex items-center space-x-4 mt-4 md:mt-0">
            <div className="flex border rounded-lg p-1 bg-white">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded ${viewMode === 'grid' ? 'bg-blue-100 text-blue-600' : 'text-gray-500'}`}
              >
                <Grid className="h-4 w-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded ${viewMode === 'list' ? 'bg-blue-100 text-blue-600' : 'text-gray-500'}`}
              >
                <List className="h-4 w-4" />
              </button>
            </div>
            
            <Button 
              className="bg-blue-600 hover:bg-blue-700 text-white"
              onClick={handleAddDocument}
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Document
            </Button>
          </div>
        </div>

        <div className="space-y-6">
            <Card>
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                  <div className="relative flex-grow max-w-md">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                    <Input
                      placeholder="Search documents..."
                      className="pl-10"
                      value={searchTerm}
                      onChange={handleSearch}
                    />
                  </div>
                  
                  <div className="flex items-center space-x-6 text-sm">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-600">{documents.length}</div>
                      <div className="text-gray-500">Total Documents</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600">{Object.keys(groupedDocuments).length}</div>
                      <div className="text-gray-500">Projects</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {isLoading ? (
              <div className="flex flex-col items-center justify-center py-12">
                <Loader2 className="h-8 w-8 text-blue-600 animate-spin mb-4" />
                <p className="text-gray-600">Loading documents...</p>
              </div>
            ) : filteredDocuments.length > 0 ? (
              <div className="space-y-8">
                {Object.entries(groupedDocuments).map(([projectName, projectDocuments]) => (
                  <div key={projectName}>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                      <FolderOpen className="h-5 w-5 mr-2 text-blue-600" />
                      {projectName} ({projectDocuments.length})
                    </h3>
                    
                    {viewMode === 'grid' ? (
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        <AnimatePresence>
                          {projectDocuments.map((document) => (
                            <motion.div
                              key={document.id}
                              layout
                              initial={{ opacity: 0, scale: 0.9 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0, scale: 0.9 }}
                              transition={{ duration: 0.3 }}
                            >
                              <DocumentCard
                                document={document}
                                onClick={() => handleEditDocument(document)}
                                onDelete={(e) => confirmDeleteDocument(document, e)}
                              />
                            </motion.div>
                          ))}
                        </AnimatePresence>
                      </div>
                    ) : (
                      <Card>
                        <CardContent className="p-0">
                          <div className="divide-y">
                            {projectDocuments.map((document) => (
                              <div
                                key={document.id}
                                className="p-4 hover:bg-gray-50 cursor-pointer flex items-center justify-between"
                                onClick={() => handleEditDocument(document)}
                              >
                                <div className="flex items-center space-x-3">
                                  <FileText className="h-5 w-5 text-blue-600" />
                                  <div>
                                    <h4 className="font-medium">{document.title}</h4>
                                    <p className="text-sm text-gray-500">{document.type}</p>
                                  </div>
                                </div>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={(e) => confirmDeleteDocument(document, e)}
                                  className="text-red-500 hover:text-red-700"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <Card>
                <CardContent className="text-center py-12">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                    <FileText className="h-8 w-8 text-blue-600" />
                  </div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    {searchTerm ? 'No documents found' : 'No documents yet'}
                  </h3>
                  <p className="text-gray-600 mb-6">
                    {searchTerm 
                      ? "Try changing your search criteria" 
                      : "Upload your first documents to get started with AI search"}
                  </p>
                  <div className="flex justify-center space-x-3">
                    <Button 
                      onClick={handleAddDocument}
                      variant="outline"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Add Manually
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
        </div>
      </main>
      
      <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
        <DialogContent className="sm:max-w-[600px] p-0 border-none shadow-none bg-transparent">
          <DocumentForm
            onSubmit={handleFormSubmit}
            onCancel={handleCloseForm}
            initialValues={editingDocument || {}}
            isSubmitting={isSubmitting}
          />
        </DialogContent>
      </Dialog>

      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirm Deletion</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete "{documentToDelete?.title}"? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isDeleting}>Cancel</AlertDialogCancel>
            <AlertDialogAction 
              onClick={handleDeleteDocument}
              disabled={isDeleting}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {isDeleting ? 'Deleting...' : 'Delete Document'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default Documents;