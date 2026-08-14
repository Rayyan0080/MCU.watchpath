import React from 'react';
import { Outlet } from 'react-router-dom';
import { Navbar } from '@/components/Navbar';

export const MainLayout: React.FC = () => {
  return (
    <div className="page-container">
      <Navbar />
      <main className="page-content">
        <Outlet />
      </main>
    </div>
  );
};
