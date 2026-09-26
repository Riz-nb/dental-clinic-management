import { Component, OnInit, signal } from '@angular/core';
import { Patient } from './models/patient';
import { PatientService } from './services/patient';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {
  patients = signal<Patient[]>([]);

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
}