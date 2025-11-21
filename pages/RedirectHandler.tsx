import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { ApiService } from '../services/api';
import { AlertTriangle } from 'lucide-react';

const RedirectHandler: React.FC = () => {
  const { code } = useParams<{ code: string }>();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const performRedirect = async () => {
      if (!code) return;

      try {
        // Record the click and get the original URL
        const response = await ApiService.recordClick(code);
        
        if (response.success && response.data) {
          // Perform standard browser redirect
          window.location.href = response.data;
        } else {
          setError('Link not found or expired.');
        }
      } catch (e) {
        setError('Failed to redirect.');
      }
    };

    performRedirect();
  }, [code]);

  if (error) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center p-4 text-center">
        <div className="bg-red-100 p-4 rounded-full mb-4">
            <AlertTriangle className="h-10 w-10 text-red-600" />
        </div>
        <h1 className="text-4xl font-bold text-slate-900 mb-2">404</h1>
        <p className="text-xl text-slate-600 mb-8">{error}</p>
        <a href="/" className="text-indigo-600 hover:underline font-medium">Go to Home</a>
      </div>
    );
  }

  return (
    <div className="min-h-[50vh] flex flex-col items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mb-4"></div>
      <p className="text-slate-500">Redirecting...</p>
    </div>
  );
};

export default RedirectHandler;