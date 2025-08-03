import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import jsPDF from 'jspdf';

interface DeathCertificateData {
  hospitalization: { id: number };
  deathDate: string;
  cause: string;
}

interface Hospitalization {
  id: number;
  patient: { firstName: string; lastName: string };
}

const DeathCertificateForm: React.FC = () => {
  const navigate = useNavigate();
  const [certificate, setCertificate] = useState<DeathCertificateData>({ hospitalization: { id: 0 }, deathDate: '', cause: '' });
  const [hospitalizations, setHospitalizations] = useState<Hospitalization[]>([]);

  useEffect(() => {
    axios.get('/api/hospitalization/hospitalizations')
      .then(response => setHospitalizations(response.data))
      .catch(error => console.error('Error fetching hospitalizations:', error));
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    axios.post('/api/hospitalization/death-certificate', certificate)
      .then(response => {
        const doc = new jsPDF();
        doc.text('Certificat de Décès', 10, 10);
        doc.text(`Patient: ${hospitalizations.find(h => h.id === certificate.hospitalization.id)?.patient.firstName} ${hospitalizations.find(h => h.id === certificate.hospitalization.id)?.patient.lastName}`, 10, 20);
        doc.text(`Date de Décès: ${new Date(certificate.deathDate).toLocaleString()}`, 10, 30);
        doc.text(`Cause: ${certificate.cause}`, 10, 40);
        doc.save(`death_certificate_${response.data.id}.pdf`);
        navigate('/');
      })
      .catch(error => console.error('Error creating death certificate:', error));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block">Hospitalisation</label>
        <select
          value={certificate.hospitalization.id}
          onChange={e => setCertificate({ ...certificate, hospitalization: { id: parseInt(e.target.value) } })}
          className="w-full border p-2 rounded"
          required
        >
          <option value="0">Sélectionner</option>
          {hospitalizations.map(h => (
            <option key={h.id} value={h.id}>{h.patient.firstName} {h.patient.lastName}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="block">Date de Décès</label>
        <input
          type="datetime-local"
          value={certificate.deathDate}
          onChange={e => setCertificate({ ...certificate, deathDate: e.target.value })}
          className="w-full border p-2 rounded"
          required
        />
      </div>
      <div>
        <label className="block">Cause du Décès</label>
        <textarea
          value={certificate.cause}
          onChange={e => setCertificate({ ...certificate, cause: e.target.value })}
          className="w-full border p-2 rounded"
          required
        />
      </div>
      <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
        Créer Certificat
      </button>
    </form>
  );
};

export default DeathCertificateForm;