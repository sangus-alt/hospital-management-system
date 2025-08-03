import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

interface Patient {
  id: number;
  uniqueId: string;
  firstName: string;
  lastName: string;
  gender: string;
  age: number;
}

const PatientList: React.FC = () => {
  const [patients, setPatients] = useState<Patient[]>([]);

  useEffect(() => {
    axios.get('/api/patients')
      .then(response => setPatients(response.data))
      .catch(error => console.error('Error fetching patients:', error));
  }, []);

  return (
    <div>
      <Link to="/add" className="bg-blue-500 text-white px-4 py-2 rounded mb-4 inline-block">
        Ajouter un Patient
      </Link>
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gray-200">
            <th className="border p-2">ID Unique</th>
            <th className="border p-2">Nom</th>
            <th className="border p-2">Prénom</th>
            <th className="border p-2">Sexe</th>
            <th className="border p-2">Âge</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {patients.map(patient => (
            <tr key={patient.id}>
              <td className="border p-2">{patient.uniqueId}</td>
              <td className="border p-2">{patient.lastName}</td>
              <td className="border p-2">{patient.firstName}</td>
              <td className="border p-2">{patient.gender}</td>
              <td className="border p-2">{patient.age}</td>
              <td className="border p-2">
                <Link to={`/${patient.id}`} className="text-blue-500 mr-2">Voir</Link>
                <Link to={`/edit/${patient.id}`} className="text-green-500 mr-2">Modifier</Link>
                <button onClick={() => axios.delete(`/api/patients/${patient.id}`)} className="text-red-500">
                  Supprimer
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PatientList;