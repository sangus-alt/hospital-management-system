import React from 'react';
import { Routes, Route } from 'react-router-dom';
import PatientList from './components/PatientList';
import PatientForm from './components/PatientForm';
import PatientDetails from './components/PatientDetails';

const PatientApp: React.FC = () => {
  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Gestion des Patients</h2>
      <Routes>
        <Route path="/" element={<PatientList />} />
        <Route path="/add" element={<PatientForm />} />
        <Route path="/edit/:id" element={<PatientForm />} />
        <Route path="/:id" element={<PatientDetails />} />
      </Routes>
    </div>
  );
};

export default PatientApp;