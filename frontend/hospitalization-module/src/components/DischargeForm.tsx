import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
import jsPDF from 'jspdf';

interface DischargeFormData {
  dischargeReason: string;
}

const DischargeForm: React.FC = () => {
  const navigate = useNavigate();
  const { hospitalizationId } = useParams<{ hospitalizationId: string }>();
  const [form, setForm] = useState<DischargeFormData>({ dischargeReason: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    axios.post(`/api/hospitalization/discharge/${hospitalizationId}`, form)
      .then(response => {
        const doc = new jsPDF();
        doc.text('Fiche de Sortie', 10, 10);
        doc.text(`Patient: ${response.data.patient.firstName} ${response.data.patient.lastName}`, 10, 20);
        doc.text(`Date de Sortie: ${new Date(response.data.dischargeDate).toLocaleString()}`, 10, 30);
        doc.text(`Motif: ${form.dischargeReason}`, 10, 40);
        doc.save(`discharge_form_${hospitalizationId}.pdf`);
        navigate('/');
      })
      .catch(error => console.error('Error discharging patient:', error));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block">Motif de Sortie</label>
        <textarea
          value={form.dischargeReason}
          onChange={e => setForm({ ...form, dischargeReason: e.target.value })}
          className="w-full border p-2 rounded"
          required
        />
      </div>
      <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
        Sortir
      </button>
    </form>
  );
};

export default DischargeForm;