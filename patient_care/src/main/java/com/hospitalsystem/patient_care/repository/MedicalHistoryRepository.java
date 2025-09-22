package com.hospitalsystem.patient_care.repository;

import com.hospitalsystem.patient_care.entity.MedicalHistory;
import org.springframework.data.jpa.repository.JpaRepository;

public interface MedicalHistoryRepository extends JpaRepository<MedicalHistory, Long> { }
