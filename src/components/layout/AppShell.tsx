import React from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';

export const AppShell: React.FC = () => {
  return (
    <div className="min-h-screen bg-background font-sans antialiased text-slate-900 dark:text-slate-50">
      <Topbar />
      <Sidebar />
      <main className="p-6 sm:ml-64 pt-20 h-full min-h-screen">
        <Outlet />
      </main>
    </div>
  );
};
