import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

interface Facture {
  id: number;
  factureNumber: string;
  patient: { firstName: string; lastName: string };
  status: string;
  createdAt: string;
}

const FactureList: React.FC = () => {
  const [factures, setFactures] = useState<Facture[]>([]);

  useEffect(() => {
    axios.get('/api/factures')
      .then(response => setFactures(response.data))
      .catch(error => console.error('Error fetching factures:', error));
  }, []);

  return (
    <div>
      <Link to="/add" className="bg-blue-500 text-white px-4 py-2 rounded mb-4 inline-block">
        Créer une Facture
      </Link>
      <Link to="/search" className="bg-blue-500 text-white px-4 py-2 rounded mb-4 inline-block ml-2">
        Rechercher des Factures
      </Link>
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gray-200">
            <th className="border p-2">Numéro</th>
            <th className="border p-2">Patient</th>
            <th className="border p-2">Statut</th>
            <th className="border p-2">Date de Création</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {factures.map(facture => (
            <tr key={facture.id}>
              <td className="border p-2">{facture.factureNumber}</td>
              <td className="border p-2">{facture.patient.firstName} {facture.patient.lastName}</td>
              <td className="border p-2">{facture.status}</td>
              <td className="border p-2">{facture.createdAt}</td>
              <td className="border p-2">
                <Link to={`/details/${facture.id}`} className="text-blue-500 mr-2">Détails</Link>
                <Link to={`/edit/${facture.id}`} className="text-green-500 mr-2">Modifier</Link>
                <button onClick={() => axios.put(`/api/factures/${facture.id}/verify`)} className="text-yellow-500 mr-2">Vérifier</button>
                <button onClick={() => axios.put(`/api/factures/${facture.id}/validate`, { cashierName: 'Caissier', additionalInfo: '' })} className="text-green-500 mr-2">Valider</button>
                <button onClick={() => axios.put(`/api/factures/${facture.id}/pay`)} className="text-blue-500 mr-2">Payer</button>
                <button onClick={() => axios.put(`/api/factures/${facture.id}/cancel`)} className="text-red-500">Annuler</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default FactureList;