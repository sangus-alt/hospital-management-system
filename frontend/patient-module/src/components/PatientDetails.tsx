import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';

interface Patient {
  uniqueId: string;
  firstName: string;
  lastName: string;
  gender: string;
  dateOfBirth: string;
  age: number;
  nationality: string;
  idType: string;
  idNumber: string;
  address: string;
  phone: string;
  email: string;
  emergencyContactPhone: string;
  photoPath?: string;
}

const PatientDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [patient, setPatient] = useState<Patient | null>(null);

  useEffect(() => {
    axios.get(`/api/patients/${id}`)
      .then(response => setPatient(response.data))
      .catch(error => console.error('Error fetching patient:', error));
  }, [id]);

  if (!patient) return <div>Chargement...</div>;

  return (
    <div className="space-y-4">
      <h3 className="text-xl font-bold">Détails du Patient</h3>
      <p><strong>ID Unique:</strong> {patient.uniqueId}</p>
      <p><strong>Nom:</strong> {patient.lastName}</p>
      <p><strong>Prénom:</strong> {patient.firstName}</p>
      <p><strong>Sexe:</strong> {patient.gender}</p>
      <p><strong>Âge:</strong> {patient.age}</p>
      <p><strong>Date de naissance:</strong> {patient.dateOfBirth}</p>
      <p><strong>Nationalité:</strong> {patient.nationality}</p>
      <p><strong>Type de pièce:</strong> {patient.idType}</p>
      <p><strong>Numéro de pièce:</strong> {patient.idNumber}</p>
      <p><strong>Adresse:</strong> {patient.address}</p>
      <p><strong>Téléphone:</strong> {patient.phone}</p>
      <p><strong>Email:</strong> {patient.email}</p>
      <p><strong>Contact d'urgence:</strong> {patient.emergencyContactPhone}</p>
      {patient.photoPath && <img src={`/uploads/${patient.photoPath}`} alt="Patient" className="w-32 h-32 object-cover" />}
    </div>
  );
};

export default PatientDetails;