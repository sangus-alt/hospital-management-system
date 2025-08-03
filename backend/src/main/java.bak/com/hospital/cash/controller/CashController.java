package com.hospital.cash.controller;

import com.hospital.cash.model.CashRegister;
import com.hospital.cash.model.CashTransaction;
import com.hospital.cash.model.CashReport;
import com.hospital.cash.service.CashService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/cash")
public class CashController {
    @Autowired
    private CashService cashService;

    @PostMapping("/register")
    public ResponseEntity<CashRegister> createCashRegister(@RequestBody CashRegister cashRegister) {
        return ResponseEntity.ok(cashService.createCashRegister(cashRegister));
    }

    @PutMapping("/register/{cashRegisterId}/close")
    public ResponseEntity<CashRegister> closeCashRegister(@PathVariable Long cashRegisterId) {
        return ResponseEntity.ok(cashService.closeCashRegister(cashRegisterId));
    }

    @PostMapping("/transaction")
    public ResponseEntity<CashTransaction> recordTransaction(@RequestBody CashTransaction transaction) {
        return ResponseEntity.ok(cashService.recordTransaction(transaction));
    }

    @PostMapping("/report")
    public ResponseEntity<CashReport> generateReport(@RequestBody List<Long> cashRegisterIds, @RequestParam String generatedBy) {
        return ResponseEntity.ok(cashService.generateReport(cashRegisterIds, generatedBy));
    }

    @GetMapping("/registers")
    public ResponseEntity<List<CashRegister>> getAllCashRegisters() {
        return ResponseEntity.ok(cashService.getAllCashRegisters());
    }

    @GetMapping("/transactions/register/{cashRegisterId}")
    public ResponseEntity<List<CashTransaction>> getTransactionsByCashRegister(@PathVariable Long cashRegisterId) {
        return ResponseEntity.ok(cashService.getTransactionsByCashRegister(cashRegisterId));
    }
}