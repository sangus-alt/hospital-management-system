import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

interface Consultation {
  id: number;
  patient: { uniqueId: string; firstName: string; lastName: string };
  consultationType: string;
  startTime: string;
  patientStatus: string;
}

const ConsultationList: React.FC = () => {
  const [consultations, setConsultations] = useState<Consultation[]>([]);

  useEffect(() => {
    axios.get('/api/consultations')
      .then(response => setConsultations(response.data))
      .catch(error => console.error('Error fetching consultations:', error));
  }, []);

  return (
    <div>
      <Link to="/search" className="bg-blue-500 text-white px-4 py-2 rounded mb-4 inline-block">
        Rechercher un Patient
      </Link>
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gray-200">
            <th className="border p-2">ID Patient</th>
            <th className="border p-2">Nom Patient</th>
            <th className="border p-2">Type Consultation</th>
            <th className="border p-2">Date</th>
            <th className="border p-2">Statut</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {consultations.map(consultation => (
            <tr key={consultation.id}>
              <td className="border p-2">{consultation.patient.uniqueId}</td>
              <td className="border p-2">{consultation.patient.lastName} {consultation.patient.firstName}</td>
              <td className="border p-2">{consultation.consultationType}</td>
              <td className="border p-2">{consultation.startTime}</td>
              <td className="border p-2">{consultation.patientStatus}</td>
              <td className="border p-2">
                <Link to={`/${consultation.id}`} className="text-blue-500 mr-2">Voir</Link>
                <Link to={`/edit/${consultation.id}`} className="text-green-500 mr-2">Modifier</Link>
                <button onClick={() => axios.delete(`/api/consultations/${consultation.id}`)} className="text-red-500">
                  Annuler
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ConsultationList;