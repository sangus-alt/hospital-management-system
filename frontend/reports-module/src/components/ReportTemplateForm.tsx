import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

interface ReportTemplate {
  name: string;
  module: string;
  fields: string;
  filters: string;
  format: string;
  createdBy: number;
}

const ReportTemplateForm: React.FC = () => {
  const navigate = useNavigate();
  const [template, setTemplate] = useState<ReportTemplate>({
    name: '',
    module: 'PATIENT',
    fields: '{}',
    filters: '{}',
    format: 'PDF',
    createdBy: 1 // Example user ID
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    axios.post('/api/reports/template', template)
      .then(() => navigate('/'))
      .catch(error => console.error('Error creating template:', error));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-gray-700">Nom du Modèle</label>
        <input
          type="text"
          value={template.name}
          onChange={e => setTemplate({ ...template, name: e.target.value })}
          className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />
      </div>
      <div>
        <label className="block text-gray-700">Module</label>
        <select
          value={template.module}
          onChange={e => setTemplate({ ...template, module: e.target.value })}
          className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        >
          <option value="PATIENT">Patients</option>
          <option value="HOSPITALIZATION">Hospitalisations</option>
          <option value="PHARMACY">Pharmacie</option>
          <option value="FACTURATION">Facturation</option>
          <option value="CERTIFICATES">Certificats</option>
        </select>
      </div>
      <div>
        <label className="block text-gray-700">Champs (JSON)</label>
        <textarea
          value={template.fields}
          onChange={e => setTemplate({ ...template, fields: e.target.value })}
          className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />
      </div>
      <div>
        <label className="block text-gray-700">Filtres (JSON)</label>
        <textarea
          value={template.filters}
          onChange={e => setTemplate({ ...template, filters: e.target.value })}
          className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />
      </div>
      <div>
        <label className="block text-gray-700">Format</label>
        <select
          value={template.format}
          onChange={e => setTemplate({ ...template, format: e.target.value })}
          className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        >
          <option value="PDF">PDF</option>
          <option value="EXCEL">Excel</option>
          <option value="CSV">CSV</option>
        </select>
      </div>
      <div className="flex space-x-4">
        <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
          Valider
        </button>
        <button type="button" className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
          onClick={() => navigate('/')}>
          Annuler
        </button>
      </div>
    </form>
  );
};

export default ReportTemplateForm;