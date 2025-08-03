package com.hospital.ris.service;

import com.hospital.ris.model.*;
import com.hospital.ris.repository.*;
import com.hospital.patient.repository.PatientRepository;
import com.hospital.facturation.repository.PrestationRepository;
import com.hospital.config.repository.UserRepository;
import org.hyperledger.fabric.gateway.Contract;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import com.hospital.config.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Service
public class RisService {
    @Autowired
    private ImagingTypeRepository imagingTypeRepository;

    @Autowired
    private ImagingExamOrderRepository examOrderRepository;

    @Autowired
    private ImageRepository imageRepository;

    @Autowired
    private ImagingResultRepository resultRepository;

    @Autowired
    private PatientRepository patientRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PrestationRepository prestationRepository;

    @Autowired
    private Contract fabricContract;

    public ImagingType createImagingType(ImagingType imagingType) {
        ImagingType savedType = imagingTypeRepository.save(imagingType);
        try {
            fabricContract.submitTransaction("logImagingTypeCreation",
                savedType.getId().toString(),
                savedType.getName(),
                LocalDateTime.now().toString());
        } catch (Exception e) {
            System.err.println("Failed to log to Fabric: " + e.getMessage());
        }
        return savedType;
    }

    public ImagingExamOrder createExamOrder(ImagingExamOrder examOrder) {
        patientRepository.findById(examOrder.getPatient().getId())
            .orElseThrow(() -> new RuntimeException("Patient not found"));
        imagingTypeRepository.findById(examOrder.getImagingType().getId())
            .orElseThrow(() -> new RuntimeException("Imaging type not found"));
        if (examOrder.getPrescriber() != null) {
            userRepository.findById(examOrder.getPrescriber().getId())
                .orElseThrow(() -> new RuntimeException("Prescriber not found"));
        }

        examOrder.setOrderNumber("IMG-" + UUID.randomUUID().toString());
        examOrder.setStatus("PENDING");
        examOrder.setCreatedAt(LocalDateTime.now());
        ImagingExamOrder savedOrder = examOrderRepository.save(examOrder);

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

    public Image uploadImage(Long examOrderId, MultipartFile file, String dicomMetadata) {
        ImagingExamOrder examOrder = examOrderRepository.findById(examOrderId)
            .orElseThrow(() -> new RuntimeException("Exam order not found"));

        String fileType = file.getContentType().toLowerCase().replace("image/", "");
        if (!fileType.matches("dicom|png|jpg|jpeg|gif")) {
            throw new RuntimeException("Unsupported file type: " + fileType);
        }

        // Simulate file storage (e.g., save to MinIO or filesystem)
        String filePath = "/images/" + UUID.randomUUID().toString() + "." + fileType;

        Image image = new Image();
        image.setExamOrder(examOrder);
        image.setFilePath(filePath);
        image.setFileType(fileType.toUpperCase());
        image.setDicomMetadata(dicomMetadata);
        image.setUploadedAt(LocalDateTime.now());

        Image savedImage = imageRepository.save(image);

        try {
            fabricContract.submitTransaction("logImageUpload",
                savedImage.getId().toString(),
                examOrder.getPatient().getUniqueId(),
                LocalDateTime.now().toString());
        } catch (Exception e) {
            System.err.println("Failed to log to Fabric: " + e.getMessage());
        }
        return savedImage;
    }

    public ImagingResult recordResult(ImagingResult result) {
        ImagingExamOrder examOrder = examOrderRepository.findById(result.getExamOrder().getId())
            .orElseThrow(() -> new RuntimeException("Exam order not found"));

        result.setRecordedAt(LocalDateTime.now());
        ImagingResult savedResult = resultRepository.save(result);

        // Update exam order status
        examOrder.setStatus("COMPLETED");
        examOrderRepository.save(examOrder);

        try {
            fabricContract.submitTransaction("logImagingResult",
                savedResult.getId().toString(),
                examOrder.getPatient().getUniqueId(),
                LocalDateTime.now().toString());
        } catch (Exception e) {
            System.err.println("Failed to log to Fabric: " + e.getMessage());
        }
        return savedResult;
    }

    private void createPrestationForExamOrder(ImagingExamOrder order) {
        com.hospital.facturation.model.Prestation prestation = new com.hospital.facturation.model.Prestation();
        prestation.setName(order.getImagingType().getName());
        prestation.setDescription(order.getImagingType().getDescription());
        prestation.setDefaultPrice(100.0); // Default price, configurable
        prestation.setPrestationClass("Standard");
        prestation.setPrestationType("Imagerie");
        prestation.setPrestationFamily(order.getImagingType().getBodyPart());
        prestation.setServiceIds(List.of(1L)); // Example service ID
        prestationRepository.save(prestation);
    }

    public List<ImagingType> getAllImagingTypes() {
        return imagingTypeRepository.findAll();
    }

    public List<ImagingExamOrder> getExamOrdersByPatient(Long patientId) {
        return examOrderRepository.findAll().stream()
            .filter(o -> o.getPatient().getId().equals(patientId))
            .toList();
    }

    public List<Image> getImagesByExamOrder(Long examOrderId) {
        return imageRepository.findAll().stream()
            .filter(i -> i.getExamOrder().getId().equals(examOrderId))
            .toList();
    }
}
