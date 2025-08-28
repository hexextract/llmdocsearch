import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '@/components/Navbar';
import ProjectCard from '@/components/ProjectCard';
import ProjectForm from '@/components/ProjectForm';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { 
  AlertDialog, 
  AlertDialogAction, 
  AlertDialogCancel, 
  AlertDialogContent, 
  AlertDialogDescription, 
  AlertDialogFooter, 
  AlertDialogHeader, 
  AlertDialogTitle 
} from '@/components/ui/alert-dialog';
import { Project } from '@/types';
import { apiService } from '@/lib/apiService';
import { Search, Plus, User, Trash2, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

const Projects: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Partial<Project> | null>(null);
  const [projectToDelete, setProjectToDelete] = useState<Project | null>(null);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    setIsLoading(true);
    try {
      const fetchedProjects = await apiService.getProjects();
      setProjects(fetchedProjects);
    } catch (error) {
      console.error('Error fetching projects:', error);
      if (error instanceof Error) {
        toast.error(error.message);
      } else {
        toast.error('Failed to load projects');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  const handleAddProject = () => {
    setEditingProject(null);
    setIsFormOpen(true);
  };

  const handleEditProject = (project: Project) => {
    setEditingProject(project);
    setIsFormOpen(true);
  };

  const handleFormSubmit = async (project: Partial<Project>) => {
    try {
      if (project.id) {
        const updatedProject = await apiService.updateProject(project);
        if (updatedProject) {
          setProjects(prevProjects => 
            prevProjects.map(p => p.id === updatedProject.id ? updatedProject : p)
          );
          toast.success(`Project ${updatedProject.name || 'project'} updated successfully`);
          
          fetchProjects();
        }
      } else {
        const newProject = await apiService.addProject(project);
        if (newProject) {
          setProjects(prevProjects => [newProject, ...prevProjects]);
          toast.success(`Project ${newProject.name || 'project'} added successfully`);
          
          fetchProjects();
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
      throw error; // Rethrow to let the form handle it
    }
  };

  const confirmDeleteProject = (project: Project, e: React.MouseEvent) => {
    e.stopPropagation();
    setProjectToDelete(project);
    setIsDeleteDialogOpen(true);
  };

  const handleDeleteProject = async () => {
    if (!projectToDelete) return;
    
    setIsDeleting(true);
    try {
      const result = await apiService.deleteProject(projectToDelete.id);
      
      if (result.success) {
        setProjects(prevProjects => prevProjects.filter(project => project.id !== projectToDelete.id));
        toast.success(result.message);
        
        fetchProjects();
      } else {
        toast.error(result.message);
      }
    } catch (error) {
      console.error('Error deleting project:', error);
      if (error instanceof Error) {
        toast.error(error.message);
      } else {
        toast.error('An error occurred while deleting the project');
      }
    } finally {
      setIsDeleting(false);
      setIsDeleteDialogOpen(false);
      setProjectToDelete(null);
    }
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingProject(null);
  };

  const filteredProjects = projects.filter(project => {
    const projectName = project.name || '';
    const projectEmail = project.email || '';
    const projectPhone = project.phone || '';
    
    const matchesSearch = 
      projectName.toLowerCase().includes(searchTerm.toLowerCase()) || 
      projectEmail.toLowerCase().includes(searchTerm.toLowerCase()) ||
      projectPhone.includes(searchTerm);
    
    return matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-legal-900">Projects</h1>
            <p className="text-legal-600">Manage your project information</p>
          </div>
          
          <div className="mt-4 md:mt-0">
            <Button 
              className="bg-legal-600 hover:bg-legal-700 text-white flex items-center"
              onClick={handleAddProject}
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Project
            </Button>
          </div>
        </div>
        
        <div className="mb-8 max-w-md">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-legal-400" size={18} />
            <Input
              placeholder="Search projects..."
              className="pl-10 border-legal-200"
              value={searchTerm}
              onChange={handleSearch}
            />
          </div>
        </div>
        
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-12">
            <Loader2 className="h-8 w-8 text-legal-600 animate-spin mb-4" />
            <p className="text-legal-600">Loading projects...</p>
          </div>
        ) : filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence>
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                >
                  <ProjectCard 
                    project={project} 
                    onClick={() => handleEditProject(project)}
                    onDelete={(e) => confirmDeleteProject(project, e)}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-legal-100 rounded-full mb-4">
              <User className="h-8 w-8 text-legal-500" />
            </div>
            <h3 className="text-lg font-medium text-legal-900 mb-2">No projects found</h3>
            <p className="text-legal-600 mb-6">
              {searchTerm 
                ? "Try changing your search criteria"
                : "Add your first project to get started"}
            </p>
            <Button 
              onClick={handleAddProject}
              className="bg-legal-600 hover:bg-legal-700 text-white"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Project
            </Button>
          </div>
        )}
      </main>
      
      <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
        <DialogContent className="sm:max-w-[600px] p-0 border-none shadow-none bg-transparent">
          <ProjectForm
            onSubmit={handleFormSubmit}
            onCancel={handleCloseForm}
            initialValues={editingProject || {}}
          />
        </DialogContent>
      </Dialog>

      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirm Deletion</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete {projectToDelete?.name || 'this project'}? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isDeleting}>Cancel</AlertDialogCancel>
            <AlertDialogAction 
              onClick={handleDeleteProject}
              disabled={isDeleting}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {isDeleting ? 'Deleting...' : 'Delete Project'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default Projects;