import React from 'react';
import { Routes, Route } from 'react-router-dom';
import CashRegisterList from './components/CashRegisterList';
import CashTransactionForm from './components/CashTransactionForm';
import CashReportForm from './components/CashReportForm';

const CashApp: React.FC = () => {
  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Gestion de la Caisse</h2>
      <Routes>
        <Route path="/" element={<CashRegisterList />} />
        <Route path="/register/add" element={<CashRegisterForm />} />
        <Route path="/transaction/add" element={<CashTransactionForm />} />
        <Route path="/report/generate" element={<CashReportForm />} />
      </Routes>
    </div>
  );
};

export default CashApp;