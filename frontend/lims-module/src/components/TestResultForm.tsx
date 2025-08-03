import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

interface TestResult {
  examOrder: { id: number };
  test: { id: number };
  resultValue: number;
  comments: string;
}

interface ExamOrder {
  id: number;
  orderNumber: string;
}

interface Test {
  id: number;
  name: string;
}

const TestResultForm: React.FC = () => {
  const navigate = useNavigate();
  const [result, setResult] = useState<TestResult>({
    examOrder: { id: 0 },
    test: { id: 0 },
    resultValue: 0,
    comments: ''
  });
  const [examOrders, setExamOrders] = useState<ExamOrder[]>([]);
  const [tests, setTests] = useState<Test[]>([]);

  useEffect(() => {
    axios.get('/api/lims/exam-orders')
      .then(response => setExamOrders(response.data))
      .catch(error => console.error('Error fetching exam orders:', error));
    axios.get('/api/lims/tests')
      .then(response => setTests(response.data))
      .catch(error => console.error('Error fetching tests:', error));
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    axios.post('/api/lims/test-result', result)
      .then(() => navigate('/'))
      .catch(error => console.error('Error saving test result:', error));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block">Bon d'Examen</label>
        <select
          value={result.examOrder.id}
          onChange={e => setResult({ ...result, examOrder: { id: parseInt(e.target.value) } })}
          className="w-full border p-2 rounded"
          required
        >
          <option value="0">Sélectionner</option>
          {examOrders.map(order => (
            <option key={order.id} value={order.id}>{order.orderNumber}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="block">Test</label>
        <select
          value={result.test.id}
          onChange={e => setResult({ ...result, test: { id: parseInt(e.target.value) } })}
          className="w-full border p-2 rounded"
          required
        >
          <option value="0">Sélectionner</option>
          {tests.map(test => (
            <option key={test.id} value={test.id}>{test.name}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="block">Résultat</label>
        <input
          type="number"
          value={result.resultValue}
          onChange={e => setResult({ ...result, resultValue: parseFloat(e.target.value) })}
          className="w-full border p-2 rounded"
          required
        />
      </div>
      <div>
        <label className="block">Commentaires</label>
        <textarea
          value={result.comments}
          onChange={e => setResult({ ...result, comments: e.target.value })}
          className="w-full border p-2 rounded"
        />
      </div>
      <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
        Enregistrer Résultat
      </button>
    </form>
  );
};

export default TestResultForm;