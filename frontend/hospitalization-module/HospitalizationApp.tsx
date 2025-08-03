import React from 'react';
import { Routes, Route } from 'react-router-dom';
import RoomList from './components/RoomList';
import AdmissionForm from './components/AdmissionForm';
import DischargeForm from './components/DischargeForm';
import TransferForm from './components/TransferForm';
import BirthCertificateForm from './components/BirthCertificateForm';
import DeathCertificateForm from './components/DeathCertificateForm';
import ReleaseForm from './components/ReleaseForm';

const HospitalizationApp: React.FC = () => {
  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Gestion des Hospitalisations</h2>
      <Routes>
        <Route path="/" element={<RoomList />} />
        <Route path="/admit" element={<AdmissionForm />} />
        <Route path="/discharge/:hospitalizationId" element={<DischargeForm />} />
        <Route path="/transfer/:hospitalizationId" element={<TransferForm />} />
        <Route path="/birth-certificate" element={<BirthCertificateForm />} />
        <Route path="/death-certificate" element={<DeathCertificateForm />} />
        <Route path="/release/:hospitalizationId" element={<ReleaseForm />} />
      </Routes>
    </div>
  );
};

export default HospitalizationApp;