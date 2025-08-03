import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import SockJS from 'sockjs-client';
import Stomp from 'stompjs';
import jsPDF from 'jspdf';

interface QueueTicket {
  id: number;
  ticketNumber: string;
  patient: { firstName: string; lastName: string };
  service: { name: string };
  orderNumber: number;
  priority: string;
  status: string;
}

interface Service {
  id: number;
  name: string;
}

const QueueDashboard: React.FC = () => {
  const [services, setServices] = useState<Service[]>([]);
  const [tickets, setTickets] = useState<QueueTicket[]>([]);
  const [currentTicket, setCurrentTicket] = useState<QueueTicket | null>(null);

  useEffect(() => {
    // Fetch services and tickets
    axios.get('/api/queue/services')
      .then(response => setServices(response.data))
      .catch(error => console.error('Error fetching services:', error));
    axios.get('/api/queue/tickets')
      .then(response => setTickets(response.data))
      .catch(error => console.error('Error fetching tickets:', error));

    // Setup WebSocket
    const socket = new SockJS('/ws');
    const stompClient = Stomp.over(socket);
    stompClient.connect({}, () => {
      stompClient.subscribe('/topic/queue-updates', message => {
        const ticket = JSON.parse(message.body);
        setTickets(prev => [...prev.filter(t => t.id !== ticket.id), ticket]);
        if (ticket.status === 'IN_PROGRESS') {
          setCurrentTicket(ticket);
          speakTicket(ticket);
        }
      });
      stompClient.subscribe('/user/queue/notifications', message => {
        alert(message.body);
      });
    });

    return () => {
      stompClient.disconnect();
    };
  }, []);

  const speakTicket = (ticket: QueueTicket) => {
    const utterance = new SpeechSynthesisUtterance(
      `Ticket numéro ${ticket.ticketNumber}, service ${ticket.service.name}`
    );
    utterance.lang = 'fr-FR';
    window.speechSynthesis.speak(utterance);
  };

  const callNextTicket = (serviceId: number) => {
    axios.post(`/api/queue/service/${serviceId}/call-next`)
      .then(response => {
        setCurrentTicket(response.data);
        speakTicket(response.data);
      })
      .catch(error => console.error('Error calling next ticket:', error));
  };

  const updateTicketStatus = (ticketId: number, status: string) => {
    axios.put(`/api/queue/ticket/${ticketId}/status`, status)
      .then(response => setTickets(prev => [...prev.filter(t => t.id !== ticketId), response.data]))
      .catch(error => console.error('Error updating ticket status:', error));
  };

  const generatePDF = (serviceId: number) => {
    const doc = new jsPDF();
    const serviceTickets = tickets.filter(t => t.service.id === serviceId);
    doc.text(`File d'Attente - ${serviceTickets[0]?.service.name || 'Service'}`, 10, 10);
    serviceTickets.forEach((ticket, index) => {
      doc.text(
        `${ticket.orderNumber}. ${ticket.patient.firstName} ${ticket.patient.lastName} - ${ticket.ticketNumber} (${ticket.priority}, ${ticket.status})`,
        10,
        20 + index * 10
      );
    });
    doc.save(`queue_${serviceId}.pdf`);
  };

  return (
    <div>
      <Link to="/ticket/add" className="bg-blue-500 text-white px-4 py-2 rounded mb-4 inline-block">
        Créer un Ticket
      </Link>
      {currentTicket && (
        <div className="bg-yellow-100 p-4 mb-4">
          <h3 className="font-bold">Ticket en cours :</h3>
          <p>{`Ticket ${currentTicket.ticketNumber} - ${currentTicket.patient.firstName} ${currentTicket.patient.lastName} (${currentTicket.service.name})`}</p>
        </div>
      )}
      {services.map(service => (
        <div key={service.id} className="mb-8">
          <h3 className="text-xl font-bold">{service.name}</h3>
          <button
            onClick={() => callNextTicket(service.id)}
            className="bg-green-500 text-white px-4 py-2 rounded mb-2"
          >
            Appeler le Ticket Suivant
          </button>
          <button
            onClick={() => generatePDF(service.id)}
            className="bg-blue-500 text-white px-4 py-2 rounded mb-2 ml-2"
          >
            Imprimer la File
          </button>
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-200">
                <th className="border p-2">Numéro d'Ordre</th>
                <th className="border p-2">Patient</th>
                <th className="border p-2">Ticket</th>
                <th className="border p-2">Priorité</th>
                <th className="border p-2">Statut</th>
                <th className="border p-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {tickets
                .filter(t => t.service.id === service.id)
                .sort((a, b) => a.orderNumber - b.orderNumber)
                .map(ticket => (
                  <tr key={ticket.id}>
                    <td className="border p-2">{ticket.orderNumber}</td>
                    <td className="border p-2">{ticket.patient.firstName} {ticket.patient.lastName}</td>
                    <td className="border p-2">{ticket.ticketNumber}</td>
                    <td className="border p-2">{ticket.priority}</td>
                    <td className="border p-2">{ticket.status}</td>
                    <td className="border p-2">
                      {ticket.status === 'WAITING' && (
                        <button
                          onClick={() => updateTicketStatus(ticket.id, 'IN_PROGRESS')}
                          className="text-blue-500 mr-2"
                        >
                          Appeler
                        </button>
                      )}
                      {ticket.status === 'IN_PROGRESS' && (
                        <button
                          onClick={() => updateTicketStatus(ticket.id, 'SEEN')}
                          className="text-green-500 mr-2"
                        >
                          Vu
                        </button>
                      )}
                      {ticket.status === 'SEEN' && (
                        <button
                          onClick={() => updateTicketStatus(ticket.id, 'EXITED')}
                          className="text-red-500"
                        >
                          Sorti
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      ))}
    </div>
  );
};

export default QueueDashboard;