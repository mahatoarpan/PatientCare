package com.hospitalsystem.patient_care.controller;

import com.hospitalsystem.patient_care.dto.AppointmentRequestDTO;
import com.hospitalsystem.patient_care.entity.Appointment;
import com.hospitalsystem.patient_care.entity.Doctor;
import com.hospitalsystem.patient_care.entity.Patient;
import com.hospitalsystem.patient_care.service.AppointmentService;
import com.hospitalsystem.patient_care.service.DoctorService;
import com.hospitalsystem.patient_care.service.PatientService;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/appointments")
@RequiredArgsConstructor
public class AppointmentController {

    private final AppointmentService appointmentService;
    private final PatientService patientService;
    private final DoctorService doctorService;

    @GetMapping
    public List<Appointment> getAllAppointments() {
        return appointmentService.getAllAppointments();
    }

    @GetMapping("/{id}")
    public Appointment getAppointmentById(@PathVariable Long id) {
        return appointmentService.getAppointmentById(id);
    }

    @GetMapping("/doctor/{doctorId}/date")
    public List<Appointment> getAppointmentsByDoctorAndDate(
            @PathVariable Long doctorId,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date) {
        return appointmentService.getAppointmentsByDoctorAndDate(doctorId, date);
    }

    @PostMapping
    public Appointment createAppointment(@RequestBody AppointmentRequestDTO appointmentDTO) {
        Patient patient = patientService.getPatientById(appointmentDTO.getPatientId());
        Doctor doctor = doctorService.getDoctorById(appointmentDTO.getDoctorId());

        if(patient == null) {
            throw new RuntimeException("Patient not found");
        }
        if(doctor == null) {
            throw new RuntimeException("Doctor not found");
        }

        Appointment appointment = new Appointment();
        appointment.setPatient(patient);
        appointment.setDoctor(doctor);
        appointment.setAppointmentDate(appointmentDTO.getAppointmentDate());
        return appointmentService.saveAppointment(appointment);
    }

    @DeleteMapping("/{id}")
    public void deleteAppointment(@PathVariable Long id) {
        appointmentService.deleteAppointment(id);
    }
}
