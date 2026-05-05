import { Component } from '@angular/core'
import { HttpClient } from '@angular/common/http'
import { getAppointByCPF } from 'src/app/models/getAppointmentByCPF'
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-monitoring',
  templateUrl: './monitoring.component.html',
  styleUrls: ['./monitoring.component.css']
})
export class MonitoringComponent {
  cpf: string = ''
  private baseUrl = 'https://imlapi.onrender.com'
  isHidden = false
  response: getAppointByCPF[] = []
  formAppointment: any;
  formattedCPF: string = '';


  constructor(private http: HttpClient, private toastr: ToastrService) {}

  
  CPFformat(event: any) {
    const input = event.target as HTMLInputElement;
    let value = input.value.replace(/\D/g, ''); // Remove all non-digits
  
    // Format the CPF with dots and hyphen
    if (value.length > 3) {
      value = value.substring(0, 3) + '.' + value.substring(3);
    }
    if (value.length > 7) {
      value = value.substring(0, 7) + '.' + value.substring(7);
    }
    if (value.length > 11) {
      value = value.substring(0, 11) + '-' + value.substring(11, 14);
    }
  
    this.formattedCPF = value; // Update the formattedCPF property
  }
  

  searchAppointmentsWithCPForProtocol() {

    if (!this.formattedCPF) {
      this.toastr.error('Informe um CPF')
      return
    }
  
    const requestData = { cpf: this.formattedCPF }
  
    this.http.post<getAppointByCPF[]>(`${this.baseUrl}/monitoring`, requestData).subscribe((data: getAppointByCPF[]) => {
      this.response = data
      this.isHidden = data.length >= 1
  
      if (data.length === 0) {
        this.toastr.error('Não há agendamentos para este CPF')
      }
    })
  }
}