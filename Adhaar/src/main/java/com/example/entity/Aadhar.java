package com.example.entity;

import com.fasterxml.jackson.annotation.JsonBackReference;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.*;

@Entity
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class Aadhar {

    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "aadhar_seq")
    @SequenceGenerator(name = "aadhar_seq", sequenceName = "aadhar_sequence", allocationSize = 1)
    private Long id;

    @NotBlank(message = "Aadhar number is required")
    @Size(min = 12, max = 12, message = "Aadhar must be 12 digits")
    @Pattern(regexp = "\\d{12}", message = "Aadhar must contain only digits")
    @Column(unique = true, nullable = false)
    private String aadharNumber;

    @NotBlank(message = "Address is required")
    private String address;

    @OneToOne
    @JoinColumn(name = "person_id", referencedColumnName = "id")
    @JsonBackReference
    private Person person;
}
