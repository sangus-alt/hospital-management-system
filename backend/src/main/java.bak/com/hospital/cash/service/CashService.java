package com.hospital.cash.service;

import com.hospital.cash.model.CashRegister;
import com.hospital.cash.model.CashTransaction;
import com.hospital.cash.model.CashReport;
import com.hospital.cash.repository.CashRegisterRepository;
import com.hospital.cash.repository.CashTransactionRepository;
import com.hospital.cash.repository.CashReportRepository;
import com.hospital.patient.repository.PatientRepository;
import com.hospital.facturation.repository.FactureRepository;
import com.hospital.assurance.repository.AssuranceRepository;
import com.hospital.assurance.model.Assurance;
import com.hospital.facturation.model.Facture;
import com.hospital.config.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.hospital.config.repository.UserRepository;
import com.hospital.queue.repository.ServiceRepository;
import org.hyperledger.fabric.gateway.Contract;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Service
public class CashService {
    @Autowired
    private CashRegisterRepository cashRegisterRepository;

    @Autowired
    private CashTransactionRepository cashTransactionRepository;

    @Autowired
    private CashReportRepository cashReportRepository;

    @Autowired
    private PatientRepository patientRepository;

    @Autowired
    private FactureRepository factureRepository;

    @Autowired
    private AssuranceRepository assuranceRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ServiceRepository serviceRepository;

    @Autowired
    private Contract fabricContract;

    @Autowired
    private SimpMessagingTemplate messagingTemplate;

    public CashRegister createCashRegister(CashRegister cashRegister) {
        serviceRepository.findById(cashRegister.getService().getId())
            .orElseThrow(() -> new RuntimeException("Service not found"));
        if (cashRegister.getCashier() != null) {
            userRepository.findById(cashRegister.getCashier().getId())
                .orElseThrow(() -> new RuntimeException("Cashier not found"));
        }

        cashRegister.setName("CASH-" + UUID.randomUUID().toString());
        cashRegister.setStatus("OPEN");
        cashRegister.setOpenedAt(LocalDateTime.now());
        CashRegister savedRegister = cashRegisterRepository.save(cashRegister);

        try {
            fabricContract.submitTransaction("logCashRegisterCreation",
                savedRegister.getName(),
                savedRegister.getService().getName(),
                LocalDateTime.now().toString());
        } catch (Exception e) {
            System.err.println("Failed to log to Fabric: " + e.getMessage());
        }
        return savedRegister;
    }

    public CashRegister closeCashRegister(Long cashRegisterId) {
        CashRegister cashRegister = cashRegisterRepository.findById(cashRegisterId)
            .orElseThrow(() -> new RuntimeException("Cash register not found"));
        
        cashRegister.setStatus("CLOSED");
        cashRegister.setClosedAt(LocalDateTime.now());
        CashRegister updatedRegister = cashRegisterRepository.save(cashRegister);

        try {
            fabricContract.submitTransaction("logCashRegisterClosure",
                updatedRegister.getName(),
                LocalDateTime.now().toString());
        } catch (Exception e) {
            System.err.println("Failed to log to Fabric: " + e.getMessage());
        }
        return updatedRegister;
    }

    public CashTransaction recordTransaction(CashTransaction transaction) {
        CashRegister cashRegister = cashRegisterRepository.findById(transaction.getCashRegister().getId())
            .orElseThrow(() -> new RuntimeException("Cash register not found"));
        Facture facture = factureRepository.findById(transaction.getFacture().getId())
            .orElseThrow(() -> new RuntimeException("Facture not found"));
        patientRepository.findById(transaction.getPatient().getId())
            .orElseThrow(() -> new RuntimeException("Patient not found"));
        if (transaction.getAssurance() != null) {
            assuranceRepository.findById(transaction.getAssurance().getId())
                .orElseThrow(() -> new RuntimeException("Assurance not found"));
        }
        if (transaction.getPractitioner() != null) {
            userRepository.findById(transaction.getPractitioner().getId())
                .orElseThrow(() -> new RuntimeException("Practitioner not found"));
        }

        // Calculate patient and assurance amounts
        if (transaction.getAssurance() != null) {
            double assurancePercentage = transaction.getAssurance().getTicketModerateur();
            transaction.setAssuranceAmount(transaction.getAmount() * assurancePercentage / 100);
            transaction.setPatientAmount(transaction.getAmount() * (100 - assurancePercentage) / 100);
        } else {
            transaction.setPatientAmount(transaction.getAmount());
            transaction.setAssuranceAmount(0.0);
        }

        transaction.setCreatedAt(LocalDateTime.now());
        CashTransaction savedTransaction = cashTransactionRepository.save(transaction);

        // Update facture status
        facture.setStatus("PAID");
        factureRepository.save(facture);

        // Notify via WebSocket
        messagingTemplate.convertAndSend("/topic/cash-updates", savedTransaction);

        try {
            fabricContract.submitTransaction("logCashTransaction",
                savedTransaction.getId().toString(),
                savedTransaction.getPatient().getUniqueId(),
                transaction.getTransactionType(),
                LocalDateTime.now().toString());
        } catch (Exception e) {
            System.err.println("Failed to log to Fabric: " + e.getMessage());
        }
        return savedTransaction;
    }

    public CashReport generateReport(List<Long> cashRegisterIds, String generatedBy) {
        List<CashRegister> cashRegisters = cashRegisterRepository.findAllById(cashRegisterIds);
        if (cashRegisters.isEmpty()) {
            throw new RuntimeException("No cash registers selected");
        }

        double totalAmount = cashTransactionRepository.findAll().stream()
            .filter(t -> cashRegisterIds.contains(t.getCashRegister().getId()))
            .mapToDouble(CashTransaction::getAmount)
            .sum();

        CashReport report = new CashReport();
        report.setCashRegisters(cashRegisters);
        report.setTotalAmount(totalAmount);
        report.setGeneratedAt(LocalDateTime.now());
        report.setGeneratedBy(generatedBy);
        CashReport savedReport = cashReportRepository.save(report);

        try {
            fabricContract.submitTransaction("logCashReport",
                savedReport.getId().toString(),
                generatedBy,
                LocalDateTime.now().toString());
        } catch (Exception e) {
            System.err.println("Failed to log to Fabric: " + e.getMessage());
        }
        return savedReport;
    }

    public List<CashRegister> getAllCashRegisters() {
        return cashRegisterRepository.findAll();
    }

    public List<CashTransaction> getTransactionsByCashRegister(Long cashRegisterId) {
        return cashTransactionRepository.findAll().stream()
            .filter(t -> t.getCashRegister().getId().equals(cashRegisterId))
            .toList();
    }
}
