package com.hospital.consultation.service;

import com.hospital.consultation.model.Consultation;
import com.hospital.consultation.repository.ConsultationRepository;
import com.hospital.patient.model.Patient;
import com.hospital.patient.repository.PatientRepository;
import org.hyperledger.fabric.gateway.Contract;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class ConsultationService {
    @Autowired
    private ConsultationRepository consultationRepository;

    @Autowired
    private PatientRepository patientRepository;

    @Autowired
    private Contract fabricContract;

    public Consultation createConsultation(Consultation consultation) {
        Patient patient = patientRepository.findById(consultation.getPatient().getId())
            .orElseThrow(() -> new RuntimeException("Patient not found"));
        consultation.setPatient(patient);
        Consultation savedConsultation = consultationRepository.save(consultation);
        
        // Log to Hyperledger Fabric
        try {
            fabricContract.submitTransaction("logConsultationCreation",
                patient.getUniqueId(),
                consultation.getConsultationType(),
                LocalDateTime.now().toString());
        } catch (Exception e) {
            System.err.println("Failed to log to Fabric: " + e.getMessage());
        }
        return savedConsultation;
    }

    public Optional<Consultation> getConsultationById(Long id) {
        return consultationRepository.findById(id);
    }

    public List<Consultation> getConsultationsByPatientId(Long patientId) {
        return consultationRepository.findByPatientId(patientId);
    }

    public List<Consultation> searchConsultations(String uniqueId, String searchTerm) {
        return consultationRepository.searchByPatientCriteria(uniqueId, searchTerm);
    }

    public Consultation updateConsultation(Long id, Consultation consultationDetails) {
        Consultation consultation = consultationRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Consultation not found"));
        consultation.setConsultationType(consultationDetails.getConsultationType());
        consultation.setStartTime(consultationDetails.getStartTime());
        consultation.setEndTime(consultationDetails.getEndTime());
        consultation.setDepartment(consultationDetails.getDepartment());
        consultation.setDoctorName(consultationDetails.getDoctorName());
        consultation.setAccompanyingPersonName(consultationDetails.getAccompanyingPersonName());
        consultation.setAccompanyingPersonPhone(consultationDetails.getAccompanyingPersonPhone());
        consultation.setOrigin(consultationDetails.getOrigin());
        consultation.setPatientStatus(consultationDetails.getPatientStatus());
        consultation.setClinicalDocument(consultationDetails.getClinicalDocument());
        
        Consultation updatedConsultation = consultationRepository.save(consultation);
        // Log to Hyperledger Fabric
        try {
            fabricContract.submitTransaction("logConsultationUpdate",
                consultation.getPatient().getUniqueId(),
                consultation.getConsultationType(),
                LocalDateTime.now().toString());
        } catch (Exception e) {
            System.err.println("Failed to log to Fabric: " + e.getMessage());
        }
        return updatedConsultation;
    }

    public void deleteConsultation(Long id) {
        Consultation consultation = consultationRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Consultation not found"));
        consultationRepository.delete(consultation);
        // Log to Hyperledger Fabric
        try {
            fabricContract.submitTransaction("logConsultationDeletion",
                consultation.getPatient().getUniqueId(),
                consultation.getConsultationType(),
                LocalDateTime.now().toString());
        } catch (Exception e) {
            System.err.println("Failed to log to Fabric: " + e.getMessage());
        }
    }
}