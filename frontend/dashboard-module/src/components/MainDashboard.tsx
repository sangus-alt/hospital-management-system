import React, { useEffect, useState } from 'react';
import axios from 'axios';
import SockJS from 'sockjs-client';
import Stomp from 'stompjs';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { Link } from 'react-router-dom';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

interface Dashboard {
  id: number;
  name: string;
  widgets: string;
}

interface Widget {
  type: string;
  module: string;
  data: any;
}

const MainDashboard: React.FC = () => {
  const [dashboard, setDashboard] = useState<Dashboard | null>(null);
  const [widgets, setWidgets] = useState<Widget[]>([]);
  const userId = 1; // Example user ID

  useEffect(() => {
    axios.get(`/api/dashboard/user/${userId}`)
      .then(response => {
        setDashboard(response.data);
        setWidgets(JSON.parse(response.data.widgets));
      })
      .catch(error => console.error('Error fetching dashboard:', error));

    const socket = new SockJS('/ws');
    const stompClient = Stomp.over(socket);
    stompClient.connect({}, () => {
      stompClient.subscribe('/topic/hospitalization-updates', () => updateWidgets());
      stompClient.subscribe('/topic/pharmacy-updates', () => updateWidgets());
    });

    return () => {
      stompClient.disconnect();
    };
  }, []);

  const updateWidgets = () => {
    // Fetch updated data for widgets
    axios.get('/api/hospitalization/rooms').then(response => {
      setWidgets(prev => prev.map(w => w.module === 'HOSPITALIZATION' ? { ...w, data: response.data } : w));
    });
    axios.get('/api/pharmacy/medications').then(response => {
      setWidgets(prev => prev.map(w => w.module === 'PHARMACY' ? { ...w, data: response.data } : w));
    });
  };

  const chartData = (data: any[]) => ({
    labels: data.map((_, i) => `Item ${i + 1}`),
    datasets: [
      {
        label: 'Données',
        data: data.map(() => Math.random() * 100),
        backgroundColor: '#3B82F6',
      },
    ],
  });

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {widgets.map((widget, index) => (
        <div key={index} className="border p-4 rounded-lg shadow">
          <h3 className="text-lg font-semibold mb-2">{widget.type}</h3>
          {widget.type === 'CHART' && (
            <Bar data={chartData(widget.data)} options={{ responsive: true }} />
          )}
          {widget.type === 'TABLE' && (
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border p-2">Donnée</th>
                  <th className="border p-2">Valeur</th>
                </tr>
              </thead>
              <tbody>
                {widget.data.map((item: any, i: number) => (
                  <tr key={i}>
                    <td className="border p-2">{item.name || item.id}</td>
                    <td className="border p-2">{JSON.stringify(item)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          <div className="mt-2">
            <Link to={`/${widget.module.toLowerCase()}`} className="bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600">
              Gérer
            </Link>
          </div>
        </div>
      ))}
      <div className="border p-4 rounded-lg shadow">
        <h3 className="text-lg font-semibold mb-2">Actions Rapides</h3>
        <div className="flex flex-col space-y-2">
          <Link to="/patients" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
            Gérer Patients
          </Link>
          <Link to="/hospitalization" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
            Gérer Hospitalisations
          </Link>
          <Link to="/pharmacy" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
            Gérer Pharmacie
          </Link>
          <Link to="/reports" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
            Gérer Rapports
          </Link>
        </div>
      </div>
    </div>
  );
};

export default MainDashboard;