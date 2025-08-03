import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

interface Patient {
  firstName: string;
  lastName: string;
  gender: string;
  dateOfBirth: string;
  nationality: string;
  idType: string;
  idNumber: string;
  address: string;
  phone: string;
  email: string;
  emergencyContactPhone: string;
  photoPath?: string;
  department?: { id: number };
}

const nationalities = [
  'Française', 'Algérienne', 'Marocaine', 'Tunisienne', 'Belge', 'Canadienne', 'Sénégalaise', 'Autre'
];

const idTypes = ['CNI', 'Passeport', 'Carte de résident', 'Permis de conduire'];

const PatientForm: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [patient, setPatient] = useState<Patient>({
    firstName: '',
    lastName: '',
    gender: '',
    dateOfBirth: '',
    nationality: '',
    idType: '',
    idNumber: '',
    address: '',
    phone: '',
    email: '',
    emergencyContactPhone: ''
  });

  useEffect(() => {
    if (id) {
      axios.get(`/api/patients/${id}`)
        .then(response => setPatient(response.data))
        .catch(error => console.error('Error fetching patient:', error));
    }
  }, [id]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const request = id
      ? axios.put(`/api/patients/${id}`, patient)
      : axios.post('/api/patients', patient);
    
    request
      .then(() => navigate('/'))
      .catch(error => console.error('Error saving patient:', error));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block">Prénom</label>
        <input
          type="text"
          value={patient.firstName}
          onChange={e => setPatient({ ...patient, firstName: e.target.value })}
          className="w-full border p-2 rounded"
          required
        />
      </div>
      <div>
        <label className="block">Nom</label>
        <input
          type="text"
          value={patient.lastName}
          onChange={e => setPatient({ ...patient, lastName: e.target.value })}
          className="w-full border p-2 rounded"
          required
        />
      </div>
      <div>
        <label className="block">Sexe</label>
        <select
          value={patient.gender}
          onChange={e => setPatient({ ...patient, gender: e.target.value })}
          className="w-full border p-2 rounded"
        >
          <option value="">Sélectionner</option>
          <option value="M">Masculin</option>
          <option value="F">Féminin</option>
          <option value="Autre">Autre</option>
        </select>
      </div>
      <div>
        <label className="block">Date de naissance</label>
        <input
          type="date"
          value={patient.dateOfBirth}
          onChange={e => setPatient({ ...patient, dateOfBirth: e.target.value })}
          className="w-full border p-2 rounded"
          required
        />
      </div>
      <div>
        <label className="block">Nationalité</label>
        <select
          value={patient.nationality}
          onChange={e => setPatient({ ...patient, nationality: e.target.value })}
          className="w-full border p-2 rounded"
        >
          <option value="">Sélectionner</option>
          {nationalities.map(nat => (
            <option key={nat} value={nat}>{nat}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="block">Type de pièce d'identité</label>
        <select
          value={patient.idType}
          onChange={e => setPatient({ ...patient, idType: e.target.value })}
          className="w-full border p-2 rounded"
        >
          <option value="">Sélectionner</option>
          {idTypes.map(type => (
            <option key={type} value={type}>{type}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="block">Numéro de pièce</label>
        <input
          type="text"
          value={patient.idNumber}
          onChange={e => setPatient({ ...patient, idNumber: e.target.value })}
          className="w-full border p-2 rounded"
        />
      </div>
      <div>
        <label className="block">Domicile/Quartier</label>
        <input
          type="text"
          value={patient.address}
          onChange={e => setPatient({ ...patient, address: e.target.value })}
          className="w-full border p-2 rounded"
        />
      </div>
      <div>
        <label className="block">Téléphone</label>
        <input
          type="tel"
          value={patient.phone}
          onChange={e => setPatient({ ...patient, phone: e.target.value })}
          className="w-full border p-2 rounded"
        />
      </div>
      <div>
        <label className="block">Email</label>
        <input
          type="email"
          value={patient.email}
          onChange={e => setPatient({ ...patient, email: e.target.value })}
          className="w-full border p-2 rounded"
        />
      </div>
      <div>
        <label className="block">Téléphone personne en cas d'urgence</label>
        <input
          type="tel"
          value={patient.emergencyContactPhone}
          onChange={e => setPatient({ ...patient, emergencyContactPhone: e.target.value })}
          className="w-full border p-2 rounded"
        />
      </div>
      <div>
        <label className="block">Photo</label>
        <input
          type="file"
          onChange={e => setPatient({ ...patient, photoPath: e.target.files?.[0]?.name })}
          className="w-full border p-2 rounded"
        />
      </div>
      <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
        {id ? 'Modifier' : 'Ajouter'} Patient
      </button>
    </form>
  );
};

export default PatientForm;