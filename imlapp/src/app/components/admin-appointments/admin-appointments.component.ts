import { Component, OnInit } from '@angular/core';
import { AppointmentService } from 'src/app/services/appointment.service';
import { PdfService } from 'src/app/services/pdf.service';
import { saveAs } from 'file-saver';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-admin-appointments',
  templateUrl: './admin-appointments.component.html',
  styleUrls: ['./admin-appointments.component.css']
})
export class AdminAppointmentsComponent implements OnInit {
  appointments: any[] = [];

  constructor(private appointmentService: AppointmentService, private toastr: ToastrService) {}

  ngOnInit(): void {
    this.appointmentService.getAppointment().subscribe(

      (data) => {
        this.appointments = data
      },
      (error) => {
        console.error('Erro ao buscar os agendamentos:', error)
      }
    );
  }

  confirmAppointment(rowIndex: number) {

    const data = this.appointments[rowIndex];

    this.appointmentService.confirmAppointment(data).subscribe(
      (data) => {
        this.appointments[rowIndex] = data;
        this.toastr.success('Agendamento confirmado com sucesso!')
        setTimeout(() => {
            location.reload()
        }, 500)
      },
      (error) => {
        console.error('Erro ao confirmar o agendamento:', error)
        this.toastr.error('Erro ao confirmar o agendamento!')
      }
    );

  }


  confirmCancel(rowIndex: number) {
    const userConfirmed = window.confirm('Deseja realmente cancelar este agendamento?');
  
    if (userConfirmed) {
      this.cancelAppointment(rowIndex);
    }
  }
  
  confirmConfirm(rowIndex: number) {
    const userConfirmed = window.confirm('Deseja realmente confirmar este agendamento?');
  
    if (userConfirmed) {
      this.confirmAppointment(rowIndex);
    }
  }

  
  cancelAppointment(rowIndex: number) {

    const data = this.appointments[rowIndex];

    this.appointmentService.cancelAppointment(data).subscribe(
      (data) => {
        this.appointments[rowIndex] = data;
        this.toastr.success('Agendamento cancelado com sucesso!')
        setTimeout(() => {
            location.reload()
        }, 2000)
      },
      (error) => {
        console.error('Erro ao cancelar o agendamento:', error)
        this.toastr.error('Erro ao cancelar o agendamento!')
      }
    )
  }


  downloadPdfFromBase64(file: string, fileName: string): void {

    const byteCharacters = atob(file);
    const byteNumbers = new Array(byteCharacters.length);
    for (let i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i);
    }
    const byteArray = new Uint8Array(byteNumbers);

    const blob = new Blob([byteArray], { type: 'application/pdf' });

    saveAs(blob, fileName);

  }

   openPdfFromBase64(file: string) {
    const byteCharacters = atob(file);
    const byteNumbers = new Array(byteCharacters.length);
  
    for (let i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i);
    }
  
    const byteArray = new Uint8Array(byteNumbers);
    const blob = new Blob([byteArray], { type: 'application/pdf' });
  
    const url = URL.createObjectURL(blob);
  
    window.open(url, '_blank');
  }
  

}

