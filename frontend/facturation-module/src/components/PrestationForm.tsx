import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

interface Prestation {
  name: string;
  description: string;
  defaultPrice: number;
  supplement: number;
  prestationClass: string;
  prestationType: string;
  prestationFamily: string;
  serviceIds: number[];
}

const PrestationForm: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [prestation, setPrestation] = useState<Prestation>({
    name: '',
    description: '',
    defaultPrice: 0,
    supplement: 0,
    prestationClass: '',
    prestationType: '',
    prestationFamily: '',
    serviceIds: []
  });

  useEffect(() => {
    if (id) {
      axios.get(`/api/factures/prestations/${id}`)
        .then(response => setPrestation(response.data))
        .catch(error => console.error('Error fetching prestation:', error));
    }
  }, [id]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const request = id
      ? axios.put(`/api/factures/prestations/${id}`, prestation)
      : axios.post('/api/factures/prestation', prestation);
    
    request
      .then(() => navigate('/prestations'))
      .catch(error => console.error('Error saving prestation:', error));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block">Nom</label>
        <input
          type="text"
          value={prestation.name}
          onChange={e => setPrestation({ ...prestation, name: e.target.value })}
          className="w-full border p-2 rounded"
          required
        />
      </div>
      <div>
        <label className="block">Description</label>
        <textarea
          value={prestation.description}
          onChange={e => setPrestation({ ...prestation, description: e.target.value })}
          className="w-full border p-2 rounded"
        />
      </div>
      <div>
        <label className="block">Prix par Défaut</label>
        <input
          type="number"
          value={prestation.defaultPrice}
          onChange={e => setPrestation({ ...prestation, defaultPrice: parseFloat(e.target.value) })}
          className="w-full border p-2 rounded"
          required
        />
      </div>
      <div>
        <label className="block">Supplément</label>
        <input
          type="number"
          value={prestation.supplement}
          onChange={e => setPrestation({ ...prestation, supplement: parseFloat(e.target.value) })}
          className="w-full border p-2 rounded"
        />
      </div>
      <div>
        <label className="block">Classe</label>
        <select
          value={prestation.prestationClass}
          onChange={e => setPrestation({ ...prestation, prestationClass: e.target.value })}
          className="w-full border p-2 rounded"
          required
        >
          <option value="">Sélectionner</option>
          <option value="Standard">Standard</option>
          <option value="Premium">Premium</option>
        </select>
      </div>
      <div>
        <label className="block">Type</label>
        <select
          value={prestation.prestationType}
          onChange={e => setPrestation({ ...prestation, prestationType: e.target.value })}
          className="w-full border p-2 rounded"
          required
        >
          <option value="">Sélectionner</option>
          <option value="Consultation">Consultation</option>
          <option value="Examen">Examen</option>
          <option value="Chirurgie">Chirurgie</option>
          <option value="Soins">Soins</option>
        </select>
      </div>
      <div>
        <label className="block">Famille</label>
        <select
          value={prestation.prestationFamily}
          onChange={e => setPrestation({ ...prestation, prestationFamily: e.target.value })}
          className="w-full border p-2 rounded"
          required
        >
          <option value="">Sélectionner</option>
          <option value="Médecine Générale">Médecine Générale</option>
          <option value="Imagerie">Imagerie</option>
          <option value="Chirurgie">Chirurgie</option>
        </select>
      </div>
      <div>
        <label className="block">Services</label>
        <input
          type="text"
          value={prestation.serviceIds.join(',')}
          onChange={e => setPrestation({ ...prestation, serviceIds: e.target.value.split(',').map(Number) })}
          className="w-full border p-2 rounded"
          placeholder="IDs des services (ex. 1,2,3)"
        />
      </div>
      <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
        {id ? 'Modifier' : 'Créer'} Prestation
      </button>
    </form>
  );
};

export default PrestationForm;