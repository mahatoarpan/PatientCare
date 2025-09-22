package com.hospitalsystem.patient_care.repository;

import com.hospitalsystem.patient_care.entity.Patient;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PatientRepository extends JpaRepository<Patient, Long> { }
