import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { Bar } from 'react-chartjs-2';
import jsPDF from 'jspdf';
import * as XLSX from 'xlsx';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

interface ReportTemplate {
  id: number;
  name: string;
  module: string;
  format: string;
}

interface Report {
  id: number;
  template: ReportTemplate;
  data: string;
  generatedAt: string;
}

const ReportList: React.FC = () => {
  const [templates, setTemplates] = useState<ReportTemplate[]>([]);
  const [reports, setReports] = useState<Report[]>([]);
  const [userId] = useState(1); // Example user ID

  useEffect(() => {
    axios.get('/api/reports/templates')
      .then(response => setTemplates(response.data))
      .catch(error => console.error('Error fetching templates:', error));
    axios.get(`/api/reports/user/${userId}`)
      .then(response => setReports(response.data))
      .catch(error => console.error('Error fetching reports:', error));
  }, []);

  const generatePDF = (report: Report) => {
    const doc = new jsPDF();
    doc.text(`Rapport: ${report.template.name}`, 10, 10);
    doc.text(`Module: ${report.template.module}`, 10, 20);
    doc.text(`Données: ${report.data}`, 10, 30);
    doc.text(`Généré le: ${new Date(report.generatedAt).toLocaleString()}`, 10, 40);
    doc.save(`report_${report.id}.pdf`);
  };

  const generateExcel = (report: Report) => {
    const ws = XLSX.utils.json_to_sheet(JSON.parse(report.data));
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Report');
    XLSX.writeFile(wb, `report_${report.id}.xlsx`);
  };

  const chartData = {
    labels: reports.map(r => r.template.name),
    datasets: [
      {
        label: 'Rapports Générés',
        data: reports.map(() => 1),
        backgroundColor: '#3B82F6',
      },
    ],
  };

  return (
    <div className="space-y-6">
      <div className="flex space-x-4">
        <Link to="/template" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
          Créer Modèle
        </Link>
      </div>
      <div className="border p-4 rounded-lg shadow">
        <h3 className="text-lg font-semibold mb-2">Modèles de Rapports</h3>
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-2">Nom</th>
              <th className="border p-2">Module</th>
              <th className="border p-2">Format</th>
              <th className="border p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {templates.map(template => (
              <tr key={template.id}>
                <td className="border p-2">{template.name}</td>
                <td className="border p-2">{template.module}</td>
                <td className="border p-2">{template.format}</td>
                <td className="border p-2">
                  <Link to={`/generate/${template.id}`} className="bg-blue-500 text-white px-2 py-1 rounded mr-2 hover:bg-blue-600">
                    Générer
                  </Link>
                  <button className="bg-yellow-500 text-white px-2 py-1 rounded mr-2 hover:bg-yellow-600">
                    Modifier
                  </button>
                  <button className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
                    onClick={() => axios.delete(`/api/reports/template/${template.id}`)}>
                    Supprimer
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="border p-4 rounded-lg shadow">
        <h3 className="text-lg font-semibold mb-2">Rapports Générés</h3>
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-2">Nom</th>
              <th className="border p-2">Module</th>
              <th className="border p-2">Date</th>
              <th className="border p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {reports.map(report => (
              <tr key={report.id}>
                <td className="border p-2">{report.template.name}</td>
                <td className="border p-2">{report.template.module}</td>
                <td className="border p-2">{new Date(report.generatedAt).toLocaleString()}</td>
                <td className="border p-2">
                  <button className="bg-green-500 text-white px-2 py-1 rounded mr-2 hover:bg-green-600"
                    onClick={() => alert(report.data)}>
                    Aperçu
                  </button>
                  <button className="bg-gray-500 text-white px-2 py-1 rounded mr-2 hover:bg-gray-600"
                    onClick={() => generatePDF(report)}>
                    PDF
                  </button>
                  <button className="bg-gray-500 text-white px-2 py-1 rounded hover:bg-gray-600"
                    onClick={() => generateExcel(report)}>
                    Excel
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="border p-4 rounded-lg shadow">
        <h3 className="text-lg font-semibold mb-2">Statistiques</h3>
        <Bar data={chartData} options={{ responsive: true }} />
      </div>
    </div>
  );
};

export default ReportList;