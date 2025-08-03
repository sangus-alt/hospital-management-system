import React, { useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

interface Facture {
  id: number;
  factureNumber: string;
  patient: { firstName: string; lastName: string };
  status: string;
  createdAt: string;
}

const FactureSearch: React.FC = () => {
  const [status, setStatus] = useState('DRAFT');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [factures, setFactures] = useState<Facture[]>([]);

  const handleSearch = () => {
    axios.get(`/api/factures/search?status=${status}&start=${startDate}&end=${endDate}`)
      .then(response => setFactures(response.data))
      .catch(error => console.error('Error searching factures:', error));
  };

  return (
    <div>
      <h3 className="text-xl font-bold">Recherche des Factures</h3>
      <div className="space-y-4">
        <div>
          <label className="block">Statut</label>
          <select value={status} onChange={e => setStatus(e.target.value)} className="w-full border p-2 rounded">
            <option value="DRAFT">Brouillon</option>
            <option value="VERIFIED">Vérifié</option>
            <option value="VALIDATED">Validé</option>
            <option value="PAID">Payé</option>
            <option value="CANCELLED">Annulé</option>
          </select>
        </div>
        <div>
          <label className="block">Date de Début</label>
          <input
            type="datetime-local"
            value={startDate}
            onChange={e => setStartDate(e.target.value)}
            className="w-full border p-2 rounded"
            required
          />
        </div>
        <div>
          <label className="block">Date de Fin</label>
          <input
            type="datetime-local"
            value={endDate}
            onChange={e => setEndDate(e.target.value)}
            className="w-full border p-2 rounded"
            required
          />
        </div>
        <button onClick={handleSearch} className="bg-blue-500 text-white px-4 py-2 rounded">
          Rechercher
        </button>
      </div>
      <table className="w-full border-collapse mt-4">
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

export default FactureSearch;