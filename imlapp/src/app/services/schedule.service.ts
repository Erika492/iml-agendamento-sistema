import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ScheduleService {

  private baseUrl = 'https://imlapi.onrender.com'

  constructor(private http: HttpClient) { }

  getScheduleDates(): Observable<any> {
    return this.http.get<any[]>(`${this.baseUrl}/daysAvaible`)
  }

  getScheduleTimes(date: any): Observable<any> {
    return this.http.post<any[]>(`${this.baseUrl}/hoursAvaibleByDay`, date)
}

  confirmAppointmentWithSchedule(schedule: any, token: string): Observable<any> {
    return this.http.post<any[]>(`${this.baseUrl}/confirmAppointmentWithSchedule/:${token}`, schedule)
  }

  deleteSchedule(date: string): Observable<any> {
    return this.http.delete<any[]>(`${this.baseUrl}/deleteSchedule/:${date}`)
  }

}