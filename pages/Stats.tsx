import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, MousePointer, Globe, AlertTriangle } from 'lucide-react';
import { ApiService } from '../services/api';
import { Link as LinkType } from '../types';
import { BASE_URL } from '../constants';
import Button from '../components/Button';

const Stats: React.FC = () => {
  const { code } = useParams<{ code: string }>();
  const navigate = useNavigate();
  const [link, setLink] = useState<LinkType | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchLink = async () => {
      if (!code) return;
      setLoading(true);
      try {
        const response = await ApiService.getLink(code);
        if (response.success && response.data) {
          setLink(response.data);
        } else {
          setError(response.error || 'Link not found');
        }
      } catch (err) {
        setError('An error occurred while fetching stats.');
      } finally {
        setLoading(false);
      }
    };

    fetchLink();
  }, [code]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (error || !link) {
    return (
      <div className="text-center py-16">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-100 mb-6">
          <AlertTriangle className="h-8 w-8 text-red-600" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Link Not Found</h2>
        <p className="text-slate-500 mb-8">{error || "The link you are looking for doesn't exist."}</p>
        <Link to="/">
          <Button variant="secondary" icon={<ArrowLeft className="h-4 w-4" />}>Back to Dashboard</Button>
        </Link>
      </div>
    );
  }

  const fullShortUrl = `${BASE_URL}${link.shortCode}`;

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <Link to="/" className="text-indigo-600 hover:text-indigo-800 inline-flex items-center text-sm font-medium">
          <ArrowLeft className="h-4 w-4 mr-1" /> Back to Dashboard
        </Link>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        {/* Header */}
        <div className="p-8 border-b border-slate-200 bg-slate-50">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
               <h1 className="text-3xl font-bold text-slate-900 mb-2">/{link.shortCode}</h1>
               <a 
                 href={fullShortUrl} 
                 target="_blank" 
                 rel="noreferrer"
                 className="text-indigo-600 hover:underline text-sm break-all"
               >
                 {fullShortUrl}
               </a>
            </div>
            <div className="flex space-x-3">
               <Button 
                 variant="secondary" 
                 onClick={() => navigator.clipboard.writeText(fullShortUrl)}
               >
                 Copy Link
               </Button>
               <Button 
                variant="danger"
                onClick={async () => {
                  if(window.confirm('Delete this link?')) {
                    await ApiService.deleteLink(link.shortCode);
                    navigate('/');
                  }
                }}
               >
                 Delete
               </Button>
            </div>
          </div>
        </div>

        {/* Original URL */}
        <div className="p-8 border-b border-slate-200">
          <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">Redirects To</h3>
          <div className="flex items-center bg-slate-50 p-4 rounded-lg border border-slate-200">
            <Globe className="h-5 w-5 text-slate-400 mr-3 flex-shrink-0" />
            <a 
              href={link.originalUrl} 
              target="_blank" 
              rel="noreferrer" 
              className="text-slate-900 hover:text-indigo-600 truncate"
            >
              {link.originalUrl}
            </a>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-200">
          <div className="p-8 text-center">
            <div className="inline-flex items-center justify-center p-3 bg-green-100 rounded-full mb-4">
              <MousePointer className="h-6 w-6 text-green-600" />
            </div>
            <div className="text-3xl font-bold text-slate-900">{link.totalClicks}</div>
            <div className="text-sm text-slate-500 mt-1">Total Clicks</div>
          </div>

          <div className="p-8 text-center">
            <div className="inline-flex items-center justify-center p-3 bg-blue-100 rounded-full mb-4">
              <Clock className="h-6 w-6 text-blue-600" />
            </div>
            <div className="text-lg font-semibold text-slate-900">
              {link.lastClickedAt 
                ? new Date(link.lastClickedAt).toLocaleDateString() 
                : 'Never'}
            </div>
            <div className="text-sm text-slate-500 mt-1">
               {link.lastClickedAt 
                ? new Date(link.lastClickedAt).toLocaleTimeString() 
                : ''} 
               {!link.lastClickedAt && 'Last Activity'}
               {link.lastClickedAt && <span className="block text-xs">Last Clicked</span>}
            </div>
          </div>

          <div className="p-8 text-center">
            <div className="inline-flex items-center justify-center p-3 bg-purple-100 rounded-full mb-4">
              <Calendar className="h-6 w-6 text-purple-600" />
            </div>
            <div className="text-lg font-semibold text-slate-900">
              {new Date(link.createdAt).toLocaleDateString()}
            </div>
            <div className="text-sm text-slate-500 mt-1">Created Date</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Stats;