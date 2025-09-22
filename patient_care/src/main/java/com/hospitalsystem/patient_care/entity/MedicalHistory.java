package com.hospitalsystem.patient_care.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class MedicalHistory {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String condition;
    private String treatment;

    @ManyToOne
    @JoinColumn(name = "patient_id")
    private Patient patient;
}
