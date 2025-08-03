import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

interface Service {
  id: number;
  name: string;
  description: string;
}

const ServiceList: React.FC = () => {
  const [services, setServices] = useState<Service[]>([]);

  useEffect(() => {
    axios.get('/api/queue/services')
      .then(response => setServices(response.data))
      .catch(error => console.error('Error fetching services:', error));
  }, []);

  return (
    <div>
      <Link to="/service/add" className="bg-blue-500 text-white px-4 py-2 rounded mb-4 inline-block">
        Ajouter un Service
      </Link>
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gray-200">
            <th className="border p-2">Nom</th>
            <th className="border p-2">Description</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {services.map(service => (
            <tr key={service.id}>
              <td className="border p-2">{service.name}</td>
              <td className="border p-2">{service.description}</td>
              <td className="border p-2">
                <Link to={`/service/edit/${service.id}`} className="text-green-500 mr-2">Modifier</Link>
                <button onClicke="/service/edit/${service.id}" className="text-green-500 mr-2">Modifier</Link>
                <button onClick={() => axios.delete(`/api/queue/services/${service.id}`)} className="text-red-500">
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

export default ServiceList;