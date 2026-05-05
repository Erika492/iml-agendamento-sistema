import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AppointmentService {

    private baseUrl = 'https://imlapi.onrender.com';

  constructor(private http: HttpClient) { }

  getAppointment(): Observable<any> {
    return this.http.get<any[]>(`${this.baseUrl}/appointments`);
  }

  getAppointmentsToday(): Observable<any> {
    return this.http.get<any[]>(`${this.baseUrl}/appointmentsToday`);
  }

  getAppointmentsCanceled(): Observable<any> {
    return this.http.get<any[]>(`${this.baseUrl}/appointmentsCanceled`);
  }

  getAppointmentsMissing(): Observable<any> {
    return this.http.get<any[]>(`${this.baseUrl}/appointmentsAbsent`);
  }

  confirmAppointment(appointmentData: any): Observable<any> {
    return this.http.patch<any[]>(`${this.baseUrl}/confirmAppointment`, appointmentData);
  }

  cancelAppointment(appointmentData: any): Observable<any> {
    return this.http.patch<any[]>(`${this.baseUrl}/cancelAppointment`, appointmentData);
  }

  confirmAppointmentWithSchedule(scheduleData: any): Observable<any> {
    return this.http.post<any[]>(`${this.baseUrl}/confirmAppointmentWithSchedule`, scheduleData);
  }

  missedAppointment(appointmentData: any): Observable<any> {
    return this.http.patch<any[]>(`${this.baseUrl}/missedAppointment`, appointmentData);
  }

  finishAppointment(appointmentData: any): Observable<any> {
    return this.http.patch<any[]>(`${this.baseUrl}/finishAppointment`, appointmentData);
  }

}
