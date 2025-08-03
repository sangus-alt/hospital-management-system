import React from 'react';
import { Routes, Route } from 'react-router-dom';
import CertificateForm from './components/CertificateForm';
import TemplateForm from './components/TemplateForm';

const CertificatesApp: React.FC = () => {
  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Gestion des Certificats Médicaux</h2>
      <Routes>
        <Route path="/" element={<CertificateForm />} />
        <Route path="/template" element={<TemplateForm />} />
      </Routes>
    </div>
  );
};

export default CertificatesApp;