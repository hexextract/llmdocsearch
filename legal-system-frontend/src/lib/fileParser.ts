import * as mammoth from 'mammoth';
import * as pdfjsLib from 'pdfjs-dist';

pdfjsLib.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.js';

export interface ParsedFileResult {
  content: string;
  title?: string;
  error?: string;
}

export async function parsePDF(file: File): Promise<ParsedFileResult> {
  try {
    const arrayBuffer = await file.arrayBuffer();
    const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
    const pdf = await loadingTask.promise;
    
    let fullText = '';
    
    for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
      const page = await pdf.getPage(pageNum);
      const textContent = await page.getTextContent();
      
      const pageText = textContent.items
        .map((item: any) => item.str)
        .join(' ');
      
      fullText += pageText + '\n\n';
    }
    
    return {
      content: fullText.trim(),
      title: file.name.replace(/\.[^/.]+$/, '')
    };
  } catch (error) {
    console.error('Error parsing PDF:', error);
    return {
      content: '',
      error: `Failed to parse PDF: ${error instanceof Error ? error.message : 'Unknown error'}`
    };
  }
}

export async function parseDOCX(file: File): Promise<ParsedFileResult> {
  try {
    const arrayBuffer = await file.arrayBuffer();
    const result = await mammoth.extractRawText({ arrayBuffer });
    
    return {
      content: result.value.trim(),
      title: file.name.replace(/\.[^/.]+$/, '')
    };
  } catch (error) {
    console.error('Error parsing DOCX:', error);
    return {
      content: '',
      error: `Failed to parse DOCX: ${error instanceof Error ? error.message : 'Unknown error'}`
    };
  }
}

export async function parseTXT(file: File): Promise<ParsedFileResult> {
  try {
    const content = await file.text();
    
    return {
      content: content.trim(),
      title: file.name.replace(/\.[^/.]+$/, '')
    };
  } catch (error) {
    console.error('Error parsing TXT:', error);
    return {
      content: '',
      error: `Failed to read text file: ${error instanceof Error ? error.message : 'Unknown error'}`
    };
  }
}

export async function parseFile(file: File): Promise<ParsedFileResult> {
  const fileName = file.name.toLowerCase();
  const fileType = file.type;
  
  if (fileName.endsWith('.pdf') || fileType === 'application/pdf') {
    return parsePDF(file);
  } else if (fileName.endsWith('.docx') || fileType === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
    return parseDOCX(file);
  } else if (fileName.endsWith('.doc') || fileType === 'application/msword') {
    return parseDOCX(file);
  } else if (fileName.endsWith('.txt') || fileType === 'text/plain') {
    return parseTXT(file);
  } else {
    return {
      content: '',
      error: 'Unsupported file type. Please upload PDF, DOCX, or TXT files.'
    };
  }
}

export function validateFile(file: File): { isValid: boolean; error?: string } {
  const maxSize = 10 * 1024 * 1024;
  
  if (file.size > maxSize) {
    return {
      isValid: false,
      error: 'File size must be less than 10MB'
    };
  }
  
  const fileName = file.name.toLowerCase();
  const acceptedExtensions = ['.pdf', '.docx', '.doc', '.txt'];
  const hasValidExtension = acceptedExtensions.some(ext => fileName.endsWith(ext));
  
  const acceptedTypes = [
    'application/pdf',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/msword',
    'text/plain'
  ];
  
  if (!hasValidExtension && !acceptedTypes.includes(file.type)) {
    return {
      isValid: false,
      error: 'Please upload PDF, DOCX, DOC, or TXT files only'
    };
  }
  
  return { isValid: true };
}