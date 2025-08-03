package com.hospital.ris.controller;

import com.hospital.ris.model.*;
import com.hospital.ris.service.RisService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/api/ris")
public class RisController {
    @Autowired
    private RisService risService;

    @PostMapping("/imaging-type")
    public ResponseEntity<ImagingType> createImagingType(@RequestBody ImagingType imagingType) {
        return ResponseEntity.ok(risService.createImagingType(imagingType));
    }

    @PostMapping("/exam-order")
    public ResponseEntity<ImagingExamOrder> createExamOrder(@RequestBody ImagingExamOrder examOrder) {
        return ResponseEntity.ok(risService.createExamOrder(examOrder));
    }

    @PostMapping("/exam-order/{examOrderId}/image")
    public ResponseEntity<Image> uploadImage(
            @PathVariable Long examOrderId,
            @RequestParam("file") MultipartFile file,
            @RequestParam(value = "dicomMetadata", required = false) String dicomMetadata) {
        return ResponseEntity.ok(risService.uploadImage(examOrderId, file, dicomMetadata));
    }

    @PostMapping("/result")
    public ResponseEntity<ImagingResult> recordResult(@RequestBody ImagingResult result) {
        return ResponseEntity.ok(risService.recordResult(result));
    }

    @GetMapping("/imaging-types")
    public ResponseEntity<List<ImagingType>> getAllImagingTypes() {
        return ResponseEntity.ok(risService.getAllImagingTypes());
    }

    @GetMapping("/exam-orders/patient/{patientId}")
    public ResponseEntity<List<ImagingExamOrder>> getExamOrdersByPatient(@PathVariable Long patientId) {
        return ResponseEntity.ok(risService.getExamOrdersByPatient(patientId));
    }

    @GetMapping("/exam-orders/{examOrderId}/images")
    public ResponseEntity<List<Image>> getImagesByExamOrder(@PathVariable Long examOrderId) {
        return ResponseEntity.ok(risService.getImagesByExamOrder(examOrderId));
    }
}