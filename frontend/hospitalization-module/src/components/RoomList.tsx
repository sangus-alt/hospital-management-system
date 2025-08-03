import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import SockJS from 'sockjs-client';
import Stomp from 'stompjs';
import jsPDF from 'jspdf';

interface Service {
  id: number;
  name: string;
}

interface Room {
  id: number;
  number: string;
  service: { id: number; name: string };
  type: string;
  beds: Bed[];
}

interface Bed {
  id: number;
  number: string;
  status: string;
}

interface Hospitalization {
  id: number;
  patient: { firstName: string; lastName: string };
  admissionDate: string;
}

const RoomList: React.FC = () => {
  const [services, setServices] = useState<Service[]>([]);
  const [rooms, setRooms] = useState<Room[]>([]);
  const [hospitalizations, setHospitalizations] = useState<Hospitalization[]>([]);

  useEffect(() => {
    axios.get('/api/queue/services')
      .then(response => setServices(response.data))
      .catch(error => console.error('Error fetching services:', error));
    axios.get('/api/hospitalization/rooms')
      .then(response => setRooms(response.data))
      .catch(error => console.error('Error fetching rooms:', error));
    axios.get('/api/hospitalization/hospitalizations')
      .then(response => setHospitalizations(response.data))
      .catch(error => console.error('Error fetching hospitalizations:', error));

    // Setup WebSocket
    const socket = new SockJS('/ws');
    const stompClient = Stomp.over(socket);
    stompClient.connect({}, () => {
      stompClient.subscribe('/topic/hospitalization-updates', message => {
        const hospitalization = JSON.parse(message.body);
        setHospitalizations(prev => [...prev.filter(h => h.id !== hospitalization.id), hospitalization]);
      });
    });

    return () => {
      stompClient.disconnect();
    };
  }, []);

  const getHospitalizationForBed = (bedId: number) => {
    return hospitalizations.find(h => h.bed.id === bedId && !h.dischargeDate);
  };

  const generateHospitalizationForm = (hospitalizationId: number) => {
    const hospitalization = hospitalizations.find(h => h.id === hospitalizationId);
    if (!hospitalization) return;

    const doc = new jsPDF();
    doc.text('Fiche d’Hospitalisation', 10, 10);
    doc.text(`Patient: ${hospitalization.patient.firstName} ${hospitalization.patient.lastName}`, 10, 20);
    doc.text(`Date d’Admission: ${new Date(hospitalization.admissionDate).toLocaleString()}`, 10, 30);
    doc.text(`Lit: ${hospitalization.bed.number}`, 10, 40);
    doc.text(`Chambre: ${hospitalization.bed.room.number}`, 10, 50);
    doc.text(`Service: ${hospitalization.bed.room.service.name}`, 10, 60);
    doc.save(`hospitalization_form_${hospitalizationId}.pdf`);
  };

  return (
    <div>
      <Link to="/room/add" className="bg-blue-500 text-white px-4 py-2 rounded mb-4 inline-block">
        Ajouter une Chambre
      </Link>
      <Link to="/admit" className="bg-blue-500 text-white px-4 py-2 rounded mb-4 inline-block ml-2">
        Admettre un Patient
      </Link>
      {services.map(service => (
        <div key={service.id} className="mb-8">
          <h3 className="text-xl font-bold">{service.name}</h3>
          <p>
            Chambres: {rooms.filter(r => r.service.id === service.id).length} |
            Lits Libres: {rooms.filter(r => r.service.id === service.id).flatMap(r => r.beds).filter(b => b.status === 'FREE').length} |
            Lits Occupés: {rooms.filter(r => r.service.id === service.id).flatMap(r => r.beds).filter(b => b.status === 'OCCUPIED').length} |
            Lits Hors Service: {rooms.filter(r => r.service.id === service.id).flatMap(r => r.beds).filter(b => b.status === 'OUT_OF_SERVICE').length}
          </p>
          <div className="grid grid-cols-3 gap-4">
            {rooms
              .filter(r => r.service.id === service.id)
              .map(room => (
                <div key={room.id} className="border p-4">
                  <h4 className="font-bold">{room.number} ({room.type})</h4>
                  <div className="flex flex-wrap">
                    {room.beds.map(bed => {
                      const hospitalization = getHospitalizationForBed(bed.id);
                      return (
                        <div
                          key={bed.id}
                          className={`m-2 p-2 border rounded relative ${bed.status === 'FREE' ? 'bg-green-100' : bed.status === 'OCCUPIED' ? 'bg-red-100' : 'bg-gray-100'}`}
                          title={hospitalization ? `Patient: ${hospitalization.patient.firstName} ${hospitalization.patient.lastName}\nAdmission: ${new Date(hospitalization.admissionDate).toLocaleString()}` : 'Lit Libre'}
                        >
                          <svg width="50" height="50" viewBox="0 0 100 100">
                            <rect x="10" y="30" width="80" height="40" fill={bed.status === 'FREE' ? 'green' : bed.status === 'OCCUPIED' ? 'red' : 'gray'} />
                            <rect x="20" y="40" width="20" height="20" fill="white" />
                          </svg>
                          <span>{bed.number}</span>
                          {hospitalization && (
                            <div>
                              <button
                                onClick={() => generateHospitalizationForm(hospitalization.id)}
                                className="bg-blue-500 text-white px-2 py-1 rounded mt-2"
                              >
                                Fiche Hosp.
                              </button>
                              <Link to={`/discharge/${hospitalization.id}`} className="bg-red-500 text-white px-2 py-1 rounded mt-2 ml-2">
                                Sortie
                              </Link>
                              <Link to={`/transfer/${hospitalization.id}`} className="bg-yellow-500 text-white px-2 py-1 rounded mt-2 ml-2">
                                Transfert
                              </Link>
                              <Link to={`/release/${hospitalization.id}`} className="bg-gray-500 text-white px-2 py-1 rounded mt-2 ml-2">
                                Décharge
                              </Link>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default RoomList;