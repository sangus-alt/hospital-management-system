import React from 'react';
import { Routes, Route } from 'react-router-dom';
import MedicationList from './components/MedicationList';
import DispensationForm from './components/DispensationForm';
import DrugInteractionForm from './components/DrugInteractionForm';

const PharmacyApp: React.FC = () => {
  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Gestion de la Pharmacie</h2>
      <Routes>
        <Route path="/" element={<MedicationList />} />
        <Route path="/dispense" element={<DispensationForm />} />
        <Route path="/drug-interaction" element={<DrugInteractionForm />} />
      </Routes>
    </div>
  );
};

export default PharmacyApp;