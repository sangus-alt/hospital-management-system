import React from 'react';
import { Routes, Route } from 'react-router-dom';
import PrestationList from './components/PrestationList';
import PrestationForm from './components/PrestationForm';
import PrestationGroupForm from './components/PrestationGroupForm';
import FactureForm from './components/FactureForm';
import FactureSearch from './components/FactureSearch';
import FactureList from './components/FactureList';
import FactureDetails from './components/FactureDetails';

const FacturationApp: React.FC = () => {
  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Gestion de la Facturation</h2>
      <Routes>
        <Route path="/" element={<FactureList />} />
        <Route path="/prestations" element={<PrestationList />} />
        <Route path="/prestation/add" element={<PrestationForm />} />
        <Route path="/prestation/edit/:id" element={<PrestationForm />} />
        <Route path="/prestation-group/add" element={<PrestationGroupForm />} />
        <Route path="/add" element={<FactureForm />} />
        <Route path="/edit/:id" element={<FactureForm />} />
        <Route path="/search" element={<FactureSearch />} />
        <Route path="/details/:id" element={<FactureDetails />} />
      </Routes>
    </div>
  );
};

export default FacturationApp;