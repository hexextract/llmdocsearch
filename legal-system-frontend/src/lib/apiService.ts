import { Project, Document, ChatMessage } from "@/types";
import { v4 as uuidv4 } from "uuid";
import { API_URL } from "./baseUrl";

const LOCAL_API_URL = API_URL || "https://backend-production-4ade.up.railway.app/";

const ensureTrailingSlash = (url: string): string => {
  return url.endsWith('/') ? url : `${url}/`;
};

const getErrorMessageFromResponse = async (
  response: Response
): Promise<string> => {
  try {
    const data = await response.json();
    return data.detail || data.message || "An unexpected error occurred";
  } catch (e) {
    try {
      const text = await response.text();
      if (text) {
        return `Server error (${response.status}): ${text.substring(0, 100)}...`;
      }
    } catch (textError) {
    }
    return `Server error (${response.status}): ${response.statusText || 'An unexpected error occurred'}`;
  }
};

const handleNetworkError = (error: Error): Error => {
  if (error.name === 'TypeError' && error.message.includes('fetch')) {
    return new Error('Unable to connect to the server. Please check if the backend is running on http://localhost:8000');
  }
  if (error.name === 'AbortError') {
    return new Error('Request was cancelled');
  }
  if (error.message.includes('Failed to fetch')) {
    return new Error('Network error: Unable to reach the server. Please check your internet connection and ensure the backend server is running.');
  }
  return error;
};

const getSuccessMessageFromResponse = async (
  response: Response
): Promise<string> => {
  try {
    const data = await response.json();
    return data.message || "Operation completed successfully";
  } catch (e) {
    return "Operation completed successfully";
  }
};

const formatProjectFromApi = (apiProject: any): Project => {
  if (!apiProject) {
    throw new Error("Invalid project data received from API");
  }

  return {
    id: `project-${apiProject.id}`,
    name: apiProject.fullname || "",
    email: apiProject.email || "",
    phone: apiProject.phone_number || "",
    address: apiProject.address || "",
    documentIds: [],
    documentTypes: apiProject.document_types || [],
    document_types: apiProject.document_types
      ? apiProject.document_types.map((dt: any) => dt.name)
      : [],
    documentsLength: apiProject.documents_length || 0,
    createdAt: apiProject.created_at || new Date().toISOString(),
    updatedAt: apiProject.updated_at || new Date().toISOString(),
  };
};

const formatProjectForApi = (project: Partial<Project>): any => {
  const numericId = project.id ? parseInt(project.id.split("-")[1]) : undefined;

  return {
    ...(numericId && { id: numericId }),
    fullname: project.name,
    email: project.email,
    phone_number: project.phone,
    address: project.address,
    document_types: project.document_types || [],
  };
};

export const apiService = {
  async getDashboardStats(): Promise<{
    total_projects: number;
    total_documents: number;
  }> {
    try {
      const response = await fetch(`${LOCAL_API_URL}dashboard/`);
      if (!response.ok) {
        throw new Error(await getErrorMessageFromResponse(response));
      }
      const data = await response.json();
      return data;
    } catch (error) {
      console.error("Error fetching dashboard stats:", error);
      const networkError = handleNetworkError(error as Error);
      // Show user-friendly error message
      console.warn("Dashboard stats unavailable:", networkError.message);
      return { total_projects: 0, total_documents: 0 };
    }
  },

  // Fetch projects from API
  async getProjects(): Promise<Project[]> {
    try {
      const response = await fetch(`${LOCAL_API_URL}users/`);

      if (!response.ok) {
        throw new Error(await getErrorMessageFromResponse(response));
      }

      const data = await response.json();

      // Transform the response to match our Project type
      return data.map((project: any) => ({
        id: `project-${project.id}`,
        name: project.fullname || "",
        email: project.email || "",
        phone: project.phone_number || "",
        address: project.address || "",
        documentIds: [],
        documentTypes: [],
        document_types: [],
        documentsLength: project.documents_length || 0,
        createdAt: project.created_at || new Date().toISOString(),
        updatedAt: project.created_at || new Date().toISOString(),
      }));
    } catch (error) {
      console.error("Error fetching projects:", error);
      const networkError = handleNetworkError(error as Error);
      throw networkError;
    }
  },

  // Get individual project by ID
  async getProject(id: string): Promise<Project | null> {
    try {
      // Extract numeric ID from string (e.g., "project-123" -> 123)
      const numericId = id.split("-")[1];

      const response = await fetch(`${LOCAL_API_URL}users/${numericId}/`);

      if (!response.ok) {
        throw new Error(await getErrorMessageFromResponse(response));
      }

      const data = await response.json();

      // Transform the response to match our Project type
      return formatProjectFromApi(data);
    } catch (error) {
      console.error("Error fetching project:", error);
      throw error;
    }
  },

  // Add a new project
  async addProject(project: Partial<Project>): Promise<Project | null> {
    try {
      if (!project.name) {
        throw new Error("Project name is required");
      }

      const projectData = formatProjectForApi(project);

      const response = await fetch(`${LOCAL_API_URL}users/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(projectData),
      });

      if (!response.ok) {
        const errorMsg = await getErrorMessageFromResponse(response);
        throw new Error(errorMsg);
      }

      const data = await response.json();

      // Create a project object with the response data
      return formatProjectFromApi(data);
    } catch (error) {
      console.error("Error adding project:", error);
      throw error; // Re-throw error to be caught by caller
    }
  },

  // Update a project
  async updateProject(project: Partial<Project>): Promise<Project | null> {
    try {
      if (!project.id) {
        throw new Error("Project ID is required for update");
      }

      if (!project.name) {
        throw new Error("Project name is required");
      }

      // Extract numeric ID from string (e.g., "project-123" -> 123)
      const numericId = project.id.split("-")[1];

      const projectData = formatProjectForApi(project);

      const response = await fetch(`${LOCAL_API_URL}users/${numericId}/`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(projectData),
      });

      if (!response.ok) {
        const errorMsg = await getErrorMessageFromResponse(response);
        throw new Error(errorMsg);
      }

      const data = await response.json();

      // Update project object with the response data
      return formatProjectFromApi(data);
    } catch (error) {
      console.error("Error updating project:", error);
      throw error; // Re-throw error to be caught by caller
    }
  },

  // Delete a project
  async deleteProject(
    id: string
  ): Promise<{ success: boolean; message: string }> {
    try {
      // Extract numeric ID from string (e.g., "project-123" -> 123)
      const numericId = id.split("-")[1];

      const response = await fetch(`${LOCAL_API_URL}users/${numericId}/`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error(await getErrorMessageFromResponse(response));
      }

      const message = await getSuccessMessageFromResponse(response);
      return { success: true, message };
    } catch (error) {
      if (error instanceof Error) {
        return { success: false, message: error.message };
      }
      return { success: false, message: "Failed to delete project" };
    }
  },

  // Fetch document types for a project
  async getDocumentTypes(
    projectId: string
  ): Promise<Array<{ id: number; name: string }>> {
    try {
      // Extract numeric ID from string (e.g., "project-123" -> 123)
      const numericId = projectId.split("-")[1];

      const response = await fetch(
        `${LOCAL_API_URL}document-types/${numericId}/`
      );

      if (!response.ok) {
        throw new Error(await getErrorMessageFromResponse(response));
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error("Error fetching document types:", error);
      throw error;
    }
  },

  // Fetch documents
  async getDocuments(): Promise<Document[]> {
    try {
      const response = await fetch(`${LOCAL_API_URL}documents/`);

      if (!response.ok) {
        throw new Error(await getErrorMessageFromResponse(response));
      }

      const data = await response.json();

      // Transform the response to match our Document type
      return data.map((doc: any) => ({
        id: `doc-${doc.id}`,
        title: doc.title,
        content: doc.content,
        type: doc.document_type,
        projectId: `project-${doc.user.user_id}`,
        projectName: doc.user.name,
        createdAt: doc.created_at || new Date().toISOString(),
        updatedAt: doc.created_at || new Date().toISOString(),
      }));
    } catch (error) {
      console.error("Error fetching documents:", error);
      throw error;
    }
  },

  // Get individual document
  async getDocument(
    projectId: string,
    documentId: string
  ): Promise<Document | null> {
    try {
      // Extract numeric IDs from strings
      const numericProjectId = projectId.split("-")[1];
      const numericDocId = documentId.split("-")[1];

      const response = await fetch(
        `${LOCAL_API_URL}documents/${numericProjectId}/${numericDocId}/`
      );

      if (!response.ok) {
        throw new Error(await getErrorMessageFromResponse(response));
      }

      const doc = await response.json();

      return {
        id: `doc-${doc.id}`,
        title: doc.title,
        content: doc.content,
        type: doc.document_type,
        projectId: `project-${doc.user.user_id}`,
        projectName: doc.user.name,
        createdAt: doc.created_at || new Date().toISOString(),
        updatedAt: doc.created_at || new Date().toISOString(),
      };
    } catch (error) {
      console.error("Error fetching document:", error);
      throw error;
    }
  },

  // Add a new document
  async addDocument(document: Partial<Document>): Promise<Document | null> {
    try {
      if (!document.projectId) {
        throw new Error("Project ID is required");
      }

      // Extract numeric project ID from string (e.g., "project-123" -> 123)
      const projectId = document.projectId.split("-")[1];

      // First, fetch the project to ensure we have the name available and check document types
      let projectName = "";
      let project = null;
      try {
        project = await apiService.getProject(document.projectId);
        if (project) {
          projectName = project.name;
          
          // Check if project has any document types
          if (!project.document_types || project.document_types.length === 0) {
            console.warn("Project has no document types configured. Adding default types.");
            // Try to add default document types to the project
            try {
              const updatedProject = await apiService.updateProject({
                ...project,
                document_types: ["Document", "PDF", "DOCX", "TXT", "Contract", "Report"]
              });
              if (updatedProject) {
                project = updatedProject;
              }
            } catch (updateError) {
              console.error("Failed to add default document types:", updateError);
              // Continue anyway and hope the backend allows it
            }
          }
        }
      } catch (error) {
        console.error("Error fetching project details:", error);
        // Continue with document creation even if project name fetch fails
      }

      const response = await fetch(`${LOCAL_API_URL}documents/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: document.title,
          content: document.content,
          document_type: document.type,
          user_id: parseInt(projectId),
        }),
      });

      if (!response.ok) {
        const errorMsg = await getErrorMessageFromResponse(response);
        if (errorMsg.toLowerCase().includes("document type") || errorMsg.toLowerCase().includes("invalid")) {
          throw new Error(`Document type "${document.type}" is not allowed for this project. Please edit the project to add allowed document types first.`);
        }
        throw new Error(errorMsg);
      }

      const data = await response.json();

      // Create a document object with the response data and project name
      const newDocument = {
        id: `doc-${data.id}`,
        title: document.title || "",
        content: document.content || "",
        type: document.type || "",
        projectId: document.projectId || "",
        projectName: projectName || "", // Use the fetched project name
        createdAt: data.created_at || new Date().toISOString(),
        updatedAt: data.created_at || new Date().toISOString(),
      };

      return newDocument;
    } catch (error) {
      console.error("Error adding document:", error);
      throw error;
    }
  },

  // Update a document
  async updateDocument(document: Partial<Document>): Promise<Document | null> {
    try {
      if (!document.id || !document.projectId) {
        throw new Error("Document ID and Project ID are required for update");
      }

      // Extract numeric IDs
      const documentIdParts = document.id.split("-");
      if (documentIdParts.length < 2) {
        throw new Error("Invalid document ID format");
      }

      const numericDocId = documentIdParts[1];
      const numericProjectId = document.projectId.split("-")[1];

      if (!numericDocId) {
        throw new Error("Invalid document ID format");
      }

      // Ensure we have the project name
      let projectName = document.projectName || "";
      if (!projectName) {
        try {
          const project = await apiService.getProject(document.projectId);
          if (project) {
            projectName = project.name;
          }
        } catch (error) {
          console.error("Error fetching project details:", error);
          // Continue with update even if project name fetch fails
        }
      }

      console.log(
        `Updating document with ID: ${numericDocId} for project: ${numericProjectId}`
      );

      const response = await fetch(
        `${LOCAL_API_URL}documents/${numericProjectId}/${numericDocId}/`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            title: document.title,
            content: document.content,
            document_type: document.type,
            user_id: numericProjectId,
          }),
        }
      );

      if (!response.ok) {
        throw new Error(await getErrorMessageFromResponse(response));
      }

      const data = await response.json();

      // Update document object with the response data
      return {
        id: document.id,
        title: document.title || "",
        content: document.content || "",
        type: document.type || "",
        projectId: document.projectId,
        projectName: projectName,
        createdAt: document.createdAt || new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
    } catch (error) {
      console.error("Error updating document:", error);
      throw error;
    }
  },

  // Delete a document
  async deleteDocument(
    projectId: string,
    documentId: string
  ): Promise<{ success: boolean; message: string }> {
    try {
      // Extract numeric IDs
      const numericProjectId = projectId.split("-")[1];
      const numericDocId = documentId.split("-")[1];

      const response = await fetch(
        `${LOCAL_API_URL}documents/${numericProjectId}/${numericDocId}/`,
        {
          method: "DELETE",
        }
      );

      if (!response.ok) {
        throw new Error(await getErrorMessageFromResponse(response));
      }

      const message = await getSuccessMessageFromResponse(response);
      return { success: true, message };
    } catch (error) {
      if (error instanceof Error) {
        return { success: false, message: error.message };
      }
      return { success: false, message: "Failed to delete document" };
    }
  },

  // Send message to LLM
  async sendMessageToLLM(
    message: string,
    history: ChatMessage[],
    projectId?: string
  ): Promise<any> {
    try {
      // Extract numeric project ID from string if provided (e.g., "project-123" -> 123)
      const numericProjectId = projectId?.split("-")[1];

      // Format the history for the API
      const formattedHistory = history.map((msg) => ({
        role: msg.isUser ? "user" : "assistant",
        content: msg.content,
      }));

      const response = await fetch(`${LOCAL_API_URL}chat/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          user_id: numericProjectId || null,
          history: formattedHistory,
          message,
        }),
      });

      if (!response.ok) {
        throw new Error(await getErrorMessageFromResponse(response));
      }

      const data = await response.json();

      // If data is an object with expected structure, return it directly
      if (
        data &&
        typeof data === "object" &&
        (data.answer !== undefined || data.message !== undefined)
      ) {
        return data;
      }

      // Format as a string if not in expected format
      return {
        id: data.id || uuidv4(),
        message:
          data.message ||
          (typeof data === "string" ? data : "No response received"),
        sourceDocuments: Array.isArray(data.sources) ? data.sources : [],
      };
    } catch (error) {
      console.error("Error sending message to LLM:", error);
      throw error;
    }
  },
};