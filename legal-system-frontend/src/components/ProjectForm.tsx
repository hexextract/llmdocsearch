
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { X, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Project } from '@/types';
import { apiService } from '@/lib/apiService';
import { toast } from 'sonner';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';

interface ProjectFormProps {
  onSubmit: (project: Partial<Project>) => Promise<void>;
  onCancel: () => void;
  initialValues?: Partial<Project>;
}

const ProjectForm: React.FC<ProjectFormProps> = ({
  onSubmit,
  onCancel,
  initialValues = {}
}) => {
  const [formValues, setFormValues] = useState<Partial<Project>>({
    name: '',
    address: '',
    ...initialValues
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isEditing = !!initialValues.id;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
  };


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const projectData = {
        ...formValues,
        email: formValues.email || "",
        phone: formValues.phone || "",
        document_types: []
      };
      await onSubmit(projectData);
    } catch (error) {
      console.error('Error submitting project:', error);
      setIsSubmitting(false);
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
          {initialValues.id ? 'Edit Project' : 'Add New Project'}
        </h2>
        <Button variant="ghost" size="icon" onClick={onCancel}>
          <X className="h-4 w-4" />
        </Button>
      </div>
      
      <form onSubmit={handleSubmit} className="p-6 space-y-4">
        <div className="space-y-2">
          <Label htmlFor="name">Project Name</Label>
          <Input
            id="name"
            name="name"
            value={formValues.name}
            onChange={handleChange}
            placeholder="Enter project name"
            required
          />
        </div>
        
        
        <div className="space-y-2">
          <Label htmlFor="address">Description</Label>
          <Textarea
            id="address"
            name="address"
            value={formValues.address}
            onChange={handleChange}
            placeholder="Enter project description"
            rows={3}
          />
        </div>
        
        
        <div className="flex justify-end space-x-2 pt-2">
          <Button type="button" variant="outline" onClick={onCancel} disabled={isSubmitting}>
            Cancel
          </Button>
          <Button 
            type="submit" 
            className="bg-legal-600 hover:bg-legal-700 text-white"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Submitting...' : initialValues.id ? 'Update Project' : 'Add Project'}
          </Button>
        </div>
      </form>
    </motion.div>
  );
};

export default ProjectForm;
