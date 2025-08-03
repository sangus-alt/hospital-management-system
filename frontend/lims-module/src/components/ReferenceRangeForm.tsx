import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

interface ReferenceRange {
  test: { id: number };
  minAge: number;
  maxAge: number;
  sex: string;
  minValue: number;
  maxValue: number;
  unit: string;
}

interface Test {
  id: number;
  name: string;
}

const ReferenceRangeForm: React.FC = () => {
  const navigate = useNavigate();
  const [range, setRange] = useState<ReferenceRange>({
    test: { id: 0 },
    minAge: 0,
    maxAge: 0,
    sex: 'Both',
    minValue: 0,
    maxValue: 0,
    unit: ''
  });
  const [tests, setTests] = useState<Test[]>([]);

  useEffect(() => {
    axios.get('/api/lims/tests')
      .then(response => setTests(response.data))
      .catch(error => console.error('Error fetching tests:', error));
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    axios.post('/api/lims/reference-range', range)
      .then(() => navigate('/tests'))
      .catch(error => console.error('Error saving reference range:', error));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block">Test</label>
        <select
          value={range.test.id}
          onChange={e => setRange({ ...range, test: { id: parseInt(e.target.value) } })}
          className="w-full border p-2 rounded"
          required
        >
          <option value="0">Sélectionner</option>
          {tests.map(test => (
            <option key={test.id} value={test.id}>{test.name}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="block">Âge Minimum</label>
        <input
          type="number"
          value={range.minAge}
          onChange={e => setRange({ ...range, minAge: parseInt(e.target.value) })}
          className="w-full border p-2 rounded"
          required
        />
      </div>
      <div>
        <label className="block">Âge Maximum</label>
        <input
          type="number"
          value={range.maxAge}
          onChange={e => setRange({ ...range, maxAge: parseInt(e.target.value) })}
          className="w-full border p-2 rounded"
          required
        />
      </div>
      <div>
        <label className="block">Sexe</label>
        <select
          value={range.sex}
          onChange={e => setRange({ ...range, sex: e.target.value })}
          className="w-full border p-2 rounded"
          required
        >
          <option value="Both">Les deux</option>
          <option value="M">Homme</option>
          <option value="F">Femme</option>
        </select>
      </div>
      <div>
        <label className="block">Valeur Minimale</label>
        <input
          type="number"
          value={range.minValue}
          onChange={e => setRange({ ...range, minValue: parseFloat(e.target.value) })}
          className="w-full border p-2 rounded"
          required
        />
      </div>
      <div>
        <label className="block">Valeur Maximale</label>
        <input
          type="number"
          value={range.maxValue}
          onChange={e => setRange({ ...range, maxValue: parseFloat(e.target.value) })}
          className="w-full border p-2 rounded"
          required
        />
      </div>
      <div>
        <label className="block">Unité</label>
        <input
          type="text"
          value={range.unit}
          onChange={e => setRange({ ...range, unit: e.target.value })}
          className="w-full border p-2 rounded"
          required
        />
      </div>
      <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
        Créer Plage de Référence
      </button>
    </form>
  );
};

export default ReferenceRangeForm;