import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

interface SystemConfig {
  id: number;
  key: string;
  value: string;
  description: string;
}

const ConfigList: React.FC = () => {
  const [configs, setConfigs] = useState<SystemConfig[]>([]);
  const [newConfig, setNewConfig] = useState<SystemConfig>({ id: 0, key: '', value: '', description: '' });

  useEffect(() => {
    axios.get('/api/config/configs')
      .then(response => setConfigs(response.data))
      .catch(error => console.error('Error fetching configs:', error));
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newConfig.id) {
      axios.put(`/api/config/config/${newConfig.id}`, newConfig)
        .then(response => setConfigs(configs.map(c => c.id === response.data.id ? response.data : c)))
        .catch(error => console.error('Error updating config:', error));
    } else {
      axios.post('/api/config/config', newConfig)
        .then(response => setConfigs([...configs, response.data]))
        .catch(error => console.error('Error creating config:', error));
    }
    setNewConfig({ id: 0, key: '', value: '', description: '' });
  };

  const editConfig = (config: SystemConfig) => {
    setNewConfig(config);
  };

  const deleteConfig = (id: number) => {
    axios.delete(`/api/config/config/${id}`)
      .then(() => setConfigs(configs.filter(c => c.id !== id)))
      .catch(error => console.error('Error deleting config:', error));
  };

  return (
    <div className="space-y-6">
      <Link to="/users" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
        Gérer les Utilisateurs
      </Link>
      <form onSubmit={handleSubmit} className="space-y-4 border p-4 rounded-lg shadow">
        <div>
          <label className="block text-gray-700">Clé</label>
          <input
            type="text"
            value={newConfig.key}
            onChange={e => setNewConfig({ ...newConfig, key: e.target.value })}
            className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>
        <div>
          <label className="block text-gray-700">Valeur</label>
          <input
            type="text"
            value={newConfig.value}
            onChange={e => setNewConfig({ ...newConfig, value: e.target.value })}
            className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>
        <div>
          <label className="block text-gray-700">Description</label>
          <textarea
            value={newConfig.description}
            onChange={e => setNewConfig({ ...newConfig, description: e.target.value })}
            className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div className="flex space-x-4">
          <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
            {newConfig.id ? 'Modifier' : 'Valider'}
          </button>
          <button type="button" className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
            onClick={() => setNewConfig({ id: 0, key: '', value: '', description: '' })}>
            Annuler
          </button>
        </div>
      </form>
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-2">Clé</th>
            <th className="border p-2">Valeur</th>
            <th className="border p-2">Description</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {configs.map(config => (
            <tr key={config.id}>
              <td className="border p-2">{config.key}</td>
              <td className="border p-2">{config.value}</td>
              <td className="border p-2">{config.description}</td>
              <td className="border p-2">
                <button className="bg-yellow-500 text-white px-2 py-1 rounded mr-2 hover:bg-yellow-600"
                  onClick={() => editConfig(config)}>
                  Modifier
                </button>
                <button className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
                  onClick={() => deleteConfig(config.id)}>
                  Supprimer
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ConfigList;