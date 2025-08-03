import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

interface CashTransaction {
  cashRegister: { id: number };
  facture: { id: number };
  patient: { id: number };
  assurance: { id: number } | null;
  practitioner: { id: number } | null;
  amount: number;
  paymentMethod: string;
  transactionType: string;
}

interface CashRegister {
  id: number;
  name: string;
}

interface Facture {
  id: number;
  reference: string;
}

interface Patient {
  id: number;
  firstName: string;
  lastName: string;
}

interface Assurance {
  id: number;
  name: string;
}

interface User {
  id: number;
  username: string;
}

const CashTransactionForm: React.FC = () => {
  const navigate = useNavigate();
  const [transaction, setTransaction] = useState<CashTransaction>({
    cashRegister: { id: 0 },
    facture: { id: 0 },
    patient: { id: 0 },
    assurance: null,
    practitioner: null,
    amount: 0,
    paymentMethod: 'CASH',
    transactionType: 'PAYMENT'
  });
  const [registers, setRegisters] = useState<CashRegister[]>([]);
  const [factures, setFactures] = useState<Facture[]>([]);
  const [patients, setPatients] = useState<Patient[]>([]);
  const [assurances, setAssurances] = useState<Assurance[]>([]);
  const [practitioners, setPractitioners] = useState<User[]>([]);

  useEffect(() => {
    axios.get('/api/cash/registers')
      .then(response => setRegisters(response.data))
      .catch(error => console.error('Error fetching registers:', error));
    axios.get('/api/factures')
      .then(response => setFactures(response.data))
      .catch(error => console.error('Error fetching factures:', error));
    axios.get('/api/patients')
      .then(response => setPatients(response.data))
      .catch(error => console.error('Error fetching patients:', error));
    axios.get('/api/assurances')
      .then(response => setAssurances(response.data))
      .catch(error => console.error('Error fetching assurances:', error));
    axios.get('/api/users')
      .then(response => setPractitioners(response.data.filter((u: User) => u.roles.includes('doctor') || u.roles.includes('radiologist') || u.roles.includes('lab_technician')))
      .catch(error => console.error('Error fetching practitioners:', error));
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    axios.post('/api/cash/transaction', transaction)
      .then(() => navigate('/'))
      .catch(error => console.error('Error saving transaction:', error));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block">Caisse</label>
        <select
          value={transaction.cashRegister.id}
          onChange={e => setTransaction({ ...transaction, cashRegister: { id: parseInt(e.target.value) } })}
          className="w-full border p-2 rounded"
          required
        >
          <option value="0">Sélectionner</option>
          {registers.map(register => (
            <option key={register.id} value={register.id}>{register.name}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="block">Facture</label>
        <select
          value={transaction.facture.id}
          onChange={e => setTransaction({ ...transaction, facture: { id: parseInt(e.target.value) } })}
          className="w-full border p-2 rounded"
          required
        >
          <option value="0">Sélectionner</option>
          {factures.map(facture => (
            <option key={facture.id} value={facture.id}>{facture.reference}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="block">Patient</label>
        <select
          value={transaction.patient.id}
          onChange={e => setTransaction({ ...transaction, patient: { id: parseInt(e.target.value) } })}
          className="w-full border p-2 rounded"
          required
        >
          <option value="0">Sélectionner</option>
          {patients.map(patient => (
            <option key={patient.id} value={patient.id}>{patient.firstName} {patient.lastName}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="block">Assurance</label>
        <select
          value={transaction.assurance?.id || 0}
          onChange={e => setTransaction({ ...transaction, assurance: e.target.value === '0' ? null : { id: parseInt(e.target.value) } })}
          className="w-full border p-2 rounded"
        >
          <option value="0">Aucune</option>
          {assurances.map(assurance => (
            <option key={assurance.id} value={assurance.id}>{assurance.name}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="block">Praticien</label>
        <select
          value={transaction.practitioner?.id || 0}
          onChange={e => setTransaction({ ...transaction, practitioner: e.target.value === '0' ? null : { id: parseInt(e.target.value) } })}
          className="w-full border p-2 rounded"
        >
          <option value="0">Aucun</option>
          {practitioners.map(practitioner => (
            <option key={practitioner.id} value={practitioner.id}>{practitioner.username}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="block">Montant</label>
        <input
          type="number"
          value={transaction.amount}
          onChange={e => setTransaction({ ...transaction, amount: parseFloat(e.target.value) })}
          className="w-full border p-2 rounded"
          required
        />
      </div>
      <div>
        <label className="block">Mode de Paiement</label>
        <select
          value={transaction.paymentMethod}
          onChange={e => setTransaction({ ...transaction, paymentMethod: e.target.value })}
          className="w-full border p-2 rounded"
          required
        >
          <option value="CASH">Espèces</option>
          <option value="CARD">Carte</option>
          <option value="MOBILE">Paiement Mobile</option>
        </select>
      </div>
      <div>
        <label className="block">Type de Transaction</label>
        <select
          value={transaction.transactionType}
          onChange={e => setTransaction({ ...transaction, transactionType: e.target.value })}
          className="w-full border p-2 rounded"
          required
        >
          <option value="PAYMENT">Paiement</option>
          <option value="REFUND">Remboursement</option>
        </select>
      </div>
      <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
        Enregistrer Transaction
      </button>
    </form>
  );
};

export default CashTransactionForm;