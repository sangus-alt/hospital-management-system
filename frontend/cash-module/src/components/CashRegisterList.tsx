import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import SockJS from 'sockjs-client';
import Stomp from 'stompjs';

interface CashRegister {
  id: number;
  name: string;
  service: { name: string };
  cashier: { username: string } | null;
  status: string;
}

interface CashTransaction {
  id: number;
  cashRegister: { id: number };
  facture: { id: number; reference: string };
  patient: { firstName: string; lastName: string };
  assurance: { name: string; numero: string } | null;
  practitioner: { username: string } | null;
  amount: number;
  patientAmount: number;
  assuranceAmount: number;
  paymentMethod: string;
  transactionType: string;
}

const CashRegisterList: React.FC = () => {
  const [registers, setRegisters] = useState<CashRegister[]>([]);
  const [transactions, setTransactions] = useState<CashTransaction[]>([]);

  useEffect(() => {
    axios.get('/api/cash/registers')
      .then(response => setRegisters(response.data))
      .catch(error => console.error('Error fetching registers:', error));

    axios.get('/api/cash/transactions')
      .then(response => setTransactions(response.data))
      .catch(error => console.error('Error fetching transactions:', error));

    // Setup WebSocket
    const socket = new SockJS('/ws');
    const stompClient = Stomp.over(socket);
    stompClient.connect({}, () => {
      stompClient.subscribe('/topic/cash-updates', message => {
        const transaction = JSON.parse(message.body);
        setTransactions(prev => [...prev.filter(t => t.id !== transaction.id), transaction]);
      });
    });

    return () => {
      stompClient.disconnect();
    };
  }, []);

  const closeRegister = (registerId: number) => {
    axios.put(`/api/cash/register/${registerId}/close`)
      .then(response => setRegisters(prev => [...prev.filter(r => r.id !== registerId), response.data]))
      .catch(error => console.error('Error closing register:', error));
  };

  return (
    <div>
      <Link to="/register/add" className="bg-blue-500 text-white px-4 py-2 rounded mb-4 inline-block">
        Créer une Caisse
      </Link>
      <Link to="/transaction/add" className="bg-blue-500 text-white px-4 py-2 rounded mb-4 inline-block ml-2">
        Enregistrer une Transaction
      </Link>
      <Link to="/report/generate" className="bg-blue-500 text-white px-4 py-2 rounded mb-4 inline-block ml-2">
        Générer un Rapport
      </Link>
      {registers.map(register => (
        <div key={register.id} className="mb-8">
          <h3 className="text-xl font-bold">{register.name} ({register.service.name})</h3>
          <p>Caissier: {register.cashier?.username || 'Aucun'}</p>
          <p>Statut: {register.status}</p>
          {register.status === 'OPEN' && (
            <button
              onClick={() => closeRegister(register.id)}
              className="bg-red-500 text-white px-4 py-2 rounded mb-2"
            >
              Clôturer la Caisse
            </button>
          )}
          <h4 className="text-lg font-bold mt-4">Transactions</h4>
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-200">
                <th className="border p-2">Facture</th>
                <th className="border p-2">Patient</th>
                <th className="border p-2">Assurance</th>
                <th className="border p-2">Praticien</th>
                <th className="border p-2">Montant</th>
                <th className="border p-2">Patient Payé</th>
                <th className="border p-2">Assurance Payé</th>
                <th className="border p-2">Mode de Paiement</th>
                <th className="border p-2">Type</th>
              </tr>
            </thead>
            <tbody>
              {transactions
                .filter(t => t.cashRegister.id === register.id)
                .map(transaction => (
                  <tr key={transaction.id}>
                    <td className="border p-2">{transaction.facture.reference}</td>
                    <td className="border p-2">{transaction.patient.firstName} {transaction.patient.lastName}</td>
                    <td className="border p-2">{transaction.assurance?.name || 'Aucune'} ({transaction.assurance?.numero || '-'})</td>
                    <td className="border p-2">{transaction.practitioner?.username || 'Aucun'}</td>
                    <td className="border p-2">{transaction.amount}</td>
                    <td className="border p-2">{transaction.patientAmount}</td>
                    <td className="border p-2">{transaction.assuranceAmount}</td>
                    <td className="border p-2">{transaction.paymentMethod}</td>
                    <td className="border p-2">{transaction.transactionType}</td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      ))}
    </div>
  );
};

export default CashRegisterList;