import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

interface ExamOrder {
  patient: { id: number };
  prescriber: { id: number };
  tests: number[];
}

interface Patient {
  id: number;
  firstName: string;
  lastName: string;
}

interface Test {
  id: number;
  name: string;
}

interface User {
  id: number;
  username: string;
}

const ExamOrderForm: React.FC = () => {
  const navigate = useNavigate();
  const [examOrder, setExamOrder] = useState<ExamOrder>({
    patient: { id: 0 },
    prescriber: { id: 0 },
    tests: []
  });
  const [patients, setPatients] = useState<Patient[]>([]);
  const [tests, setTests] = useState<Test[]>([]);
  const [prescribers, setPrescribers] = useState<User[]>([]);

  useEffect(() => {
    axios.get('/api/patients')
      .then(response => setPatients(response.data))
      .catch(error => console.error('Error fetching patients:', error));
    axios.get('/api/lims/tests')
      .then(response => setTests(response.data))
      .catch(error => console.error('Error fetching tests:', error));
    axios.get('/api/users')
      .then(response => setPrescribers(response.data))
      .catch(error => console.error('Error fetching prescribers:', error));
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    axios.post('/api/lims/exam-order', examOrder)
      .then(() => navigate('/'))
      .catch(error => console.error('Error saving exam order:', error));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block">Patient</label>
        <select
          value={examOrder.patient.id}
          onChange={e => setExamOrder({ ...examOrder, patient: { id: parseInt(e.target.value) } })}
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
        <label className="block">Prescripteur</label>
        <select
          value={examOrder.prescriber.id}
          onChange={e => setExamOrder({ ...examOrder, prescriber: { id: parseInt(e.target.value) } })}
          className="w-full border p-2 rounded"
        >
          <option value="0">Aucun</option>
          {prescribers.map(user => (
            <option key={user.id} value={user.id}>{user.username}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="block">Tests</label>
        <select
          multiple
          value={examOrder.tests.map(String)}
          onChange={e => setExamOrder({ ...examOrder, tests: Array.from(e.target.selectedOptions, option => parseInt(option.value)) })}
          className="w-full border p-2 rounded"
        >
          {tests.map(test => (
            <option key={test.id} value={test.id}>{test.name}</option>
          ))}
        </select>
      </div>
      <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
        Créer Bon d'Examen
      </button>
    </form>
  );
};

export default ExamOrderForm;