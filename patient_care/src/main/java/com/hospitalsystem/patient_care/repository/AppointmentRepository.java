package com.hospitalsystem.patient_care.repository;

import com.hospitalsystem.patient_care.entity.Appointment;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDateTime;
import java.util.List;

public interface AppointmentRepository extends JpaRepository<Appointment, Long> {
    // Find appointments for a doctor on a specific date
    List<Appointment> findByDoctorIdAndAppointmentDateBetween(
            Long doctorId, LocalDateTime start, LocalDateTime end
    );
}
