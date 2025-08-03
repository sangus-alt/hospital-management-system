import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

interface Prestation {
  id: number;
  name: string;
  description: string;
  defaultPrice: number;
  supplement: number;
  prestationClass: string;
  prestationType: string;
  prestationFamily: string;
  serviceIds: number[];
}

const PrestationList: React.FC = () => {
  const [prestations, setPrestations] = useState<Prestation[]>([]);

  useEffect(() => {
    axios.get('/api/factures/prestations')
      .then(response => setPrestations(response.data))
      .catch(error => console.error('Error fetching prestations:', error));
  }, []);

  return (
    <div>
      <Link to="/prestation/add" className="bg-blue-500 text-white px-4 py-2 rounded mb-4 inline-block">
        Ajouter une Prestation
      </Link>
      <Link to="/prestation-group/add" className="bg-blue-500 text-white px-4 py-2 rounded mb-4 inline-block ml-2">
        Ajouter un Groupe de Prestations
      </Link>
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gray-200">
            <th className="border p-2">Nom</th>
            <th className="border p-2">Prix par Défaut</th>
            <th className="border p-2">Type</th>
            <th className="border p-2">Famille</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {prestations.map(prestation => (
            <tr key={prestation.id}>
              <td className="border p-2">{prestation.name}</td>
              <td className="border p-2">{prestation.defaultPrice}</td>
              <td className="border p-2">{prestation.prestationType}</td>
              <td className="border p-2">{prestation.prestationFamily}</td>
              <td className="border p-2">
                <Link to={`/prestation/edit/${prestation.id}`} className="text-green-500 mr-2">Modifier</Link>
                <button onClick={() => axiom.delete(`/api/factures/prestations/${prestation.id}`)} className="text-red-500">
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

export default PrestationList;