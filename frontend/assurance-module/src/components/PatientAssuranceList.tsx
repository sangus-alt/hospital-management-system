import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';

interface PatientAssurance {
  id: number;
  assurance: { name: string };
  assuranceNumber: string;
  ticketModerateur: { prestationType: string; patientPercentage: number };
  isActive: boolean;
}

const PatientAssuranceList: React.FC = () => {
  const { patientId } = useParams<{ patientId: string }>();
  const [patientAssurances, setPatientAssurances] = useState<PatientAssurance[]>([]);

  useEffect(() => {
    axios.get(`/api/assurances/patient/${patientId}`)
      .then(response => setPatientAssurances(response.data))
      .catch(error => console.error('Error fetching patient assurances:', error));
  }, [patientId]);

  return (
    <div>
      <h3 className="text-xl font-bold">Assurances du Patient</h3>
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gray-200">
            <th className="border p-2">Assurance</th>
            <th className="border p-2">Numéro</th>
            <th className="border p-2">Ticket Modérateur</th>
            <th className="border p-2">Pourcentage Patient</th>
            <th className="border p-2">Statut</th>
          </tr>
        </thead>
        <tbody>
          {patientAssurances.map(pa => (
            <tr key={pa.id}>
              <td className="border p-2">{pa.assurance ? pa.assurance.name : 'Sans Assurance'}</td>
              <td className="border p-2">{pa.assuranceNumber}</td>
              <td className="border p-2">{pa.ticketModerateur ? pa.ticketModerateur.prestationType : 'N/A'}</td>
              <td className="border p-2">{pa.ticketModerateur ? pa.ticketModerateur.patientPercentage : '100'}%</td>
              <td className="border p-2">{pa.isActive ? 'Active' : 'Inactive'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PatientAssuranceList;