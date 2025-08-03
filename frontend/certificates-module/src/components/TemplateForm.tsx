import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

interface CertificateTemplate {
  certificateType: string;
  defaultContent: string;
}

const TemplateForm: React.FC = () => {
  const navigate = useNavigate();
  const [template, setTemplate] = useState<CertificateTemplate>({
    certificateType: 'GENERAL',
    defaultContent: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    axios.post('/api/certificates/template', template)
      .then(() => navigate('/'))
      .catch(error => console.error('Error creating template:', error));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block">Type de Certificat</label>
        <select
          value={template.certificateType}
          onChange={e => setTemplate({ ...template, certificateType: e.target.value })}
          className="w-full border p-2 rounded"
          required
        >
          <option value="GENERAL">Général</option>
          <option value="SICK_LEAVE">Arrêt de Travail</option>
          <option value="APTITUDE">Aptitude</option>
        </select>
      </div>
      <div>
        <label className="block">Contenu par Défaut</label>
        <textarea
          value={template.defaultContent}
          onChange={e => setTemplate({ ...template, defaultContent: e.target.value })}
          className="w-full border p-2 rounded"
          required
        />
      </div>
      <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
        Créer Modèle
      </button>
    </form>
  );
};

export default TemplateForm;