import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import jsPDF from 'jspdf';

interface BirthCertificateData {
  hospitalization: { id: number };
  childName: string;
  birthDate: string;
}

interface Hospitalization {
  id: number;
  patient: { firstName: string; lastName: string };
}

const BirthCertificateForm: React.FC = () => {
  const navigate = useNavigate();
  const [certificate, setCertificate] = useState<BirthCertificateData>({ hospitalization: { id: 0 }, childName: '', birthDate: '' });
  const [hospitalizations, setHospitalizations] = useState<Hospitalization[]>([]);

  useEffect(() => {
    axios.get('/api/hospitalization/hospitalizations')
      .then(response => setHospitalizations(response.data))
      .catch(error => console.error('Error fetching hospitalizations:', error));
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    axios.post('/api/hospitalization/birth-certificate', certificate)
      .then(response => {
        const doc = new jsPDF();
        doc.text('Certificat de Naissance', 10, 10);
        doc.text(`Enfant: ${certificate.childName}`, 10, 20);
        doc.text(`Date de Naissance: ${new Date(certificate.birthDate).toLocaleString()}`, 10, 30);
        doc.text(`Mère: ${hospitalizations.find(h => h.id === certificate.hospitalization.id)?.patient.firstName} ${hospitalizations.find(h => h.id === certificate.hospitalization.id)?.patient.lastName}`, 10, 40);
        doc.save(`birth_certificate_${response.data.id}.pdf`);
        navigate('/');
      })
      .catch(error => console.error('Error creating birth certificate:', error));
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
        <label className="block">Nom de l’Enfant</label>
        <input
          type="text"
          value={certificate.childName}
          onChange={e => setCertificate({ ...certificate, childName: e.target.value })}
          className="w-full border p-2 rounded"
          required
        />
      </div>
      <div>
        <label className="block">Date de Naissance</label>
        <input
          type="datetime-local"
          value={certificate.birthDate}
          onChange={e => setCertificate({ ...certificate, birthDate: e.target.value })}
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

export default BirthCertificateForm;