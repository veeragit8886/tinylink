import React, { useEffect, useState, useCallback } from 'react';
import { Link as LinkType } from '../types';
import { ApiService } from '../services/api';
import CreateLinkForm from '../components/CreateLinkForm';
import LinkTable from '../components/LinkTable';
import { RefreshCw, AlertOctagon } from 'lucide-react';

const Dashboard: React.FC = () => {
  const [links, setLinks] = useState<LinkType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const fetchLinks = useCallback(async () => {
    setError(null);
    try {
      const response = await ApiService.getLinks();
      if (response.success && response.data) {
        setLinks(response.data);
      } else {
        setError(response.error || 'Failed to load links.');
      }
    } catch (error) {
      console.error('Failed to fetch links', error);
      setError('Could not connect to the server. Please ensure node server.js is running.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchLinks();
  }, [fetchLinks]);

  const handleLinkCreated = (newLink: LinkType) => {
    setLinks([newLink, ...links]);
  };

  const handleDelete = async (code: string) => {
    if (!window.confirm('Are you sure you want to delete this link? This action cannot be undone.')) {
      return;
    }

    setDeletingId(code);
    try {
      const response = await ApiService.deleteLink(code);
      if (response.success) {
        setLinks(prev => prev.filter(l => l.shortCode !== code));
      } else {
        alert(response.error || 'Failed to delete link');
      }
    } catch (error) {
      alert('Failed to delete link');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="space-y-8">
      {/* Hero / Intro */}
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
          Make your links <span className="text-indigo-600">tiny</span>.
        </h1>
        <p className="mt-4 text-lg text-slate-500">
          Create short, memorable links in seconds. Track clicks and manage your URLs in one simple dashboard.
        </p>
      </div>

      {/* Create Form */}
      <div className="max-w-3xl mx-auto relative z-10">
        <CreateLinkForm onSuccess={handleLinkCreated} />
      </div>

      {/* List Section */}
      <div className="mt-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-slate-900">Your Links</h2>
          <button 
            onClick={() => { setLoading(true); fetchLinks(); }}
            className="text-slate-500 hover:text-indigo-600 transition-colors flex items-center text-sm"
          >
            <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        </div>

        {error ? (
          <div className="bg-red-50 border border-red-200 rounded-xl p-8 text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-red-100 mb-4">
              <AlertOctagon className="h-6 w-6 text-red-600" />
            </div>
            <h3 className="text-lg font-medium text-red-900 mb-1">Connection Error</h3>
            <p className="text-red-600 mb-4">{error}</p>
            <p className="text-sm text-red-500">
              Make sure your backend is running: <code>node server.js</code>
            </p>
          </div>
        ) : loading && links.length === 0 ? (
           <div className="space-y-4">
             {[1, 2, 3].map(i => (
               <div key={i} className="h-16 bg-slate-100 rounded-lg animate-pulse"></div>
             ))}
           </div>
        ) : (
          <LinkTable links={links} onDelete={handleDelete} deletingId={deletingId} />
        )}
      </div>
    </div>
  );
};

export default Dashboard;