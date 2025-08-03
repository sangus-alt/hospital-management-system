import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
import jsPDF from 'jspdf';

interface ReleaseFormData {
  reason: string;
}

const ReleaseForm: React.FC = () => {
  const navigate = useNavigate();
  const { hospitalizationId } = useParams<{ hospitalizationId: string }>();
  const [form, setForm] = useState<ReleaseFormData>({ reason: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    axios.post(`/api/hospitalization/release-form`, { hospitalization: { id: parseInt(hospitalizationId!) }, ...form })
      .then(response => {
        const doc = new jsPDF();
        doc.text('Fiche de Décharge', 10, 10);
        doc.text(`Motif: ${form.reason}`, 10, 20);
        doc.save(`release_form_${response.data.id}.pdf`);
        navigate('/');
      })
      .catch(error => console.error('Error creating release form:', error));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block">Motif de Décharge</label>
        <textarea
          value={form.reason}
          onChange={e => setForm({ ...form, reason: e.target.value })}
          className="w-full border p-2 rounded"
          required
        />
      </div>
      <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
        Créer Fiche de Décharge
      </button>
    </form>
  );
};

export default ReleaseForm;