package com.hospital.patient.service;

import com.hospital.patient.model.Patient;
import com.hospital.patient.repository.PatientRepository;
import org.hyperledger.fabric.gateway.Contract;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class PatientService {
    @Autowired
    private PatientRepository patientRepository;

    @Autowired
    private Contract fabricContract;

    public Patient createPatient(Patient patient) {
        Patient savedPatient = patientRepository.save(patient);
        // Log to Hyperledger Fabric
        try {
            fabricContract.submitTransaction("logPatientCreation", 
                savedPatient.getUniqueId(), 
                savedPatient.getFirstName() + " " + savedPatient.getLastName(),
                LocalDateTime.now().toString());
        } catch (Exception e) {
            // Log error but don't fail the operation
            System.err.println("Failed to log to Fabric: " + e.getMessage());
        }
        return savedPatient;
    }

    public Optional<Patient> getPatientById(Long id) {
        return patientRepository.findById(id);
    }

    public Optional<Patient> getPatientByUniqueId(String uniqueId) {
        return patientRepository.findByUniqueId(uniqueId);
    }

    public List<Patient> getAllPatients() {
        return patientRepository.findAll();
    }

    public Patient updatePatient(Long id, Patient patientDetails) {
        Patient patient = patientRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Patient not found"));
        patient.setFirstName(patientDetails.getFirstName());
        patient.setLastName(patientDetails.getLastName());
        patient.setGender(patientDetails.getGender());
        patient.setDateOfBirth(patientDetails.getDateOfBirth());
        patient.setNationality(patientDetails.getNationality());
        patient.setIdType(patientDetails.getIdType());
        patient.setIdNumber(patientDetails.getIdNumber());
        patient.setAddress(patientDetails.getAddress());
        patient.setPhone(patientDetails.getPhone());
        patient.setEmail(patientDetails.getEmail());
        patient.setEmergencyContactPhone(patientDetails.getEmergencyContactPhone());
        patient.setPhotoPath(patientDetails.getPhotoPath());
        patient.setDepartment(patientDetails.getDepartment());
        
        Patient updatedPatient = patientRepository.save(patient);
        // Log to Hyperledger Fabric
        try {
            fabricContract.submitTransaction("logPatientUpdate", 
                updatedPatient.getUniqueId(), 
                updatedPatient.getFirstName() + " " + updatedPatient.getLastName(),
                LocalDateTime.now().toString());
        } catch (Exception e) {
            System.err.println("Failed to log to Fabric: " + e.getMessage());
        }
        return updatedPatient;
    }

    public void deletePatient(Long id) {
        Patient patient = patientRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Patient not found"));
        patientRepository.delete(patient);
        // Log to Hyperledger Fabric
        try {
            fabricContract.submitTransaction("logPatientDeletion", 
                patient.getUniqueId(), 
                patient.getFirstName() + " " + patient.getLastName(),
                LocalDateTime.now().toString());
        } catch (Exception e) {
            System.err.println("Failed to log to Fabric: " + e.getMessage());
        }
    }
}