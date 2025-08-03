import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import jsPDF from 'jspdf';
import * as XLSX from 'xlsx';

interface Report {
  id: number;
  template: { name: string; module: string; format: string };
  data: string;
  generatedAt: string;
}

const ReportGenerator: React.FC = () => {
  const { templateId } = useParams<{ templateId: string }>();
  const navigate = useNavigate();
  const [report, setReport] = useState<Report | null>(null);
  const userId = 1; // Example user ID

  useEffect(() => {
    axios.post(`/api/reports/generate/${templateId}`, {}, { params: { userId } })
      .then(response => setReport(response.data))
      .catch(error => console.error('Error generating report:', error));
  }, [templateId]);

  const exportReport = (format: string) => {
    if (!report) return;
    if (format === 'PDF') {
      const doc = new jsPDF();
      doc.text(`Rapport: ${report.template.name}`, 10, 10);
      doc.text(`Module: ${report.template.module}`, 10, 20);
      doc.text(`Données: ${report.data}`, 10, 30);
      doc.save(`report_${report.id}.pdf`);
    } else if (format === 'EXCEL') {
      const ws = XLSX.utils.json_to_sheet(JSON.parse(report.data));
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, 'Report');
      XLSX.writeFile(wb, `report_${report.id}.xlsx`);
    } else if (format === 'CSV') {
      const ws = XLSX.utils.json_to_sheet(JSON.parse(report.data));
      const csv = XLSX.utils.sheet_to_csv(ws);
      const blob = new Blob([csv], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `report_${report.id}.csv`;
      a.click();
    }
  };

  return (
    <div className="space-y-4">
      {report ? (
        <>
          <h3 className="text-lg font-semibold">Rapport: {report.template.name}</h3>
          <p>Module: {report.template.module}</p>
          <p>Généré le: {new Date(report.generatedAt).toLocaleString()}</p>
          <div className="border p-4 rounded-lg">
            <pre>{report.data}</pre>
          </div>
          <div className="flex space-x-4">
            <button className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
              onClick={() => alert(report.data)}>
              Aperçu
            </button>
            <button className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
              onClick={() => exportReport('PDF')}>
              Exporter PDF
            </button>
            <button className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
              onClick={() => exportReport('EXCEL')}>
              Exporter Excel
            </button>
            <button className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
              onClick={() => exportReport('CSV')}>
              Exporter CSV
            </button>
            <button className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
              onClick={() => navigate('/')}>
              Annuler
            </button>
          </div>
        </>
      ) : (
        <p>Chargement...</p>
      )}
    </div>
  );
};

export default ReportGenerator;