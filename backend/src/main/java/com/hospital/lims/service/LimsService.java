package com.hospital.lims.service;

import com.hospital.lims.model.*;
import com.hospital.lims.repository.*;
import com.hospital.patient.repository.PatientRepository;
import com.hospital.facturation.repository.PrestationRepository;
import com.hospital.config.repository.UserRepository;
import org.hyperledger.fabric.gateway.Contract;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Service
public class LimsService {
    @Autowired
    private DepartmentRepository departmentRepository;

    @Autowired
    private TestRepository testRepository;

    @Autowired
    private ReferenceRangeRepository referenceRangeRepository;

    @Autowired
    private ExamOrderRepository examOrderRepository;

    @Autowired
    private TestResultRepository testResultRepository;

    @Autowired
    private PatientRepository patientRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PrestationRepository prestationRepository;

    @Autowired
    private Contract fabricContract;

    public Department createDepartment(Department department) {
        Department savedDepartment = departmentRepository.save(department);
        try {
            fabricContract.submitTransaction("logDepartmentCreation",
                savedDepartment.getId().toString(),
                savedDepartment.getName(),
                LocalDateTime.now().toString());
        } catch (Exception e) {
            System.err.println("Failed to log to Fabric: " + e.getMessage());
        }
        return savedDepartment;
    }

    public Test createTest(Test test) {
        departmentRepository.findById(test.getDepartment().getId())
            .orElseThrow(() -> new RuntimeException("Department not found"));
        Test savedTest = testRepository.save(test);
        try {
            fabricContract.submitTransaction("logTestCreation",
                savedTest.getId().toString(),
                savedTest.getName(),
                LocalDateTime.now().toString());
        } catch (Exception e) {
            System.err.println("Failed to log to Fabric: " + e.getMessage());
        }
        return savedTest;
    }

    public ReferenceRange createReferenceRange(ReferenceRange range) {
        testRepository.findById(range.getTest().getId())
            .orElseThrow(() -> new RuntimeException("Test not found"));
        if (!range.getSex().matches("M|F|Both")) {
            throw new RuntimeException("Invalid sex value");
        }
        ReferenceRange savedRange = referenceRangeRepository.save(range);
        try {
            fabricContract.submitTransaction("logReferenceRangeCreation",
                savedRange.getId().toString(),
                savedRange.getTest().getName(),
                LocalDateTime.now().toString());
        } catch (Exception e) {
            System.err.println("Failed to log to Fabric: " + e.getMessage());
        }
        return savedRange;
    }

    public ExamOrder createExamOrder(ExamOrder examOrder) {
        patientRepository.findById(examOrder.getPatient().getId())
            .orElseThrow(() -> new RuntimeException("Patient not found"));
        if (examOrder.getPrescriber() != null) {
            userRepository.findById(examOrder.getPrescriber().getId())
                .orElseThrow(() -> new RuntimeException("Prescriber not found"));
        }
        examOrder.getTests().forEach(test -> testRepository.findById(test.getId())
            .orElseThrow(() -> new RuntimeException("Test not found")));
        
        examOrder.setOrderNumber("EXAM-" + UUID.randomUUID().toString());
        examOrder.setStatus("PENDING");
        examOrder.setCreatedAt(LocalDateTime.now());
        ExamOrder savedOrder = examOrderRepository.save(examOrder);
        
        // Link to Facturation module
        createPrestationForExamOrder(savedOrder);
        
        try {
            fabricContract.submitTransaction("logExamOrderCreation",
                savedOrder.getOrderNumber(),
                savedOrder.getPatient().getUniqueId(),
                LocalDateTime.now().toString());
        } catch (Exception e) {
            System.err.println("Failed to log to Fabric: " + e.getMessage());
        }
        return savedOrder;
    }

    public TestResult recordTestResult(TestResult result) {
        ExamOrder order = examOrderRepository.findById(result.getExamOrder().getId())
            .orElseThrow(() -> new RuntimeException("Exam order not found"));
        Test test = testRepository.findById(result.getTest().getId())
            .orElseThrow(() -> new RuntimeException("Test not found"));
        
        // Determine status based on reference range
        List<ReferenceRange> ranges = referenceRangeRepository.findAll().stream()
            .filter(r -> r.getTest().getId().equals(test.getId()))
            .toList();
        String status = "ABNORMAL";
        for (ReferenceRange range : ranges) {
            if ((range.getSex().equals("Both") || range.getSex().equals(order.getPatient().getGender()))
                && order.getPatient().getAge() >= range.getMinAge()
                && order.getPatient().getAge() <= range.getMaxAge()
                && result.getResultValue() >= range.getMinValue()
                && result.getResultValue() <= range.getMaxValue()) {
                status = "NORMAL";
                break;
            }
        }
        result.setStatus(status);
        result.setRecordedAt(LocalDateTime.now());
        TestResult savedResult = testResultRepository.save(result);
        
        // Update ExamOrder status if all tests have results
        long completedTests = testResultRepository.findAll().stream()
            .filter(r -> r.getExamOrder().getId().equals(order.getId()))
            .count();
        if (completedTests == order.getTests().size()) {
            order.setStatus("COMPLETED");
            examOrderRepository.save(order);
        }
        
        try {
            fabricContract.submitTransaction("logTestResult",
                savedResult.getId().toString(),
                order.getPatient().getUniqueId(),
                LocalDateTime.now().toString());
        } catch (Exception e) {
            System.err.println("Failed to log to Fabric: " + e.getMessage());
        }
        return savedResult;
    }

    private void createPrestationForExamOrder(ExamOrder order) {
        // Create a prestation for each test in the exam order
        order.getTests().forEach(test -> {
            com.hospital.facturation.model.Prestation prestation = new com.hospital.facturation.model.Prestation();
            prestation.setName(test.getName());
            prestation.setDescription(test.getDescription());
            prestation.setDefaultPrice(50.0); // Default price, configurable
            prestation.setPrestationClass("Standard");
            prestation.setPrestationType("Analyse");
            prestation.setPrestationFamily(test.getDepartment().getName());
            prestation.setServiceIds(List.of(1L)); // Example service ID
            prestationRepository.save(prestation);
        });
    }

    public List<Department> getAllDepartments() {
        return departmentRepository.findAll();
    }

    public List<Test> getAllTests() {
        return testRepository.findAll();
    }

    public List<ReferenceRange> getReferenceRangesByTest(Long testId) {
        return referenceRangeRepository.findAll().stream()
            .filter(r -> r.getTest().getId().equals(testId))
            .toList();
    }

    public List<ExamOrder> getExamOrdersByPatient(Long patientId) {
        return examOrderRepository.findAll().stream()
            .filter(o -> o.getPatient().getId().equals(patientId))
            .toList();
    }
}
