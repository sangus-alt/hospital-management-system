package com.hospital.lims.controller;

import com.hospital.lims.model.*;
import com.hospital.lims.service.LimsService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/lims")
public class LimsController {
    @Autowired
    private LimsService limsService;

    @PostMapping("/department")
    public ResponseEntity<Department> createDepartment(@RequestBody Department department) {
        return ResponseEntity.ok(limsService.createDepartment(department));
    }

    @PostMapping("/test")
    public ResponseEntity<Test> createTest(@RequestBody Test test) {
        return ResponseEntity.ok(limsService.createTest(test));
    }

    @PostMapping("/reference-range")
    public ResponseEntity<ReferenceRange> createReferenceRange(@RequestBody ReferenceRange range) {
        return ResponseEntity.ok(limsService.createReferenceRange(range));
    }

    @PostMapping("/exam-order")
    public ResponseEntity<ExamOrder> createExamOrder(@RequestBody ExamOrder examOrder) {
        return ResponseEntity.ok(limsService.createExamOrder(examOrder));
    }

    @PostMapping("/test-result")
    public ResponseEntity<TestResult> recordTestResult(@RequestBody TestResult result) {
        return ResponseEntity.ok(limsService.recordTestResult(result));
    }

    @GetMapping("/departments")
    public ResponseEntity<List<Department>> getAllDepartments() {
        return ResponseEntity.ok(limsService.getAllDepartments());
    }

    @GetMapping("/tests")
    public ResponseEntity<List<Test>> getAllTests() {
        return ResponseEntity.ok(limsService.getAllTests());
    }

    @GetMapping("/tests/{testId}/reference-ranges")
    public ResponseEntity<List<ReferenceRange>> getReferenceRangesByTest(@PathVariable Long testId) {
        return ResponseEntity.ok(limsService.getReferenceRangesByTest(testId));
    }

    @GetMapping("/exam-orders/patient/{patientId}")
    public ResponseEntity<List<ExamOrder>> getExamOrdersByPatient(@PathVariable Long patientId) {
        return ResponseEntity.ok(limsService.getExamOrdersByPatient(patientId));
    }
}