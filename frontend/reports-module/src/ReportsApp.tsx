import React from 'react';
import { Routes, Route } from 'react-router-dom';
import ReportTemplateForm from './components/ReportTemplateForm';
import ReportList from './components/ReportList';
import ReportGenerator from './components/ReportGenerator';

const ReportsApp: React.FC = () => {
  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Rapports et Statistiques</h2>
      <Routes>
        <Route path="/" element={<ReportList />} />
        <Route path="/template" element={<ReportTemplateForm />} />
        <Route path="/generate/:templateId" element={<ReportGenerator />} />
      </Routes>
    </div>
  );
};

export default ReportsApp;