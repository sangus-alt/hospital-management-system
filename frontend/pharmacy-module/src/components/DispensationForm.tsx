import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

interface Dispensation {
  patient: { id: number };
  medication: { id: number };
  quantity: number;
  prescriptionId?: number;
}

interface Patient {
  id: number;
  firstName: string;
  lastName: string;
}

interface Medication {
  id: number;
  name: string;
}

const DispensationForm: React.FC = () => {
  const navigate = useNavigate();
  const [dispensation, setDispensation] = useState<Dispensation>({
    patient: { id: 0 },
    medication: { id: 0 },
    quantity: 0
  });
  const [patients, setPatients] = useState<Patient[]>([]);
  const [medications, setMedications] = useState<Medication[]>([]);

  useEffect(() => {
    axios.get('/api/patients')
      .then(response => setPatients(response.data))
      .catch(error => console.error('Error fetching patients:', error));
    axios.get('/api/pharmacy/medications')
      .then(response => setMedications(response.data))
      .catch(error => console.error('Error fetching medications:', error));
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    axios.post('/api/pharmacy/dispensation', dispensation)
      .then(() => navigate('/'))
      .catch(error => console.error('Error dispensing medication:', error));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block">Patient</label>
        <select
          value={dispensation.patient.id}
          onChange={e => setDispensation({ ...dispensation, patient: { id: parseInt(e.target.value) } })}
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
        <label className="block">Médicament</label>
        <select
          value={dispensation.medication.id}
          onChange={e => setDispensation({ ...dispensation, medication: { id: parseInt(e.target.value) } })}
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
        <label className="block">Quantité</label>
        <input
          type="number"
          value={dispensation.quantity}
          onChange={e => setDispensation({ ...dispensation, quantity: parseInt(e.target.value) })}
          className="w-full border p-2 rounded"
          required
        />
      </div>
      <div>
        <label className="block">ID Ordonnance (optionnel)</label>
        <input
          type="number"
          value={dispensation.prescriptionId || ''}
          onChange={e => setDispensation({ ...dispensation, prescriptionId: parseInt(e.target.value) || undefined })}
          className="w-full border p-2 rounded"
        />
      </div>
      <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
        Dispenser
      </button>
    </form>
  );
};

export default DispensationForm;