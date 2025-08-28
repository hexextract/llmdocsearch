import { useState, useCallback } from 'react';
import { toast } from 'sonner';

export interface ErrorState {
  error: Error | null;
  isError: boolean;
  retry: () => void;
  clearError: () => void;
}

export function useErrorHandler(retryFn?: () => void) {
  const [error, setError] = useState<Error | null>(null);

  const handleError = useCallback((err: Error) => {
    console.error('Error occurred:', err);
    setError(err);

    const userMessage = getUserFriendlyMessage(err);
    toast.error(userMessage, {
      description: err.message !== userMessage ? err.message : undefined,
      action: retryFn ? {
        label: 'Retry',
        onClick: retryFn
      } : undefined
    });
  }, [retryFn]);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const retry = useCallback(() => {
    clearError();
    if (retryFn) {
      retryFn();
    }
  }, [clearError, retryFn]);

  return {
    error,
    isError: !!error,
    handleError,
    clearError,
    retry
  };
}

function getUserFriendlyMessage(error: Error): string {
  const message = error.message.toLowerCase();

  if (message.includes('network') || message.includes('fetch')) {
    return 'Connection problem. Please check your internet connection.';
  }

  if (message.includes('server') && message.includes('running')) {
    return 'Server unavailable. The backend service may be down.';
  }

  if (message.includes('404') || message.includes('not found')) {
    return 'The requested resource was not found.';
  }

  if (message.includes('401') || message.includes('unauthorized')) {
    return 'You are not authorized to access this resource.';
  }

  if (message.includes('403') || message.includes('forbidden')) {
    return 'Access to this resource is forbidden.';
  }

  if (message.includes('500') || message.includes('internal server')) {
    return 'Server error. Please try again later.';
  }

  if (message.includes('timeout')) {
    return 'Request timed out. Please try again.';
  }

  return error.message || 'An unexpected error occurred';
}