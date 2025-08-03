import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

interface ExamOrder {
  id: number;
  orderNumber: string;
  patient: { firstName: string; lastName: string };
  status: string;
  createdAt: string;
}

const ExamOrderList: React.FC = () => {
  const [examOrders, setExamOrders] = useState<ExamOrder[]>([]);

  useEffect(() => {
    axios.get('/api/lims/exam-orders')
      .then(response => setExamOrders(response.data))
      .catch(error => console.error('Error fetching exam orders:', error));
  }, []);

  return (
    <div>
      <Link to="/exam-order/add" className="bg-blue-500 text-white px-4 py-2 rounded mb-4 inline-block">
        Créer un Bon d'Examen
      </Link>
      <Link to="/test-result/add" className="bg-blue-500 text-white px-4 py-2 rounded mb-4 inline-block ml-2">
        Enregistrer un Résultat
      </Link>
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gray-200">
            <th className="border p-2">Numéro</th>
            <th className="border p-2">Patient</th>
            <th className="border p-2">Statut</th>
            <th className="border p-2">Date de Création</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {examOrders.map(order => (
            <tr key={order.id}>
              <td className="border p-2">{order.orderNumber}</td>
              <td className="border p-2">{order.patient.firstName} {order.patient.lastName}</td>
              <td className="border p-2">{order.status}</td>
              <td className="border p-2">{order.createdAt}</td>
              <td className="border p-2">
                <Link to={`/exam-order/details/${order.id}`} className="text-blue-500 mr-2">Détails</Link>
                <button onClick={() => axios.put(`/api/lims/exam-orders/${order.id}/cancel`)} className="text-red-500">Annuler</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ExamOrderList;