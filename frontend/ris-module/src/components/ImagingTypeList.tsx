import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

interface ImagingType {
  id: number;
  name: string;
  description: string;
  bodyPart: string;
}

const ImagingTypeList: React.FC = () => {
  const [imagingTypes, setImagingTypes] = useState<ImagingType[]>([]);

  useEffect(() => {
    axios.get('/api/ris/imaging-types')
      .then(response => setImagingTypes(response.data))
      .catch(error => console.error('Error fetching imaging types:', error));
  }, []);

  return (
    <div>
      <Link to="/imaging-type/add" className="bg-blue-500 text-white px-4 py-2 rounded mb-4 inline-block">
        Ajouter un Type d'Imagerie
      </Link>
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gray-200">
            <th className="border p-2">Nom</th>
            <th className="border p-2">Description</th>
            <th className="border p-2">Partie du Corps</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {imagingTypes.map(type => (
            <tr key={type.id}>
              <td className="border p-2">{type.name}</td>
              <td className="border p-2">{type.description}</td>
              <td className="border p-2">{type.bodyPart}</td>
              <td className="border p-2">
                <Link to={`/imaging-type/edit/${type.id}`} className="text-green-500 mr-2">Modifier</Link>
                <button onClick={() => axios.delete(`/api/ris/imaging-types/${type.id}`)} className="text-red-500">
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

export default ImagingTypeList;