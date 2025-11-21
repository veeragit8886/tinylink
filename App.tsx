import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Stats from './pages/Stats';
import Health from './pages/Health';
import RedirectHandler from './pages/RedirectHandler';

const App: React.FC = () => {
  return (
    <HashRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/code/:code" element={<Stats />} />
          <Route path="/healthz" element={<Health />} />
          {/* 
            In a real full-stack app, the backend handles /:code redirects (302). 
            For this Client-Side SPA demo, we handle /:code to simulate the redirect behavior 
            if the server falls back to the index.html for unknown routes.
          */}
          <Route path="/:code" element={<RedirectHandler />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
};

export default App;