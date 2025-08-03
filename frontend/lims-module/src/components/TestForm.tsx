import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

interface Test {
  name: string;
  description: string;
  unit: string;
  department: { id: number };
}

interface Department {
  id: number;
  name: string;
}

const TestForm: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [test, setTest] = useState<Test>({
    name: '',
    description: '',
    unit: '',
    department: { id: 0 }
  });
  const [departments, setDepartments] = useState<Department[]>([]);

  useEffect(() => {
    axios.get('/api/lims/departments')
      .then(response => setDepartments(response.data))
      .catch(error => console.error('Error fetching departments:', error));
    if (id) {
      axios.get(`/api/lims/tests/${id}`)
        .then(response => setTest(response.data))
        .catch(error => console.error('Error fetching test:', error));
    }
  }, [id]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const request = id
      ? axios.put(`/api/lims/tests/${id}`, test)
      : axios.post('/api/lims/test', test);
    
    request
      .then(() => navigate('/tests'))
      .catch(error => console.error('Error saving test:', error));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block">Nom</label>
        <input
          type="text"
          value={test.name}
          onChange={e => setTest({ ...test, name: e.target.value })}
          className="w-full border p-2 rounded"
          required
        />
      </div>
      <div>
        <label className="block">Description</label>
        <textarea
          value={test.description}
          onChange={e => setTest({ ...test, description: e.target.value })}
          className="w-full border p-2 rounded"
        />
      </div>
      <div>
        <label className="block">Unité</label>
        <input
          type="text"
          value={test.unit}
          onChange={e => setTest({ ...test, unit: e.target.value })}
          className="w-full border p-2 rounded"
          required
        />
      </div>
      <div>
        <label className="block">Département</label>
        <select
          value={test.department.id}
          onChange={e => setTest({ ...test, department: { id: parseInt(e.target.value) } })}
          className="w-full border p-2 rounded"
          required
        >
          <option value="0">Sélectionner</option>
          {departments.map(dept => (
            <option key={dept.id} value={dept.id}>{dept.name}</option>
          ))}
        </select>
      </div>
      <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
        {id ? 'Modifier' : 'Créer'} Test
      </button>
    </form>
  );
};

export default TestForm;