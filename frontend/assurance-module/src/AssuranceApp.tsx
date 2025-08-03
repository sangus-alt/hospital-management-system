import React from 'react';
import { Routes, Route } from 'react-router-dom';
import AssuranceList from './components/AssuranceList';
import AssuranceForm from './components/AssuranceForm';
import PatientAssuranceForm from './components/PatientAssuranceForm';
import PatientAssuranceList from './components/PatientAssuranceList';

const AssuranceApp: React.FC = () => {
  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Gestion des Assurances</h2>
      <Routes>
        <Route path="/" element={<AssuranceList />} />
        <Route path="/add" element={<AssuranceForm />} />
        <Route path="/edit/:id" element={<AssuranceForm />} />
        <Route path="/patient-assurance" element={<PatientAssuranceForm />} />
        <Route path="/patient/:patientId" element={<PatientAssuranceList />} />
      </Routes>
    </div>
  );
};

export default AssuranceApp;