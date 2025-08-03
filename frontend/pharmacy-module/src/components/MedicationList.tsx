import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import SockJS from 'sockjs-client';
import Stomp from 'stompjs';

interface Medication {
  id: number;
  code: string;
  name: string;
  stock: number;
  lots: MedicationLot[];
}

interface MedicationLot {
  id: number;
  lotNumber: string;
  quantity: number;
  expirationDate: string;
}

const MedicationList: React.FC = () => {
  const [medications, setMedications] = useState<Medication[]>([]);
  const [lowStockThreshold, setLowStockThreshold] = useState(10);
  const [expiringThreshold, setExpiringThreshold] = useState(new Date().toISOString().split('T')[0]);

  useEffect(() => {
    axios.get('/api/pharmacy/medications')
      .then(response => setMedications(response.data))
      .catch(error => console.error('Error fetching medications:', error));

    const socket = new SockJS('/ws');
    const stompClient = Stomp.over(socket);
    stompClient.connect({}, () => {
      stompClient.subscribe('/topic/pharmacy-updates', message => {
        const updatedItem = JSON.parse(message.body);
        setMedications(prev => prev.map(m => m.id === updatedItem.medication?.id ? { ...m, stock: m.stock + updatedItem.quantity } : m));
      });
    });

    return () => {
      stompClient.disconnect();
    };
  }, []);

  const checkLowStock = () => {
    axios.get(`/api/pharmacy/low-stock?threshold=${lowStockThreshold}`)
      .then(response => setMedications(response.data))
      .catch(error => console.error('Error fetching low stock:', error));
  };

  const checkExpiringLots = () => {
    axios.get(`/api/pharmacy/expiring-lots?threshold=${expiringThreshold}`)
      .then(response => {
        const expiringLots = response.data;
        setMedications(prev => prev.map(m => ({
          ...m,
          lots: expiringLots.filter((l: MedicationLot) => l.medication.id === m.id)
        })));
      })
      .catch(error => console.error('Error fetching expiring lots:', error));
  };

  return (
    <div>
      <Link to="/medication/add" className="bg-blue-500 text-white px-4 py-2 rounded mb-4 inline-block">
        Ajouter un Médicament
      </Link>
      <Link to="/dispense" className="bg-blue-500 text-white px-4 py-2 rounded mb-4 inline-block ml-2">
        Dispenser
      </Link>
      <Link to="/drug-interaction" className="bg-blue-500 text-white px-4 py-2 rounded mb-4 inline-block ml-2">
        Ajouter Interaction
      </Link>
      <div className="mb-4">
        <label>Seuil de Stock Faible:</label>
        <input
          type="number"
          value={lowStockThreshold}
          onChange={e => setLowStockThreshold(parseInt(e.target.value))}
          className="border p-2 rounded ml-2"
        />
        <button onClick={checkLowStock} className="bg-blue-500 text-white px-4 py-2 rounded ml-2">
          Vérifier
        </button>
      </div>
      <div className="mb-4">
        <label>Date d’Expiration:</label>
        <input
          type="date"
          value={expiringThreshold}
          onChange={e => setExpiringThreshold(e.target.value)}
          className="border p-2 rounded ml-2"
        />
        <button onClick={checkExpiringLots} className="bg-blue-500 text-white px-4 py-2 rounded ml-2">
          Vérifier
        </button>
      </div>
      <table className="w-full border-collapse border">
        <thead>
          <tr>
            <th className="border p-2">Code</th>
            <th className="border p-2">Nom</th>
            <th className="border p-2">Stock</th>
            <th className="border p- dispelots">Lots</th>
          </tr>
        </thead>
        <tbody>
          {medications.map(med => (
            <tr key={med.id}>
              <td className="border p-2">{med.code}</td>
              <td className="border p-2">{med.name}</td>
              <td className="border p-2">{med.stock}</td>
              <td className="border p-2">
                {med.lots.map(lot => (
                  <div key={lot.id}>
                    {lot.lotNumber}: {lot.quantity} (Exp: {lot.expirationDate})
                  </div>
                ))}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default MedicationList;