
export type DocumentType = 'Case' | 'Hearing' | 'Order' | string;

export interface Document {
  id: string;
  title: string;
  content: string;
  type: DocumentType;
  projectId: string;
  projectName?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Project {
  id: string;
  name: string;
  email: string;
  phone: string;
  address?: string;
  documentIds: string[];
  documentTypes?: Array<{id: number, name: string}>;
  document_types?: string[];
  documentsLength?: number;
  createdAt: string;
  updatedAt: string;
}

export interface ChatMessage {
  id: string;
  content: string;
  isUser: boolean;
  timestamp: string;
  sourceDocuments?: string[];
}

export interface ChatConversation {
  id: string;
  title: string;
  messages: ChatMessage[];
  createdAt: string;
  projectId?: string;
}

export interface DocumentTypeOption {
  id: string;
  label: string;
  value: DocumentType;
}
