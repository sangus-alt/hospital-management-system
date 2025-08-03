import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

interface ImagingResult {
  examOrder: { id: number };
  report: string;
  annotations: string;
}

const ResultForm: React.FC = () => {
  const { examOrderId } = useParams<{ examOrderId: string }>();
  const navigate = useNavigate();
  const [result, setResult] = useState<ImagingResult>({
    examOrder: { id: parseInt(examOrderId || '0') },
    report: '',
    annotations: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    axios.post('/api/ris/result', result)
      .then(() => navigate('/'))
      .catch(error => console.error('Error saving result:', error));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block">Rapport</label>
        <textarea
          value={result.report}
          onChange={e => setResult({ ...result, report: e.target.value })}
          className="w-full border p-2 rounded"
          required
        />
      </div>
      <div>
        <label className="block">Annotations (JSON)</label>
        <textarea
          value={result.annotations}
          onChange={e => setResult({ ...result, annotations: e.target.value })}
          className="w-full border p-2 rounded"
          placeholder='{"region": "left lung", "note": "anomaly detected"}'
        />
      </div>
      <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
        Enregistrer Résultat
      </button>
    </form>
  );
};

export default ResultForm;