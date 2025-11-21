import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Link as LinkIcon, Activity, Github } from 'lucide-react';
import { APP_NAME } from '../constants';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex">
              <Link to="/" className="flex-shrink-0 flex items-center group">
                <div className="bg-indigo-600 rounded-lg p-1.5 mr-2 group-hover:bg-indigo-700 transition-colors">
                  <LinkIcon className="h-6 w-6 text-white" />
                </div>
                <span className="font-bold text-xl text-slate-900 tracking-tight">{APP_NAME}</span>
              </Link>
              <div className="hidden sm:ml-8 sm:flex sm:space-x-8">
                <Link
                  to="/"
                  className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium ${
                    isActive('/') 
                      ? 'border-indigo-500 text-slate-900' 
                      : 'border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-700'
                  }`}
                >
                  Dashboard
                </Link>
                <Link
                  to="/healthz"
                  className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium ${
                    isActive('/healthz') 
                      ? 'border-indigo-500 text-slate-900' 
                      : 'border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-700'
                  }`}
                >
                  System Health
                </Link>
              </div>
            </div>
            <div className="flex items-center">
              <a
                href="https://github.com/veeragit8886/tinylink" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2 text-slate-400 hover:text-slate-500 transition-colors"
                aria-label="Github Repo"
              >
                <Github className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 mt-auto">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm text-slate-500">
            &copy; {new Date().getFullYear()} {APP_NAME}. Built with React & Tailwind.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;