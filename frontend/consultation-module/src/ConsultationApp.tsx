import React from 'react';
import { Routes, Route } from 'react-router-dom';
import ConsultationList from './components/ConsultationList';
import ConsultationForm from './components/ConsultationForm';
import ConsultationDetails from './components/ConsultationDetails';
import PatientSearch from './components/PatientSearch';

const ConsultationApp: React.FC = () => {
  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Gestion des Consultations</h2>
      <Routes>
        <Route path="/" element={<ConsultationList />} />
        <Route path="/add" element={<ConsultationForm />} />
        <Route path="/edit/:id" element={<ConsultationForm />} />
        <Route path="/:id" element={<ConsultationDetails />} />
        <Route path="/search" element={<PatientSearch />} />
      </Routes>
    </div>
  );
};

export default ConsultationApp;