import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';

interface Facture {
  id: number;
  factureNumber: string;
  patient: { firstName: string; lastName: string };
  praticienName: string;
  primaryAssurance: { assurance: { name: string }; ticketModerateur: { patientPercentage: number } };
  complementaryAssurance: { assurance: { name: string }; ticketModerateur: { patientPercentage: number } };
  prestationIds: number[];
  prestationGroupIds: number[];
  totalAmount: number;
  patientAmount: number;
  assuranceAmount: number;
  remainingAmount: number;
  status: string;
  cashierName: string;
  additionalInfo: string;
  createdAt: string;
  updatedAt: string;
}

interface Prestation {
  id: number;
  name: string;
  defaultPrice: number;
  prestationClass: string;
}

interface PrestationGroup {
  id: number;
  name: string;
  groupPrice: number;
}

const FactureDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [facture, setFacture] = useState<Facture | null>(null);
  const [prestations, setPrestations] = useState<Prestation[]>([]);
  const [prestationGroups, setPrestationGroups] = useState<PrestationGroup[]>([]);

  useEffect(() => {
    axios.get(`/api/factures/${id}`)
      .then(response => setFacture(response.data))
      .catch(error => console.error('Error fetching facture:', error));
    axios.get('/api/factures/prestations')
      .then(response => setPrestations(response.data))
      .catch(error => console.error('Error fetching prestations:', error));
    axios.get('/api/factures/prestation-groups')
      .then(response => setPrestationGroups(response.data))
      .catch(error => console.error('Error fetching prestation groups:', error));
  }, [id]);

  if (!facture) return <div>Loading...</div>;

  return (
    <div className="space-y-4">
      <h3 className="text-xl font-bold">Détails de la Facture</h3>
      <div>
        <h4 className="font-bold">Facture Standard</h4>
        <p><strong>Numéro :</strong> {facture.factureNumber}</p>
        <p><strong>Patient :</strong> {facture.patient.firstName} {facture.patient.lastName}</p>
        <p><strong>Praticien :</strong> {facture.praticienName}</p>
        <p><strong>Assurance Principale :</strong> {facture.primaryAssurance ? facture.primaryAssurance.assurance.name : 'Aucune'}</p>
        <p><strong>Assurance Complémentaire :</strong> {facture.complementaryAssurance ? facture.complementaryAssurance.assurance.name : 'Aucune'}</p>
        <p><strong>Prestations :</strong></p>
        <ul>
          {facture.prestationIds.map(id => {
            const prestation = prestations.find(p => p.id === id);
            return prestation ? <li key={id}>{prestation.name} ({prestation.defaultPrice} - {prestation.prestationClass})</li> : null;
          })}
        </ul>
        <p><strong>Groupes de Prestations :</strong></p>
        <ul>
          {facture.prestationGroupIds.map(id => {
            const group = prestationGroups.find(g => g.id === id);
            return group ? <li key={id}>{group.name} ({group.groupPrice})</li> : null;
          })}
        </ul>
        <p><strong>Montant Total :</strong> {facture.totalAmount}</p>
        <p><strong>Part Patient :</strong> {facture.patientAmount}</p>
        <p><strong>Part Assurance :</strong> {facture.assuranceAmount}</p>
        <p><strong>Reste à Payer :</strong> {facture.remainingAmount}</p>
        <p><strong>Statut :</strong> {facture.status}</p>
        <p><strong>Caissier :</strong> {facture.cashierName || 'N/A'}</p>
        <p><strong>Informations Additionnelles :</strong> {facture.additionalInfo || 'N/A'}</p>
        <p><strong>Date de Création :</strong> {facture.createdAt}</p>
        <p><strong>Dernière Mise à Jour :</strong> {facture.updatedAt || 'N/A'}</p>
        <p><strong>Structure :</strong> Hôpital Général</p>
      </div>
      <div>
        <h4 className="font-bold">Proforma</h4>
        <p><strong>Numéro Proforma :</strong> {facture.factureNumber.replace('FAC', 'PROF')}</p>
        <p><strong>Patient :</strong> {facture.patient.firstName} {facture.patient.lastName}</p>
        <p><strong>Montant Total :</strong> {facture.totalAmount}</p>
        <p><strong>Prestations :</strong></p>
        <ul>
          {facture.prestationIds.map(id => {
            const prestation = prestations.find(p => p.id === id);
            return prestation ? <li key={id}>{prestation.name} ({prestation.defaultPrice})</li> : null;
          })}
          {facture.prestationGroupIds.map(id => {
            const group = prestationGroups.find(g => g.id === id);
            return group ? <li key={id}>{group.name} ({group.groupPrice})</li> : null;
          })}
        </ul>
      </div>
      <div>
        <h4 className="font-bold">Reçu (Petit Ticket)</h4>
        <p><strong>Numéro Reçu :</strong> {facture.factureNumber.replace('FAC', 'REC')}</p>
        <p><strong>Patient :</strong> {facture.patient.firstName} {facture.patient.lastName}</p>
        <p><strong>Montant Payé :</strong> {facture.patientAmount}</p>
        <p><strong>Date :</strong> {facture.updatedAt || facture.createdAt}</p>
        <p><strong>Caissier :</strong> {facture.cashierName || 'N/A'}</p>
      </div>
    </div>
  );
};

export default FactureDetails;