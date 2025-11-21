import React, { useState } from 'react';
import { Link as LinkIcon, ArrowRight, AlertCircle } from 'lucide-react';
import { ApiService } from '../services/api';
import { CreateLinkRequest, Link } from '../types';
import Button from './Button';
import Input from './Input';

interface CreateLinkFormProps {
  onSuccess: (link: Link) => void;
}

const CreateLinkForm: React.FC<CreateLinkFormProps> = ({ onSuccess }) => {
  const [url, setUrl] = useState('');
  const [customCode, setCustomCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [validationErrors, setValidationErrors] = useState<{ url?: string; code?: string }>({});

  const validate = (): boolean => {
    const errors: { url?: string; code?: string } = {};
    let isValid = true;

    if (!url) {
      errors.url = 'URL is required';
      isValid = false;
    } else {
      try {
        new URL(url);
      } catch (e) {
        errors.url = 'Please enter a valid URL (e.g. https://example.com)';
        isValid = false;
      }
    }

    if (customCode) {
      if (customCode.length < 6 || customCode.length > 8) {
        errors.code = 'Code must be between 6 and 8 characters';
        isValid = false;
      } else if (!/^[A-Za-z0-9]+$/.test(customCode)) {
        errors.code = 'Code must be alphanumeric';
        isValid = false;
      }
    }

    setValidationErrors(errors);
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    
    if (!validate()) return;

    setLoading(true);
    
    try {
      const payload: CreateLinkRequest = {
        originalUrl: url,
        ...(customCode && { customCode })
      };

      const response = await ApiService.createLink(payload);

      if (response.success && response.data) {
        setUrl('');
        setCustomCode('');
        onSuccess(response.data);
      } else {
        setError(response.error || 'Failed to create link');
      }
    } catch (err) {
      setError('An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="p-6 bg-indigo-50 border-b border-indigo-100">
        <h2 className="text-lg font-semibold text-indigo-900 flex items-center">
          <LinkIcon className="h-5 w-5 mr-2" />
          Shorten a URL
        </h2>
        <p className="text-indigo-700 text-sm mt-1">Paste a long URL to create a tiny, trackable link.</p>
      </div>
      
      <form onSubmit={handleSubmit} className="p-6 space-y-6">
        {error && (
          <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-md flex items-start">
             <AlertCircle className="h-5 w-5 text-red-500 mr-2 mt-0.5 flex-shrink-0" />
             <p className="text-sm text-red-700">{error}</p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-8">
            <Input
              label="Destination URL"
              placeholder="https://super-long-url.com/very/boring/path"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              error={validationErrors.url}
            />
          </div>
          <div className="md:col-span-4">
             <Input
              label="Custom Code (Optional)"
              placeholder="e.g. mylink"
              value={customCode}
              onChange={(e) => setCustomCode(e.target.value)}
              error={validationErrors.code}
              helperText="6-8 alphanumeric characters"
              maxLength={8}
            />
          </div>
        </div>

        <div className="flex justify-end">
          <Button 
            type="submit" 
            isLoading={loading}
            icon={<ArrowRight className="h-4 w-4" />}
          >
            Create TinyLink
          </Button>
        </div>
      </form>
    </div>
  );
};

export default CreateLinkForm;