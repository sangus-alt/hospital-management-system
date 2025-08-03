import React from 'react';
import { Routes, Route } from 'react-router-dom';
import ConfigList from './components/ConfigList';
import UserList from './components/UserList';

const ConfigApp: React.FC = () => {
  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Configuration Système</h2>
      <Routes>
        <Route path="/" element={<ConfigList />} />
        <Route path="/users" element={<UserList />} />
      </Routes>
    </div>
  );
};

export default ConfigApp;