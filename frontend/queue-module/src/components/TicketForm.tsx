import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

interface QueueTicket {
  patient: { id: number };
  service: { id: number };
  priority: string;
}

interface Patient {
  id: number;
  firstName: string;
  lastName: string;
}

interface Service {
  id: number;
  name: string;
}

const TicketForm: React.FC = () => {
  const navigate = useNavigate();
  const [ticket, setTicket] = useState<QueueTicket>({
    patient: { id: 0 },
    service: { id: 0 },
    priority: 'NORMAL'
  });
  const [patients, setPatients] = useState<Patient[]>([]);
  const [services, setServices] = useState<Service[]>([]);

  useEffect(() => {
    axios.get('/api/patients')
      .then(response => setPatients(response.data))
      .catch(error => console.error('Error fetching patients:', error));
    axios.get('/api/queue/services')
      .then(response => setServices(response.data))
      .catch(error => console.error('Error fetching services:', error));
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    axios.post('/api/queue/ticket', ticket)
      .then(() => navigate('/'))
      .catch(error => console.error('Error saving ticket:', error));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block">Patient</label>
        <select
          value={ticket.patient.id}
          onChange={e => setTicket({ ...ticket, patient: { id: parseInt(e.target.value) } })}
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
        <label className="block">Service</label>
        <select
          value={ticket.service.id}
          onChange={e => setTicket({ ...ticket, service: { id: parseInt(e.target.value) } })}
          className="w-full border p-2 rounded"
          required
        >
          <option value="0">Sélectionner</option>
          {services.map(service => (
            <option key={service.id} value={service.id}>{service.name}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="block">Priorité</label>
        <select
          value={ticket.priority}
          onChange={e => setTicket({ ...ticket, priority: e.target.value })}
          className="w-full border p-2 rounded"
          required
        >
          <option value="NORMAL">Normale</option>
          <option value="URGENT">Urgente</option>
        </select>
      </div>
      <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
        Créer Ticket
      </button>
    </form>
  );
};

export default TicketForm;