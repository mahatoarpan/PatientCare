package com.hospitalsystem.patient_care.controller;

import com.hospitalsystem.patient_care.entity.Appointment;
import com.hospitalsystem.patient_care.entity.MedicalHistory;
import com.hospitalsystem.patient_care.entity.Patient;
import com.hospitalsystem.patient_care.service.PatientService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.Comparator;
import java.util.List;

@RestController
@RequestMapping("/patients")
@RequiredArgsConstructor
public class PatientController {

    private final PatientService patientService;

    @GetMapping
    public List<Patient> getAllPatients() {
        return patientService.getAllPatients();
    }

    @GetMapping("/{id}")
    public Patient getPatientById(@PathVariable Long id) {
        return patientService.getPatientById(id);
    }

    @GetMapping("/{id}/medical-history")
    public List<MedicalHistory> getPatientMedicalHistory(@PathVariable Long id) {
        Patient patient = patientService.getPatientById(id);
        if(patient != null) {
            return patient.getMedicalHistories()
                    .stream().sorted(Comparator.comparingLong(MedicalHistory::getId))
                    .toList();
        }
        return List.of();
    }

    @GetMapping("/{id}/appointments")
    public List<Appointment> getPatientAppointments(@PathVariable Long id) {
        Patient patient = patientService.getPatientById(id);
        if(patient != null) {
            return patient.getAppointments()
                    .stream().sorted(Comparator.comparing(Appointment::getAppointmentDate).reversed())
                    .toList();
        }
        return List.of();
    }

    @PostMapping
    public Patient createPatient(@RequestBody Patient patient) {
        return patientService.savePatient(patient);
    }

    @DeleteMapping("/{id}")
    public void deletePatient(@PathVariable Long id) {
        patientService.deletePatient(id);
    }
}
