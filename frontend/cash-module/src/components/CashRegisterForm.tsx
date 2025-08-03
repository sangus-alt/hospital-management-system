import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

interface CashRegister {
  service: { id: number };
  cashier: { id: number } | null;
}

interface Service {
  id: number;
  name: string;
}

interface User {
  id: number;
  username: string;
}

const CashRegisterForm: React.FC = () => {
  const navigate = useNavigate();
  const [register, setRegister] = useState<CashRegister>({
    service: { id: 0 },
    cashier: null
  });
  const [services, setServices] = useState<Service[]>([]);
  const [cashiers, setCashiers] = useState<User[]>([]);

  useEffect(() => {
    axios.get('/api/queue/services')
      .then(response => setServices(response.data))
      .catch(error => console.error('Error fetching services:', error));
    axios.get('/api/users')
      .then(response => setCashiers(response.data.filter((u: User) => u.roles.includes('cashier')))
      .catch(error => console.error('Error fetching cashiers:', error));
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    axios.post('/api/cash/register', register)
      .then(() => navigate('/'))
      .catch(error => console.error('Error saving cash register:', error));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block">Service</label>
        <select
          value={register.service.id}
          onChange={e => setRegister({ ...register, service: { id: parseInt(e.target.value) } })}
          className="w-full border p-2 rounded"
          required
        >
          <option value="0">Sélectionner</option>
          {services.map(service => (
            <option key={service.id} value={service.id}>{service.name}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="block">Caissier</label>
        <select
          value={register.cashier?.id || 0}
          onChange={e => setRegister({ ...register, cashier: e.target.value === '0' ? null : { id: parseInt(e.target.value) } })}
          className="w-full border p-2 rounded"
        >
          <option value="0">Aucun</option>
          {cashiers.map(cashier => (
            <option key={cashier.id} value={cashier.id}>{cashier.username}</option>
          ))}
        </select>
      </div>
      <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
        Créer Caisse
      </button>
    </form>
  );
};

export default CashRegisterForm;