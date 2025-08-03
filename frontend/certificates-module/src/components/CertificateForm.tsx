import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import jsPDF from 'jspdf';

interface MedicalCertificate {
  patient: { id: number };
  certificateType: string;
  content: string;
  doctorId: number;
}

interface Patient {
  id: number;
  firstName: string;
  lastName: string;
}

const CertificateForm: React.FC = () => {
  const navigate = useNavigate();
  const [certificate, setCertificate] = useState<MedicalCertificate>({
    patient: { id: 0 },
    certificateType: 'GENERAL',
    content: '',
    doctorId: 1 // Example doctor ID
  });
  const [patients, setPatients] = useState<Patient[]>([]);

  useEffect(() => {
    axios.get('/api/patients')
      .then(response => setPatients(response.data))
      .catch(error => console.error('Error fetching patients:', error));
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    axios.post('/api/certificates/certificate', certificate)
      .then(response => {
        const doc = new jsPDF();
        doc.text('Certificat Médical', 10, 10);
        doc.text(`Patient: ${patients.find(p => p.id === certificate.patient.id)?.firstName} ${patients.find(p => p.id === certificate.patient.id)?.lastName}`, 10, 20);
        doc.text(`Type: ${certificate.certificateType}`, 10, 30);
        doc.text(`Contenu: ${certificate.content}`, 10, 40);
        doc.save(`certificate_${response.data.id}.pdf`);
        navigate('/');
      })
      .catch(error => console.error('Error creating certificate:', error));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block">Patient</label>
        <select
          value={certificate.patient.id}
          onChange={e => setCertificate({ ...certificate, patient: { id: parseInt(e.target.value) } })}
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
        <label className="block">Type de Certificat</label>
        <select
          value={certificate.certificateType}
          onChange={e => setCertificate({ ...certificate, certificateType: e.target.value })}
          className="w-full border p-2 rounded"
          required
        >
          <option value="GENERAL">Général</option>
          <option value="SICK_LEAVE">Arrêt de Travail</option>
          <option value="APTITUDE">Aptitude</option>
        </select>
      </div>
      <div>
        <label className="block">Contenu</label>
        <textarea
          value={certificate.content}
          onChange={e => setCertificate({ ...certificate, content: e.target.value })}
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

export default CertificateForm;