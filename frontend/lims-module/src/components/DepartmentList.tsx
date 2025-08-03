import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

interface Department {
  id: number;
  name: string;
  description: string;
}

const DepartmentList: React.FC = () => {
  const [departments, setDepartments] = useState<Department[]>([]);

  useEffect(() => {
    axios.get('/api/lims/departments')
      .then(response => setDepartments(response.data))
      .catch(error => console.error('Error fetching departments:', error));
  }, []);

  return (
    <div>
      <Link to="/department/add" className="bg-blue-500 text-white px-4 py-2 rounded mb-4 inline-block">
        Ajouter un Département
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
          {departments.map(department => (
            <tr key={department.id}>
              <td className="border p-2">{department.name}</td>
              <td className="border p-2">{department.description}</td>
              <td className="border p-2">
                <Link to={`/department/edit/${department.id}`} className="text-green-500 mr-2">Modifier</Link>
                <button onClick={() => axios.delete(`/api/lims/departments/${department.id}`)} className="text-red-500">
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

export default DepartmentList;