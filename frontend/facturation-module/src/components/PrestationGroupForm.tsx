import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

interface Prestation {
  id: number;
  name: string;
}

interface PrestationGroup {
  name: string;
  description: string;
  groupPrice: number;
  prestations: number[];
}

const PrestationGroupForm: React.FC = () => {
  const navigate = useNavigate();
  const [group, setGroup] = useState<PrestationGroup>({
    name: '',
    description: '',
    groupPrice: 0,
    prestations: []
  });
  const [prestations, setPrestations] = useState<Prestation[]>([]);

  useEffect(() => {
    axios.get('/api/factures/prestations')
      .then(response => setPrestations(response.data))
      .catch(error => console.error('Error fetching prestations:', error));
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    axios.post('/api/factures/prestation-group', group)
      .then(() => navigate('/prestations'))
      .catch(error => console.error('Error saving prestation group:', error));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block">Nom du Groupe</label>
        <input
          type="text"
          value={group.name}
          onChange={e => setGroup({ ...group, name: e.target.value })}
          className="w-full border p-2 rounded"
          required
        />
      </div>
      <div>
        <label className="block">Description</label>
        <textarea
          value={group.description}
          onChange={e => setGroup({ ...group, description: e.target.value })}
          className="w-full border p-2 rounded"
        />
      </div>
      <div>
        <label className="block">Prix du Groupe</label>
        <input
          type="number"
          value={group.groupPrice}
          onChange={e => setGroup({ ...group, groupPrice: parseFloat(e.target.value) })}
          className="w-full border p-2 rounded"
          required
        />
      </div>
      <div>
        <label className="block">Prestations</label>
        <select
          multiple
          value={group.prestations.map(String)}
          onChange={e => setGroup({ ...group, prestations: Array.from(e.target.selectedOptions, option => parseInt(option.value)) })}
          className="w-full border p-2 rounded"
        >
          {prestations.map(prestation => (
            <option key={prestation.id} value={prestation.id}>{prestation.name}</option>
          ))}
        </select>
      </div>
      <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
        Créer Groupe
      </button>
    </form>
  );
};

export default PrestationGroupForm;