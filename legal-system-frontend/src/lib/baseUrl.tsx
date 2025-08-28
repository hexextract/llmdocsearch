
const getBaseUrl = () => {
  if (import.meta.env.VITE_API_URL) {
    const baseUrl = import.meta.env.VITE_API_URL;
    return baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  }

  return "http://localhost:8000/";
};

export const API_URL = getBaseUrl();
