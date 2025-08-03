import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import PatientModule from 'patient_module/PatientApp';
import AppointmentModule from 'appointment_module/AppointmentApp';

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <div className="container mx-auto p-4">
        <h1 className="text-3xl font-bold mb-4">Hospital Management System</h1>
        <Routes>
          <Route path="/patients" element={<PatientModule />} />
          <Route path="/appointments" element={<AppointmentModule />} />
          <Route path="/" element={<div>Welcome to Hospital System</div>} />
        </Routes>
      </div>
    </BrowserRouter>
  );
};

export default App;