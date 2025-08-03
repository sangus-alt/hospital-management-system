import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

interface Patient {
  id: number;
  uniqueId: string;
  firstName: string;
  lastName: string;
}

const PatientSearch: React.FC = () => {
  const [uniqueId, setUniqueId] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [patients, setPatients] = useState<Patient[]>([]);
  const navigate = useNavigate();

  const handleSearch = () => {
    axios.get('/api/patients', { params: { uniqueId, searchTerm } })
      .then(response => setPatients(response.data))
      .catch(error => console.error('Error searching patients:', error));
  };

  return (
    <div className="space-y-4">
      <h3 className="text-xl font-bold">Rechercher un Patient</h3>
      <div className="flex space-x-4">
        <input
          type="text"
          placeholder="Numéro Unique"
          value={uniqueId}
          onChange={e => setUniqueId(e.target.value)}
          className="border p-2 rounded"
        />
        <input
          type="text"
          placeholder="Nom ou Prénom"
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          className="border p-2 rounded"
        />
        <button onClick={handleSearch} className="bg-blue-500 text-white px-4 py-2 rounded">
          Rechercher
        </button>
      </div>
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gray-200">
            <th className="border p-2">ID Unique</th>
            <th className="border p-2">Nom</th>
            <th className="border p-2">Prénom</th>
            <th className="border p-2">Action</th>
          </tr>
        </thead>
        <tbody>
          {patients.map(patient => (
            <tr key={patient.id}>
              <td className="border p-2">{patient.uniqueId}</td>
              <td className="border p-2">{patient.lastName}</td>
              <td className="border p-2">{patient.firstName}</td>
              <td className="border p-2">
                <button
                  onClick={() => navigate('/add', { state: { patientId: patient.id } })}
                  className="text-blue-500"
                >
                  Créer Consultation
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PatientSearch;