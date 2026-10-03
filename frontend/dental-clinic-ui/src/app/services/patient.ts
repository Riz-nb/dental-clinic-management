import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Patient } from '../models/patient';

@Injectable({
  providedIn: 'root'
})
export class PatientService {
  private readonly apiUrl =
    'http://localhost:5036/api/patients';

  constructor(private readonly http: HttpClient) { }

  getPatients(): Observable<Patient[]> {
    return this.http.get<Patient[]>(this.apiUrl);
  }
  createPatient(
    patient: Omit<Patient, 'id'>
  ): Observable<Patient> {
    return this.http.post<Patient>(this.apiUrl, patient);
  }
  deletePatient(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}