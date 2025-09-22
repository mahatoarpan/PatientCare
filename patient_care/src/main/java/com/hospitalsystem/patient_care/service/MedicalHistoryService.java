package com.hospitalsystem.patient_care.service;

import com.hospitalsystem.patient_care.entity.MedicalHistory;
import com.hospitalsystem.patient_care.repository.MedicalHistoryRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class MedicalHistoryService {

    private final MedicalHistoryRepository medicalHistoryRepository;

    public List<MedicalHistory> getAllHistories() {
        return medicalHistoryRepository.findAll();
    }

    public MedicalHistory getHistoryById(Long id) {
        return medicalHistoryRepository.findById(id).orElse(null);
    }

    public MedicalHistory saveHistory(MedicalHistory history) {
        return medicalHistoryRepository.save(history);
    }

    public void deleteHistory(Long id) {
        medicalHistoryRepository.deleteById(id);
    }
}
