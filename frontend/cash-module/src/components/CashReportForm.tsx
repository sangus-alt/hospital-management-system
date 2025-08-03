import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import jsPDF from 'jspdf';
import * as XLSX from 'xlsx';

interface CashRegister {
  id: number;
  name: string;
  service: { name: string };
}

interface CashTransaction {
  id: number;
  cashRegister: { id: number; name: string };
  facture: { reference: string };
  patient: { firstName: string; lastName: string };
  assurance: { name: string; numero: string } | null;
  practitioner: { username: string } | null;
  amount: number;
  patientAmount: number;
  assuranceAmount: number;
  paymentMethod: string;
  transactionType: string;
  createdAt: string;
}

const CashReportForm: React.FC = () => {
  const navigate = useNavigate();
  const [selectedRegisters, setSelectedRegisters] = useState<number[]>([]);
  const [registers, setRegisters] = useState<CashRegister[]>([]);
  const [generatedBy, setGeneratedBy] = useState('');
  const [transactions, setTransactions] = useState<CashTransaction[]>([]);

  useEffect(() => {
    axios.get('/api/cash/registers')
      .then(response => setRegisters(response.data))
      .catch(error => console.error('Error fetching registers:', error));
    axios.get('/api/cash/transactions')
      .then(response => setTransactions(response.data))
      .catch(error => console.error('Error fetching transactions:', error));
  }, []);

  const handleRegisterToggle = (registerId: number) => {
    setSelectedRegisters(prev =>
      prev.includes(registerId)
        ? prev.filter(id => id !== registerId)
        : [...prev, registerId]
    );
  };

  const generatePDF = (reportId: number) => {
    const doc = new jsPDF();
    doc.text('Rapport de Caisse', 10, 10);
    doc.text(`Généré par: ${generatedBy}`, 10, 20);
    doc.text(`Date: ${new Date().toLocaleString()}`, 10, 30);
    doc.text('Structure: Hôpital Général', 10, 40);
    let y = 50;
    selectedRegisters.forEach(registerId => {
      const register = registers.find(r => r.id === registerId);
      doc.text(`Caisse: ${register?.name} (${register?.service.name})`, 10, y);
      y += 10;
      transactions
        .filter(t => t.cashRegister.id === registerId)
        .forEach(t => {
          doc.text(
            `${t.facture.reference} | ${t.patient.firstName} ${t.patient.lastName} | ${t.assurance?.name || 'Aucune'} (${t.assurance?.numero || '-'}) | ${t.practitioner?.username || 'Aucun'} | ${t.amount} | ${t.patientAmount} | ${t.assuranceAmount} | ${t.paymentMethod} | ${t.transactionType}`,
            10,
            y
          );
          y += 10;
        });
    });
    const total = transactions
      .filter(t => selectedRegisters.includes(t.cashRegister.id))
      .reduce((sum, t) => sum + t.amount, 0);
    doc.text(`Total: ${total}`, 10, y);
    doc.save(`cash_report_${reportId}.pdf`);
  };

  const generateExcel = (reportId: number) => {
    const data = transactions
      .filter(t => selectedRegisters.includes(t.cashRegister.id))
      .map(t => ({
        Facture: t.facture.reference,
        Patient: `${t.patient.firstName} ${t.patient.lastName}`,
        Assurance: t.assurance?.name || 'Aucune',
        'Numéro Assurance': t.assurance?.numero || '-',
        Praticien: t.practitioner?.username || 'Aucun',
        Montant: t.amount,
        'Montant Patient': t.patientAmount,
        'Montant Assurance': t.assuranceAmount,
        'Mode de Paiement': t.paymentMethod,
        Type: t.transactionType,
        Date: t.createdAt
      }));
    const total = transactions
      .filter(t => selectedRegisters.includes(t.cashRegister.id))
      .reduce((sum, t) => sum + t.amount, 0);
    data.push({ Facture: 'Total', Montant: total });

    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Rapport');
    XLSX.write_file(wb, `cash_report_${reportId}.xlsx`);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    axios.post('/api/cash/report', selectedRegisters, { params: { generatedBy } })
      .then(response => {
        generatePDF(response.data.id);
        generateExcel(response.data.id);
        navigate('/');
      })
      .catch(error => console.error('Error generating report:', error));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block">Caisses</label>
        {registers.map(register => (
          <div key={register.id}>
            <input
              type="checkbox"
              checked={selectedRegisters.includes(register.id)}
              onChange={() => handleRegisterToggle(register.id)}
            />
            <label className="ml-2">{register.name} ({register.service.name})</label>
          </div>
        ))}
      </div>
      <div>
        <label className="block">Généré par</label>
        <input
          type="text"
          value={generatedBy}
          onChange={e => setGeneratedBy(e.target.value)}
          className="w-full border p-2 rounded"
          required
        />
      </div>
      <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
        Générer Rapport
      </button>
    </form>
  );
};

export default CashReportForm;