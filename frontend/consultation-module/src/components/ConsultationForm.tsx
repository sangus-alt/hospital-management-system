import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import jsPDF from 'jspdf';

interface Consultation {
  patient: { id: number };
  consultationType: string;
  startTime: string;
  endTime: string;
  department: { id: number };
  doctorName: string;
  accompanyingPersonName: string;
  accompanyingPersonPhone: string;
  origin: string;
  patientStatus: string;
  clinicalDocument: {
    weight?: number;
    temperature?: number;
    height?: number;
    bloodPressure?: string;
    heartRate?: number;
    notes?: string;
  };
}

const consultationTypes = ['Générale', 'Spécialisée', 'Urgence', 'Pédiatrique', 'Maternité'];
const origins = ['Domicile', 'Hôpital', 'Clinique', 'Autre'];
const patientStatuses = ['Stable', 'Critique', 'En observation', 'Guéri'];
const departments = [
  { id: 1, name: 'Cardiology' },
  { id: 2, name: 'Neurology' },
  { id: 3, name: 'Orthopedics' },
  { id: 4, name: 'Pediatrics' },
  { id: 5, name: 'Maternity' }
];

const ConsultationForm: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [consultation, setConsultation] = useState<Consultation>({
    patient: { id: 0 },
    consultationType: '',
    startTime: new Date().toISOString(),
    endTime: '',
    department: { id: 0 },
    doctorName: '',
    accompanyingPersonName: '',
    accompanyingPersonPhone: '',
    origin: '',
    patientStatus: '',
    clinicalDocument: {}
  });

  useEffect(() => {
    if (id) {
      axios.get(`/api/consultations/${id}`)
        .then(response => setConsultation(response.data))
        .catch(error => console.error('Error fetching consultation:', error));
    }
  }, [id]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const request = id
      ? axios.put(`/api/consultations/${id}`, consultation)
      : axios.post('/api/consultations', consultation);
    
    request
      .then(() => navigate('/'))
      .catch(error => console.error('Error saving consultation:', error));
  };

  const generatePDF = () => {
    const doc = new jsPDF();
    doc.text(`Fiche de Consultation`, 10, 10);
    doc.text(`Patient ID: ${consultation.patient.id}`, 10, 20);
    doc.text(`Type: ${consultation.consultationType}`, 10, 30);
    doc.text(`Date: ${consultation.startTime}`, 10, 40);
    doc.text(`Médecin: ${consultation.doctorName}`, 10, 50);
    doc.text(`Statut: ${consultation.patientStatus}`, 10, 60);
    doc.text(`Document Clinique: ${JSON.stringify(consultation.clinicalDocument)}`, 10, 70);
    doc.save(`consultation_${consultation.patient.id}.pdf`);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block">Patient ID</label>
        <input
          type="number"
          value={consultation.patient.id}
          onChange={e => setConsultation({ ...consultation, patient: { id: parseInt(e.target.value) } })}
          className="w-full border p-2 rounded"
          required
        />
      </div>
      <div>
        <label className="block">Type de Consultation</label>
        <select
          value={consultation.consultationType}
          onChange={e => setConsultation({ ...consultation, consultationType: e.target.value })}
          className="w-full border p-2 rounded"
          required
        >
          <option value="">Sélectionner</option>
          {consultationTypes.map(type => (
            <option key={type} value={type}>{type}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="block">Date et Heure Début</label>
        <DatePicker
          selected={new Date(consultation.startTime)}
          onChange={date => setConsultation({ ...consultation, startTime: date?.toISOString() || '' })}
          showTimeSelect
          dateFormat="Pp"
          className="w-full border p-2 rounded"
        />
      </div>
      <div>
        <label className="block">Date et Heure Fin</label>
        <DatePicker
          selected={consultation.endTime ? new Date(consultation.endTime) : null}
          onChange={date => setConsultation({ ...consultation, endTime: date?.toISOString() || '' })}
          showTimeSelect
          dateFormat="Pp"
          className="w-full border p-2 rounded"
        />
      </div>
      <div>
        <label className="block">Service</label>
        <select
          value={consultation.department.id}
          onChange={e => setConsultation({ ...consultation, department: { id: parseInt(e.target.value) } })}
          className="w-full border p-2 rounded"
        >
          <option value="">Sélectionner</option>
          {departments.map(dept => (
            <option key={dept.id} value={dept.id}>{dept.name}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="block">Médecin</label>
        <input
          type="text"
          value={consultation.doctorName}
          onChange={e => setConsultation({ ...consultation, doctorName: e.target.value })}
          className="w-full border p-2 rounded"
        />
      </div>
      <div>
        <label className="block">Accompagnateur (Nom)</label>
        <input
          type="text"
          value={consultation.accompanyingPersonName}
          onChange={e => setConsultation({ ...consultation, accompanyingPersonName: e.target.value })}
          className="w-full border p-2 rounded"
        />
      </div>
      <div>
        <label className="block">Accompagnateur (Téléphone)</label>
        <input
          type="tel"
          value={consultation.accompanyingPersonPhone}
          onChange={e => setConsultation({ ...consultation, accompanyingPersonPhone: e.target.value })}
          className="w-full border p-2 rounded"
        />
      </div>
      <div>
        <label className="block">Origine</label>
        <select
          value={consultation.origin}
          onChange={e => setConsultation({ ...consultation, origin: e.target.value })}
          className="w-full border p-2 rounded"
        >
          <option value="">Sélectionner</option>
          {origins.map(origin => (
            <option key={origin} value={origin}>{origin}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="block">Évolution du Patient</label>
        <select
          value={consultation.patientStatus}
          onChange={e => setConsultation({ ...consultation, patientStatus: e.target.value })}
          className="w-full border p-2 rounded"
        >
          <option value="">Sélectionner</option>
          {patientStatuses.map(status => (
            <option key={status} value={status}>{status}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="block">Document Clinique</label>
        <input
          type="number"
          placeholder="Poids (kg)"
          onChange={e => setConsultation({ ...consultation, clinicalDocument: { ...consultation.clinicalDocument, weight: parseFloat(e.target.value) } })}
          className="w-full border p-2 rounded mb-2"
        />
        <input
          type="number"
          placeholder="Température (°C)"
          onChange={e => setConsultation({ ...consultation, clinicalDocument: { ...consultation.clinicalDocument, temperature: parseFloat(e.target.value) } })}
          className="w-full border p-2 rounded mb-2"
        />
        <input
          type="number"
          placeholder="Taille (cm)"
          onChange={e => setConsultation({ ...consultation, clinicalDocument: { ...consultation.clinicalDocument, height: parseFloat(e.target.value) } })}
          className="w-full border p-2 rounded mb-2"
        />
        <input
          type="text"
          placeholder="Tension artérielle"
          onChange={e => setConsultation({ ...consultation, clinicalDocument: { ...consultation.clinicalDocument, bloodPressure: e.target.value } })}
          className="w-full border p-2 rounded mb-2"
        />
        <input
          type="number"
          placeholder="Fréquence cardiaque"
          onChange={e => setConsultation({ ...consultation, clinicalDocument: { ...consultation.clinicalDocument, heartRate: parseFloat(e.target.value) } })}
          className="w-full border p-2 rounded mb-2"
        />
        <textarea
          placeholder="Notes cliniques"
          onChange={e => setConsultation({ ...consultation, clinicalDocument: { ...consultation.clinicalDocument, notes: e.target.value } })}
          className="w-full border p-2 rounded"
        />
      </div>
      <div className="space-x-2">
        <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
          {id ? 'Modifier' : 'Enregistrer'} Consultation
        </button>
        <button type="button" onClick={generatePDF} className="bg-green-500 text-white px-4 py-2 rounded">
          Imprimer Fiche
        </button>
        <button type="button" onClick={() => navigate('/')} className="bg-gray-500 text-white px-4 py-2 rounded">
          Annuler
        </button>
      </div>
    </form>
  );
};

export default ConsultationForm;