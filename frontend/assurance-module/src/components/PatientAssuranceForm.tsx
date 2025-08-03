import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

interface PatientAssurance {
  patient: { id: number };
  assurance: { id: number };
  assuranceNumber: string;
  ticketModerateur: { id: number };
  isActive: boolean;
}

interface Assurance {
  id: number;
  name: string;
}

interface TicketModerateur {
  id: number;
  prestationType: string;
}

const PatientAssuranceForm: React.FC = () => {
  const navigate = useNavigate();
  const [patientAssurance, setPatientAssurance] = useState<PatientAssurance>({
    patient: { id: 0 },
    assurance: { id: 0 },
    assuranceNumber: '',
    ticketModerateur: { id: 0 },
    isActive: true
  });
  const [assurances, setAssurances] = useState<Assurance[]>([]);
  const [ticketModerateurs, setTicketModerateurs] = useState<TicketModerateur[]>([]);

  useEffect(() => {
    axios.get('/api/assurances')
      .then(response => setAssurances(response.data))
      .catch(error => console.error('Error fetching assurances:', error));
  }, []);

  const handleAssuranceChange = (assuranceId: number) => {
    setPatientAssurance({ ...patientAssurance, assurance: { id: assuranceId } });
    if (assuranceId === 0) {
      setPatientAssurance({ ...patientAssurance, assurance: { id: 0 }, assuranceNumber: 'NO_ASSURANCE', ticketModerateur: { id: 0 }, isActive: false });
      setTicketModerateurs([]);
    } else {
      axios.get(`/api/assurances/${assuranceId}/ticket-moderateurs`)
        .then(response => setTicketModerateurs(response.data))
        .catch(error => console.error('Error fetching ticket moderateurs:', error));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    axios.post('/api/assurances/patient-assurance', patientAssurance)
      .then(() => navigate('/'))
      .catch(error => console.error('Error assigning assurance:', error));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block">ID Patient</label>
        <input
          type="number"
          value={patientAssurance.patient.id}
          onChange={e => setPatientAssurance({ ...patientAssurance, patient: { id: parseInt(e.target.value) } })}
          className="w-full border p-2 rounded"
          required
        />
      </div>
      <div>
        <label className="block">Assurance</label>
        <select
          value={patientAssurance.assurance.id}
          onChange={e => handleAssuranceChange(parseInt(e.target.value))}
          className="w-full border p-2 rounded"
        >
          <option value="0">Sans Assurance</option>
          {assurances.map(assurance => (
            <option key={assurance.id} value={assurance.id}>{assurance.name}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="block">Numéro d'Assurance</label>
        <input
          type="text"
          value={patientAssurance.assuranceNumber}
          onChange={e => setPatientAssurance({ ...patientAssurance, assuranceNumber: e.target.value })}
          className="w-full border p-2 rounded"
          disabled={!patientAssurance.isActive}
        />
      </div>
      <div>
        <label className="block">Ticket Modérateur</label>
        <select
          value={patientAssurance.ticketModerateur.id}
          onChange={e => setPatientAssurance({ ...patientAssurance, ticketModerateur: { id: parseInt(e.target.value) } })}
          className="w-full border p-2 rounded"
          disabled={!patientAssurance.isActive}
        >
          <option value="0">Sélectionner</option>
          {ticketModerateurs.map(tm => (
            <option key={tm.id} value={tm.id}>{tm.prestationType}</option>
          ))}
        </select>
      </div>
      <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
        Associer Assurance
      </button>
    </form>
  );
};

export default PatientAssuranceForm;