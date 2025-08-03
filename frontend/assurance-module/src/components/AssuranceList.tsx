import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

interface Assurance {
  id: number;
  name: string;
  description: string;
}

const AssuranceList: React.FC = () => {
  const [assurances, setAssurances] = useState<Assurance[]>([]);

  useEffect(() => {
    axios.get('/api/assurances')
      .then(response => setAssurances(response.data))
      .catch(error => console.error('Error fetching assurances:', error));
  }, []);

  return (
    <div>
      <Link to="/add" className="bg-blue-500 text-white px-4 py-2 rounded mb-4 inline-block">
        Ajouter une Assurance
      </Link>
      <Link to="/patient-assurance" className="bg-blue-500 text-white px-4 py-2 rounded mb-4 inline-block ml-2">
        Associer une Assurance à un Patient
      </Link>
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gray-200">
            <th className="border p-2">Nom</th>
            <th className="border p-2">Description</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {assurances.map(assurance => (
            <tr key={assurance.id}>
              <td className="border p-2">{assurance.name}</td>
              <td className="border p-2">{assurance.description}</td>
              <td className="border p-2">
                <Link to={`/edit/${assurance.id}`} className="text-green-500 mr-2">Modifier</Link>
                <button onClick={() => axios.delete(`/api/assurances/${assurance.id}`)} className="text-red-500">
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

export default AssuranceList;