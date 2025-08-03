import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

interface ExamOrder {
  patient: { id: number };
  prescriber: { id: number };
  imagingType: { id: number };
}

interface Patient {
  id: number;
  firstName: string;
  lastName: string;
}

interface ImagingType {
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
    imagingType: { id: 0 }
  });
  const [patients, setPatients] = useState<Patient[]>([]);
  const [imagingTypes, setImagingTypes] = useState<ImagingType[]>([]);
  const [prescribers, setPrescribers] = useState<User[]>([]);

  useEffect(() => {
    axios.get('/api/patients')
      .then(response => setPatients(response.data))
      .catch(error => console.error('Error fetching patients:', error));
    axios.get('/api/ris/imaging-types')
      .then(response => setImagingTypes(response.data))
      .catch(error => console.error('Error fetching imaging types:', error));
    axios.get('/api/users')
      .then(response => setPrescribers(response.data))
      .catch(error => console.error('Error fetching prescribers:', error));
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    axios.post('/api/ris/exam-order', examOrder)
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
        <label className="block">Type d'Imagerie</label>
        <select
          value={examOrder.imagingType.id}
          onChange={e => setExamOrder({ ...examOrder, imagingType: { id: parseInt(e.target.value) } })}
          className="w-full border p-2 rounded"
          required
        >
          <option value="0">Sélectionner</option>
          {imagingTypes.map(type => (
            <option key={type.id} value={type.id}>{type.name}</option>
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