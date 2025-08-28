import { Client, Document, ChatConversation, ChatMessage, DocumentTypeOption } from '@/types';

export const documentTypes: DocumentTypeOption[] = [
  { id: '1', label: 'Case', value: 'Case' },
  { id: '2', label: 'Hearing', value: 'Hearing' },
  { id: '3', label: 'Order', value: 'Order' }
];

export const mockClients: Client[] = [
  {
    id: 'client-1',
    name: 'Alex Johnson',
    email: 'alex.johnson@example.com',
    phone: '(555) 123-4567',
    address: '123 Legal Ave, New York, NY 10001',
    documentIds: ['doc-1', 'doc-3'],
    createdAt: '2023-11-10T10:30:00Z',
    updatedAt: '2023-11-15T14:45:00Z'
  },
  {
    id: 'client-2',
    name: 'Morgan Smith',
    email: 'morgan.smith@example.com',
    phone: '(555) 987-6543',
    address: '456 Justice Blvd, Los Angeles, CA 90001',
    documentIds: ['doc-2'],
    createdAt: '2023-10-05T09:15:00Z',
    updatedAt: '2023-11-12T11:20:00Z'
  },
  {
    id: 'client-3',
    name: 'Jamie Williams',
    email: 'jamie.williams@example.com',
    phone: '(555) 456-7890',
    address: '789 Court St, Chicago, IL 60601',
    documentIds: ['doc-4', 'doc-5'],
    createdAt: '2023-09-20T15:45:00Z',
    updatedAt: '2023-11-18T16:30:00Z'
  }
];

export const mockDocuments: Document[] = [
  {
    id: 'doc-1',
    title: 'Johnson v. City - Case Summary',
    content: 'This case involves a dispute over property zoning regulations. The client (Johnson) argues that the city\'s recent zoning change unfairly impacts their business operation. Key arguments include precedent from Smith v. Metro (2019) and the lack of proper notice provided to affected business owners.',
    type: 'Case',
    clientId: 'client-1',
    createdAt: '2023-11-10T10:30:00Z',
    updatedAt: '2023-11-15T14:45:00Z'
  },
  {
    id: 'doc-2',
    title: 'Smith Divorce Proceedings',
    content: 'Initial hearing for the Smith divorce case. Both parties were present with counsel. Judge ordered temporary alimony of $2,000 monthly and scheduled a follow-up hearing for asset division discussion. Child custody arrangements to remain as currently established until the final judgment.',
    type: 'Hearing',
    clientId: 'client-2',
    createdAt: '2023-10-28T13:15:00Z',
    updatedAt: '2023-11-02T09:30:00Z'
  },
  {
    id: 'doc-3',
    title: 'Johnson Property Injunction',
    content: 'Temporary injunction granted to prevent the city from enforcing new zoning regulations against Johnson\'s business until the full case can be heard. Court finds potential irreparable harm if business operations are interrupted. Bond set at $5,000.',
    type: 'Order',
    clientId: 'client-1',
    createdAt: '2023-11-05T16:45:00Z',
    updatedAt: '2023-11-05T16:45:00Z'
  },
  {
    id: 'doc-4',
    title: 'Williams LLC Operating Agreement',
    content: 'Official operating agreement for Williams Consulting LLC. Document outlines membership interests, capital contributions, profit/loss allocations, and management structure. All members have signed and the document has been notarized on September 15, 2023.',
    type: 'Contract',
    clientId: 'client-3',
    createdAt: '2023-09-15T11:20:00Z',
    updatedAt: '2023-09-15T11:20:00Z'
  },
  {
    id: 'doc-5',
    title: 'Williams v. Thompson Brief',
    content: 'Legal brief prepared for the intellectual property dispute between Williams Consulting LLC and Thompson Enterprises. Key arguments focus on the clear similarity between the logos, evidence of consumer confusion, and economic damages resulting from the alleged infringement.',
    type: 'Brief',
    clientId: 'client-3',
    createdAt: '2023-10-10T14:30:00Z',
    updatedAt: '2023-11-01T10:15:00Z'
  }
];

export const mockChatConversations: ChatConversation[] = [
  {
    id: 'chat-1',
    title: 'Johnson Case Research',
    messages: [
      {
        id: 'msg-1',
        content: 'What precedents support our zoning argument?',
        isUser: true,
        timestamp: '2023-11-15T10:30:00Z'
      },
      {
        id: 'msg-2',
        content: 'Based on your documents, Smith v. Metro (2019) provides strong support for your argument against improper zoning changes. The case established that businesses must receive adequate notice and opportunity to respond before zoning changes that substantially affect their operations.',
        isUser: false,
        timestamp: '2023-11-15T10:30:30Z',
        sourceDocuments: ['doc-1']
      },
      {
        id: 'msg-3',
        content: 'Are there any other relevant cases I should consider?',
        isUser: true,
        timestamp: '2023-11-15T10:31:00Z'
      },
      {
        id: 'msg-4',
        content: 'You might also want to consider Jefferson Properties v. Downtown Development (2021), which further strengthened the notice requirements and added that economic impact studies must be conducted for zoning changes affecting established businesses. This case isn\'t in your current documents, but would be relevant to your argument.',
        isUser: false,
        timestamp: '2023-11-15T10:31:30Z'
      }
    ],
    createdAt: '2023-11-15T10:30:00Z'
  }
];

export function getDocumentsByClientId(clientId: string): Document[] {
  return mockDocuments.filter(doc => doc.clientId === clientId);
}

export function getClientById(clientId: string): Client | undefined {
  return mockClients.find(client => client.id === clientId);
}

export function getDocumentById(documentId: string): Document | undefined {
  return mockDocuments.find(doc => doc.id === documentId);
}
