import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

interface Hospitalization {
  patient: { id: number };
  bed: { id: number };
  reason: string;
}

interface AdmissionFormData {
  reason: string;
}

interface Patient {
  id: number;
  firstName: string;
  lastName: string;
}

interface Bed {
  id: number;
  number: string;
  room: { number: string; service: { name: string } };
}

const AdmissionForm: React.FC = () => {
  const navigate = useNavigate();
  const [hospitalization, setHospitalization] = useState<Hospitalization>({
    patient: { id: 0 },
    bed: { id: 0 },
    reason: ''
  });
  const [admissionForm, setAdmissionForm] = useState<AdmissionFormData>({ reason: '' });
  const [patients, setPatients] = useState<Patient[]>([]);
  const [beds, setBeds] = useState<Bed[]>([]);

  useEffect(() => {
    axios.get('/api/patients')
      .then(response => setPatients(response.data))
      .catch(error => console.error('Error fetching patients:', error));
    axios.get('/api/hospitalization/beds')
      .then(response => setBeds(response.data.filter((b: Bed) => b.status === 'FREE')))
      .catch(error => console.error('Error fetching beds:', error));
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    axios.post('/api/hospitalization/admit', { hospitalization, admissionForm })
      .then(() => navigate('/'))
      .catch(error => console.error('Error admitting patient:', error));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block">Patient</label>
        <select
          value={hospitalization.patient.id}
          onChange={e => setHospitalization({ ...hospitalization, patient: { id: parseInt(e.target.value) } })}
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
        <label className="block">Lit</label>
        <select
          value={hospitalization.bed.id}
          onChange={e => setHospitalization({ ...hospitalization, bed: { id: parseInt(e.target.value) } })}
          className="w-full border p-2 rounded"
          required
        >
          <option value="0">Sélectionner</option>
          {beds.map(bed => (
            <option key={bed.id} value={bed.id}>{bed.number} ({bed.room.number} - {bed.room.service.name})</option>
          ))}
        </select>
      </div>
      <div>
        <label className="block">Motif d’Admission</label>
        <textarea
          value={admissionForm.reason}
          onChange={e => setAdmissionForm({ ...admissionForm, reason: e.target.value })}
          className="w-full border p-2 rounded"
          required
        />
      </div>
      <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
        Admettre
      </button>
    </form>
  );
};

export default AdmissionForm;