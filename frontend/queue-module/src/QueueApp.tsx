import React from 'react';
import { Routes, Route } from 'react-router-dom';
import ServiceList from './components/ServiceList';
import TicketForm from './components/TicketForm';
import QueueDashboard from './components/QueueDashboard';

const QueueApp: React.FC = () => {
  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Gestion de la File d'Attente</h2>
      <Routes>
        <Route path="/" element={<QueueDashboard />} />
        <Route path="/services" element={<ServiceList />} />
        <Route path="/ticket/add" element={<TicketForm />} />
      </Routes>
    </div>
  );
};

export default QueueApp;