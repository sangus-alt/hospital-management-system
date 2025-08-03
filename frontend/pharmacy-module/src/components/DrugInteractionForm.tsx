import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

interface DrugInteraction {
  medicationA: { id: number };
  medicationB: { id: number };
  description: string;
  severity: string;
}

interface Medication {
  id: number;
  name: string;
}

const DrugInteractionForm: React.FC = () => {
  const navigate = useNavigate();
  const [interaction, setInteraction] = useState<DrugInteraction>({
    medicationA: { id: 0 },
    medicationB: { id: 0 },
    description: '',
    severity: 'LOW'
  });
  const [medications, setMedications] = useState<Medication[]>([]);

  useEffect(() => {
    axios.get('/api/pharmacy/medications')
      .then(response => setMedications(response.data))
      .catch(error => console.error('Error fetching medications:', error));
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    axios.post('/api/pharmacy/drug-interaction', interaction)
      .then(() => navigate('/'))
      .catch(error => console.error('Error adding drug interaction:', error));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block">Médicament A</label>
        <select
          value={interaction.medicationA.id}
          onChange={e => setInteraction({ ...interaction, medicationA: { id: parseInt(e.target.value) } })}
          className="w-full border p-2 rounded"
          required
        >
          <option value="0">Sélectionner</option>
          {medications.map(med => (
            <option key={med.id} value={med.id}>{med.name}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="block">Médicament B</label>
        <select
          value={interaction.medicationB.id}
          onChange={e => setInteraction({ ...interaction, medicationB: { id: parseInt(e.target.value) } })}
          className="w-full border p-2 rounded"
          required
        >
          <option value="0">Sélectionner</option>
          {medications.map(med => (
            <option key={med.id} value={med.id}>{med.name}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="block">Description</label>
        <textarea
          value={interaction.description}
          onChange={e => setInteraction({ ...interaction, description: e.target.value })}
          className="w-full border p-2 rounded"
          required
        />
      </div>
      <div>
        <label className="block">Sévérité</label>
        <select
          value={interaction.severity}
          onChange={e => setInteraction({ ...interaction, severity: e.target.value })}
          className="w-full border p-2 rounded"
          required
        >
          <option value="LOW">Faible</option>
          <option value="MODERATE">Modérée</option>
          <option value="HIGH">Élevée</option>
        </select>
      </div>
      <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
        Ajouter Interaction
      </button>
    </form>
  );
};

export default DrugInteractionForm;