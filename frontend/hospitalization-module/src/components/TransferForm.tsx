import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
import jsPDF from 'jspdf';

interface TransferFormData {
  destinationServiceId: number | null;
  destinationHospital: string;
  reason: string;
}

interface Service {
  id: number;
  name: string;
}

const TransferForm: React.FC = () => {
  const navigate = useNavigate();
  const { hospitalizationId } = useParams<{ hospitalizationId: string }>();
  const [form, setForm] = useState<TransferFormData>({ destinationServiceId: null, destinationHospital: '', reason: '' });
  const [services, setServices] = useState<Service[]>([]);

  useEffect(() => {
    axios.get('/api/queue/services')
      .then(response => setServices(response.data))
      .catch(error => console.error('Error fetching services:', error));
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    axios.post(`/api/hospitalization/transfer/${hospitalizationId}`, form)
      .then(response => {
        const doc = new jsPDF();
        doc.text('Fiche de Transfert', 10, 10);
        doc.text(`Patient: ${response.data.patient.firstName} ${response.data.patient.lastName}`, 10, 20);
        doc.text(`Destination: ${form.destinationServiceId ? services.find(s => s.id === form.destinationServiceId)?.name : form.destinationHospital}`, 10, 30);
        doc.text(`Motif: ${form.reason}`, 10, 40);
        doc.save(`transfer_form_${hospitalizationId}.pdf`);
        navigate('/');
      })
      .catch(error => console.error('Error transferring patient:', error));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block">Service de Destination</label>
        <select
          value={form.destinationServiceId || 0}
          onChange={e => setForm({ ...form, destinationServiceId: parseInt(e.target.value) || null })}
          className="w-full border p-2 rounded"
        >
          <option value="0">Aucun</option>
          {services.map(service => (
            <option key={service.id} value={service.id}>{service.name}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="block">Hôpital de Destination</label>
        <input
          type="text"
          value={form.destinationHospital}
          onChange={e => setForm({ ...form, destinationHospital: e.target.value })}
          className="w-full border p-2 rounded"
        />
      </div>
      <div>
        <label className="block">Motif du Transfert</label>
        <textarea
          value={form.reason}
          onChange={e => setForm({ ...form, reason: e.target.value })}
          className="w-full border p-2 rounded"
          required
        />
      </div>
      <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
        Transférer
      </button>
    </form>
  );
};

export default TransferForm;