import { Component, OnInit, signal } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { Patient } from './models/patient';
import { PatientService } from './services/patient';

@Component({
  selector: 'app-root',
  imports: [ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {
  patients = signal<Patient[]>([]);

  patientForm = new FormGroup({
    firstName: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    }),

    lastName: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    }),

    dateOfBirth: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    }),

    phoneNumber: new FormControl('', {
      nonNullable: true
    })
  });

  constructor(
    private readonly patientService: PatientService
  ) { }

  ngOnInit(): void {
    this.patientService.getPatients().subscribe({
      next: (patients) => {
        this.patients.set(patients);
      },
      error: (error) => {
        console.error('Could not load patients', error);
      }
    });
  }

  onSubmit(): void {
    if (this.patientForm.invalid) {
      return;
    }

    const newPatient = this.patientForm.getRawValue();

    this.patientService.createPatient(newPatient).subscribe({
      next: (savedPatient) => {
        this.patients.update(currentPatients => [
          ...currentPatients,
          savedPatient
        ]);

        this.patientForm.reset();
      },
      error: (error) => {
        console.error('Could not create patient', error);
      }
    });
  }
  deletePatient(id: number): void {
    this.patientService.deletePatient(id).subscribe({
      next: () => {
        this.patients.update(currentPatients =>
          currentPatients.filter(patient => patient.id !== id)
        );
      },
      error: (error) => {
        console.error('Could not delete patient', error);
      }
    });
  }
}