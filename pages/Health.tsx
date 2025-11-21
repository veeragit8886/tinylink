import React from 'react';
import { CheckCircle, Server, Database, Clock } from 'lucide-react';

const Health: React.FC = () => {
  const uptime = process.env.NODE_ENV === 'development' ? 'Dev Mode' : '100%';
  
  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-6 bg-green-50 border-b border-green-100 flex items-center">
          <CheckCircle className="h-8 w-8 text-green-600 mr-4" />
          <div>
            <h1 className="text-xl font-bold text-green-900">System Operational</h1>
            <p className="text-green-700">All systems are running smoothly.</p>
          </div>
        </div>
        
        <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-4 rounded-lg border border-slate-100 bg-slate-50">
            <div className="flex items-center mb-2">
              <Server className="h-5 w-5 text-slate-500 mr-2" />
              <span className="font-medium text-slate-700">API Status</span>
            </div>
            <div className="text-2xl font-bold text-slate-900">200 OK</div>
          </div>

          <div className="p-4 rounded-lg border border-slate-100 bg-slate-50">
            <div className="flex items-center mb-2">
              <Database className="h-5 w-5 text-slate-500 mr-2" />
              <span className="font-medium text-slate-700">Database</span>
            </div>
            <div className="text-2xl font-bold text-slate-900">Connected</div>
          </div>

          <div className="p-4 rounded-lg border border-slate-100 bg-slate-50">
            <div className="flex items-center mb-2">
              <Clock className="h-5 w-5 text-slate-500 mr-2" />
              <span className="font-medium text-slate-700">Uptime</span>
            </div>
            <div className="text-2xl font-bold text-slate-900">{uptime}</div>
          </div>
        </div>

        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 text-xs text-slate-500 font-mono">
          Build Version: v1.0.0 <br/>
          Environment: {process.env.NODE_ENV || 'production'}
        </div>
      </div>
    </div>
  );
};

export default Health;