import { Link, CreateLinkRequest, ApiResponse } from '../types';
import { API_BASE_URL } from '../constants';

const handleResponse = async <T>(response: Response): Promise<ApiResponse<T>> => {
  try {
    const data = await response.json();
    if (!response.ok) {
      // If the server returned an error JSON
      return { success: false, error: data.error || `Server error: ${response.status}` };
    }
    return data;
  } catch (e) {
    return { success: false, error: 'Network error or invalid JSON response' };
  }
};

const handleNetworkError = (error: any, context: string): ApiResponse<any> => {
  console.error(`API Error (${context}):`, error);
  return { 
    success: false, 
    error: `Failed to connect to server (${API_BASE_URL}). Ensure 'node server.js' is running and port 5000 is available.` 
  };
};

export const ApiService = {
  /**
   * GET /api/links
   */
  getLinks: async (): Promise<ApiResponse<Link[]>> => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/links`);
      return handleResponse<Link[]>(response);
    } catch (error) {
      return handleNetworkError(error, 'getLinks');
    }
  },

  /**
   * GET /api/links/:code
   */
  getLink: async (code: string): Promise<ApiResponse<Link>> => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/links/${code}`);
      return handleResponse<Link>(response);
    } catch (error) {
      return handleNetworkError(error, 'getLink');
    }
  },

  /**
   * POST /api/links
   */
  createLink: async (payload: CreateLinkRequest): Promise<ApiResponse<Link>> => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/links`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });
      return handleResponse<Link>(response);
    } catch (error) {
      return handleNetworkError(error, 'createLink');
    }
  },

  /**
   * DELETE /api/links/:code
   */
  deleteLink: async (code: string): Promise<ApiResponse<void>> => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/links/${code}`, {
        method: 'DELETE',
      });
      return handleResponse<void>(response);
    } catch (error) {
      return handleNetworkError(error, 'deleteLink');
    }
  },

  /**
   * Client-side fallback for redirect handling.
   */
  recordClick: async (code: string): Promise<ApiResponse<string>> => {
    try {
      // We fetch the link details to get the original URL
      const response = await fetch(`${API_BASE_URL}/api/links/${code}`);
      const result = await handleResponse<Link>(response);
      
      if (result.success && result.data) {
        return { success: true, data: result.data.originalUrl };
      }
      return { success: false, error: result.error || 'Link not found' };
    } catch (error) {
      return handleNetworkError(error, 'recordClick');
    }
  }
};