package com.hospitalsystem.patient_care.repository;

import com.hospitalsystem.patient_care.entity.Doctor;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface DoctorRepository extends JpaRepository<Doctor, Long> {
    // Fetch doctors by specialization
    List<Doctor> findBySpecializationIgnoreCase(String specialization);
}
