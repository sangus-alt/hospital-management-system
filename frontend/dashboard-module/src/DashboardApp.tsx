import React from 'react';
import { Routes, Route } from 'react-router-dom';
import MainDashboard from './components/MainDashboard';

const DashboardApp: React.FC = () => {
  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Tableau de Bord</h2>
      <Routes>
        <Route path="/" element={<MainDashboard />} />
      </Routes>
    </div>
  );
};

export default DashboardApp;