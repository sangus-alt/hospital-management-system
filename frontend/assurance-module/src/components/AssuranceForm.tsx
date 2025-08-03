import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

interface Assurance {
  name: string;
  description: string;
  ticketModerateurs: { prestationType: string; patientPercentage: number; assurancePercentage: number }[];
}

const AssuranceForm: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [assurance, setAssurance] = useState<Assurance>({
    name: '',
    description: '',
    ticketModerateurs: []
  });

  useEffect(() => {
    if (id) {
      axios.get(`/api/assurances/${id}`)
        .then(response => setAssurance({ ...response.data, ticketModerateurs: [] }))
        .catch(error => console.error('Error fetching assurance:', error));
      axios.get(`/api/assurances/${id}/ticket-moderateurs`)
        .then(response => setAssurance(prev => ({ ...prev, ticketModerateurs: response.data })))
        .catch(error => console.error('Error fetching ticket moderateurs:', error));
    }
  }, [id]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const request = id
      ? axios.put(`/api/assurances/${id}`, assurance)
      : axios.post('/api/assurances', assurance);
    
    request
      .then(() => navigate('/'))
      .catch(error => console.error('Error saving assurance:', error));
  };

  const addTicketModerateur = () => {
    setAssurance({
      ...assurance,
      ticketModerateurs: [...assurance.ticketModerateurs, { prestationType: '', patientPercentage: 0, assurancePercentage: 0 }]
    });
  };

  const updateTicketModerateur = (index: number, field: string, value: string | number) => {
    const updatedTickets = [...assurance.ticketModerateurs];
    updatedTickets[index] = { ...updatedTickets[index], [field]: value };
    setAssurance({ ...assurance, ticketModerateurs: updatedTickets });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block">Nom de l'Assurance</label>
        <input
          type="text"
          value={assurance.name}
          onChange={e => setAssurance({ ...assurance, name: e.target.value })}
          className="w-full border p-2 rounded"
          required
        />
      </div>
      <div>
        <label className="block">Description</label>
        <textarea
          value={assurance.description}
          onChange={e => setAssurance({ ...assurance, description: e.target.value })}
          className="w-full border p-2 rounded"
        />
      </div>
      <div>
        <h3 className="text-lg font-bold">Tickets Modérateurs</h3>
        {assurance.ticketModerateurs.map((tm, index) => (
          <div key={index} className="space-y-2 border p-4 mb-2">
            <div>
              <label className="block">Type de Prestation</label>
              <input
                type="text"
                value={tm.prestationType}
                onChange={e => updateTicketModerateur(index, 'prestationType', e.target.value)}
                className="w-full border p-2 rounded"
                required
              />
            </div>
            <div>
              <label className="block">Pourcentage Patient (%)</label>
              <input
                type="number"
                value={tm.patientPercentage}
                onChange={e => updateTicketModerateur(index, 'patientPercentage', parseFloat(e.target.value))}
                className="w-full border p-2 rounded"
                required
              />
            </div>
            <div>
              <label className="block">Pourcentage Assurance (%)</label>
              <input
                type="number"
                value={tm.assurancePercentage}
                onChange={e => updateTicketModerateur(index, 'assurancePercentage', parseFloat(e.target.value))}
                className="w-full border p-2 rounded"
                required
              />
            </div>
          </div>
        ))}
        <button type="button" onClick={addTicketModerateur} className="bg-blue-500 text-white px-4 py-2 rounded">
          Ajouter un Ticket Modérateur
        </button>
      </div>
      <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
        {id ? 'Modifier' : 'Créer'} Assurance
      </button>
    </form>
  );
};

export default AssuranceForm;