package com.hospitalsystem.patient_care.controller;

import com.hospitalsystem.patient_care.entity.MedicalHistory;
import com.hospitalsystem.patient_care.service.MedicalHistoryService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/medical-histories")
@RequiredArgsConstructor
public class MedicalHistoryController {

    private final MedicalHistoryService medicalHistoryService;

    @GetMapping("/{id}")
    public MedicalHistory getHistoryById(@PathVariable Long id) {
        return medicalHistoryService.getHistoryById(id);
    }

    @PostMapping
    public MedicalHistory createHistory(@RequestBody MedicalHistory history) {
        return medicalHistoryService.saveHistory(history);
    }

//    @DeleteMapping("/{id}")
//    public void deleteHistory(@PathVariable Long id) {
//        medicalHistoryService.deleteHistory(id);
//    }
}
