
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Mail, Phone, Building, FileText, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { getDocumentsByClientId } from '@/lib/data';
import { apiService } from '@/lib/apiService';
import { Client, Document } from '@/types';
import DocumentCard from './DocumentCard';
import { toast } from 'sonner';
import { SimpleAlert } from './ui/simple-alert';

const ClientDetail: React.FC = () => {
  const { clientId } = useParams<{ clientId: string }>();
  const navigate = useNavigate();
  const [client, setClient] = useState<Client | null>(null);
  const [clientDocuments, setClientDocuments] = useState<Document[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  useEffect(() => {
    const fetchClientData = async () => {
      if (!clientId) return;
      
      setIsLoading(true);
      setError(null);
      try {
        const fetchedClient = await apiService.getClient(clientId);
        if (fetchedClient) {
          setClient(fetchedClient);
          setClientDocuments(getDocumentsByClientId(clientId));
        } else {
          setError('Client not found');
          toast.error('Client not found');
        }
      } catch (error) {
        console.error('Error fetching client:', error);
        const errorMessage = error instanceof Error ? error.message : 'Failed to load client details';
        setError(errorMessage);
        toast.error(errorMessage);
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchClientData();
  }, [clientId]);

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center h-[80vh]">
        <Loader2 className="h-8 w-8 text-legal-600 animate-spin mb-4" />
        <p className="text-legal-600">Loading client details...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-[80vh]">
        <SimpleAlert title="Error" description={error} />
        <Button 
          onClick={() => navigate('/clients')}
          className="mt-4"
        >
          Return to Clients
        </Button>
      </div>
    );
  }

  if (!client) {
    return (
      <div className="flex flex-col items-center justify-center h-[80vh]">
        <h2 className="text-xl font-semibold mb-4">Client not found</h2>
        <Button onClick={() => navigate('/clients')}>
          Return to Clients
        </Button>
      </div>
    );
  }

  return (
    <div className="px-6 py-8 max-w-6xl mx-auto">
      <Button 
        variant="ghost" 
        className="mb-6 pl-0 flex items-center text-legal-600"
        onClick={() => navigate('/clients')}
      >
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to Clients
      </Button>
      
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h1 className="text-2xl font-semibold text-legal-900 mb-6">{client.name}</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-sm font-medium text-legal-500 mb-4">Contact Information</h3>
            <div className="space-y-4">
              <div className="flex items-start">
                <Mail className="h-5 w-5 text-legal-400 mr-3 mt-0.5" />
                <div>
                  <div className="text-sm font-medium text-legal-700">Email</div>
                  <div className="text-legal-600">{client.email}</div>
                </div>
              </div>
              
              <div className="flex items-start">
                <Phone className="h-5 w-5 text-legal-400 mr-3 mt-0.5" />
                <div>
                  <div className="text-sm font-medium text-legal-700">Phone</div>
                  <div className="text-legal-600">{client.phone}</div>
                </div>
              </div>
              
              <div className="flex items-start">
                <Building className="h-5 w-5 text-legal-400 mr-3 mt-0.5" />
                <div>
                  <div className="text-sm font-medium text-legal-700">Address</div>
                  <div className="text-legal-600 whitespace-pre-line">{client.address}</div>
                </div>
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="text-sm font-medium text-legal-500 mb-4">Additional Information</h3>
            <div className="space-y-4">
              <div className="flex items-start">
                <FileText className="h-5 w-5 text-legal-400 mr-3 mt-0.5" />
                <div>
                  <div className="text-sm font-medium text-legal-700">Documents</div>
                  <div className="text-legal-600">{clientDocuments.length} document(s)</div>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="h-5 w-5 flex items-center justify-center text-legal-400 mr-3 mt-0.5">
                  <span className="text-xs">ID</span>
                </div>
                <div>
                  <div className="text-sm font-medium text-legal-700">Client ID</div>
                  <div className="text-legal-600">{client.id}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {clientDocuments.length > 0 && (
        <>
          <h2 className="text-xl font-semibold text-legal-800 mb-4">Client Documents</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {clientDocuments.map((doc) => (
              <DocumentCard key={doc.id} document={doc} />
            ))}
          </div>
        </>
      )}
      
      {clientDocuments.length === 0 && (
        <div className="bg-white rounded-lg shadow-md p-6 text-center">
          <p className="text-legal-600 mb-4">No documents found for this client.</p>
          <Button onClick={() => navigate('/documents')}>
            Go to Documents
          </Button>
        </div>
      )}
    </div>
  );
};

export default ClientDetail;
