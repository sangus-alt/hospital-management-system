import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import jsPDF from 'jspdf';

interface Consultation {
  patient: { uniqueId: string; firstName: string; lastName: string };
  consultationType: string;
  startTime: string;
  endTime: string;
  department: { name: string };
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

const ConsultationDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [consultation, setConsultation] = useState<Consultation | null>(null);

  useEffect(() => {
    axios.get(`/api/consultations/${id}`)
      .then(response => setConsultation(response.data))
      .catch(error => console.error('Error fetching consultation:', error));
  }, [id]);

  const generatePDF = () => {
    if (!consultation) return;
    const doc = new jsPDF();
    doc.text(`Dossier Médical - Consultation`, 10, 10);
    doc.text(`Patient: ${consultation.patient.uniqueId} - ${consultation.patient.lastName} ${consultation.patient.firstName}`, 10, 20);
    doc.text(`Type: ${consultation.consultationType}`, 10, 30);
    doc.text(`Date: ${consultation.startTime}`, 10, 40);
    doc.text(`Service: ${consultation.department.name}`, 10, 50);
    doc.text(`Médecin: ${consultation.doctorName}`, 10, 60);
    doc.text(`Statut: ${consultation.patientStatus}`, 10, 70);
    doc.text(`Document Clinique: ${JSON.stringify(consultation.clinicalDocument)}`, 10, 80);
    doc.save(`consultation_${consultation.patient.uniqueId}.pdf`);
  };

  if (!consultation) return <div>Chargement...</div>;

  return (
    <div className="space-y-4">
      <h3 className="text-xl font-bold">Détails de la Consultation</h3>
      <p><strong>ID Patient:</strong> {consultation.patient.uniqueId}</p>
      <p><strong>Nom Patient:</strong> {consultation.patient.lastName} {consultation.patient.firstName}</p>
      <p><strong>Type:</strong> {consultation.consultationType}</p>
      <p><strong>Date Début:</strong> {consultation.startTime}</p>
      <p><strong>Date Fin:</strong> {consultation.endTime}</p>
      <p><strong>Service:</strong> {consultation.department.name}</p>
      <p><strong>Médecin:</strong> {consultation.doctorName}</p>
      <p><strong>Accompagnateur:</strong> {consultation.accompanyingPersonName}</p>
      <p><strong>Téléphone Accompagnateur:</strong> {consultation.accompanyingPersonPhone}</p>
      <p><strong>Origine:</strong> {consultation.origin}</p>
      <p><strong>Statut:</strong> {consultation.patientStatus}</p>
      <p><strong>Document Clinique:</strong> {JSON.stringify(consultation.clinicalDocument)}</p>
      <button onClick={generatePDF} className="bg-green-500 text-white px-4 py-2 rounded">
        Imprimer Dossier
      </button>
    </div>
  );
};

export default ConsultationDetails;