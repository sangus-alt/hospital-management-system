import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

interface Facture {
  patient: { id: number };
  praticienName: string;
  primaryAssurance: { id: number };
  complementaryAssurance: { id: number };
  prestationIds: number[];
  prestationGroupIds: number[];
}

interface Prestation {
  id: number;
  name: string;
  defaultPrice: number;
}

interface PrestationGroup {
  id: number;
  name: string;
}

interface PatientAssurance {
  id: number;
  assurance: { name: string };
}

const FactureForm: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [facture, setFacture] = useState<Facture>({
    patient: { id: 0 },
    praticienName: '',
    primaryAssurance: { id: 0 },
    complementaryAssurance: { id: 0 },
    prestationIds: [],
    prestationGroupIds: []
  });
  const [prestations, setPrestations] = useState<Prestation[]>([]);
  const [prestationGroups, setPrestationGroups] = useState<PrestationGroup[]>([]);
  const [patientAssurances, setPatientAssurances] = useState<PatientAssurance[]>([]);

  useEffect(() => {
    axios.get('/api/factures/prestations')
      .then(response => setPrestations(response.data))
      .catch(error => console.error('Error fetching prestations:', error));
    axios.get('/api/factures/prestation-groups')
      .then(response => setPrestationGroups(response.data))
      .catch(error => console.error('Error fetching prestation groups:', error));
    if (facture.patient.id) {
      axios.get(`/api/assurances/patient/${facture.patient.id}`)
        .then(response => setPatientAssurances(response.data))
        .catch(error => console.error('Error fetching patient assurances:', error));
    }
  }, [facture.patient.id]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const request = id
      ? axios.put(`/api/factures/${id}`, facture)
      : axios.post('/api/factures', facture);
    
    request
      .then(() => navigate('/'))
      .catch(error => console.error('Error saving facture:', error));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block">ID Patient</label>
        <input
          type="number"
          value={facture.patient.id}
          onChange={e => setFacture({ ...facture, patient: { id: parseInt(e.target.value) } })}
          className="w-full border p-2 rounded"
          required
        />
      </div>
      <div>
        <label className="block">Nom du Praticien</label>
        <input
          type="text"
          value={facture.praticienName}
          onChange={e => setFacture({ ...facture, praticienName: e.target.value })}
          className="w-full border p-2 rounded"
          required
        />
      </div>
      <div>
        <label className="block">Assurance Principale</label>
        <select
          value={facture.primaryAssurance.id}
          onChange={e => setFacture({ ...facture, primaryAssurance: { id: parseInt(e.target.value) } })}
          className="w-full border p-2 rounded"
        >
          <option value="0">Aucune</option>
          {patientAssurances.map(pa => (
            <option key={pa.id} value={pa.id}>{pa.assurance.name}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="block">Assurance Complémentaire</label>
        <select
          value={facture.complementaryAssurance.id}
          onChange={e => setFacture({ ...facture, complementaryAssurance: { id: parseInt(e.target.value) } })}
          className="w-full border p-2 rounded"
        >
          <option value="0">Aucune</option>
          {patientAssurances.map(pa => (
            <option key={pa.id} value={pa.id}>{pa.assurance.name}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="block">Prestations</label>
        <select
          multiple
          value={facture.prestationIds.map(String)}
          onChange={e => setFacture({ ...facture, prestationIds: Array.from(e.target.selectedOptions, option => parseInt(option.value)) })}
          className="w-full border p-2 rounded"
        >
          {prestations.map(prestation => (
            <option key={prestation.id} value={prestation.id}>{prestation.name} ({prestation.defaultPrice})</option>
          ))}
        </select>
      </div>
      <div>
        <label className="block">Groupes de Prestations</label>
        <select
          multiple
          value={facture.prestationGroupIds.map(String)}
          onChange={e => setFacture({ ...facture, prestationGroupIds: Array.from(e.target.selectedOptions, option => parseInt(option.value)) })}
          className="w-full border p-2 rounded"
        >
          {prestationGroups.map(group => (
            <option key={group.id} value={group.id}>{group.name}</option>
          ))}
        </select>
      </div>
      <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
        {id ? 'Modifier' : 'Créer'} Facture
      </button>
    </form>
  );
};

export default FactureForm;