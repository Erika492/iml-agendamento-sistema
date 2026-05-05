import { Component, OnInit } from '@angular/core';
import { AppointmentService } from 'src/app/services/appointment.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-today-appointments',
  templateUrl: './today-appointments.component.html',
  styleUrls: ['./today-appointments.component.css']
})
export class TodayAppointmentsComponent implements OnInit {

  appointmentsToday: any[] = []
  private baseUrl = 'https://imlapi.onrender.com';

  constructor(private appointmentService: AppointmentService, private toastr: ToastrService) { }

  ngOnInit(): void { 

    this.appointmentService.getAppointmentsToday().subscribe(
      (data) => {
        this.appointmentsToday = data;
        if (data.length === 0) {
          this.toastr.info('Não há agendamentos para hoje');
        }
      },
      (error) => {
        this.toastr.error('Erro ao buscar os agendamentos');
        console.error(error)
      }
    )
  }


  confirmAppointment(rowIndex: number) {

    const data = this.appointmentsToday[rowIndex];

    this.appointmentService.confirmAppointment(data).subscribe(
      (data) => {
        this.appointmentsToday[rowIndex] = data;
        this.toastr.success('Agendamento finalizado com sucesso!')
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


  confirmMissedAppointment(rowIndex: number) {

    const appointmentData = this.appointmentsToday[rowIndex];
    const userConfirmed = window.confirm('Deseja realmente cancelar este agendamento?');

    if (userConfirmed) {
      this.appointmentService.missedAppointment(appointmentData).subscribe(
        (response: any) => {
          if (response.message == "Status alterado para não compareceu") {
            this.toastr.success('Status alterado para não compareceu!')
          }
        }, (error) => {
          this.toastr.error('Erro ao cancelar o agendamento!')
        }  
      ) 
    }
  }

  confirmConfirm(rowIndex: number) {
    const userConfirmed = window.confirm('Deseja realmente finalizar este agendamento?');

    if (userConfirmed) {
      this.appointmentService.finishAppointment(this.appointmentsToday[rowIndex]).subscribe(
        (response: any) => {
          if (response.message == "Status alterado para finalizado") {
            this.toastr.success('Agendamento finalizado com sucesso!')
            setTimeout(() => {
              location.reload()
            }, 500)
          }
        } , (error) => {
          this.toastr.error('Erro ao finalizar o agendamento!')
        }
      )
      this.confirmAppointment(rowIndex);
    }
  }


  cancelAppointment(rowIndex: number) {

    const data = this.appointmentsToday[rowIndex];

    this.appointmentService.cancelAppointment(data).subscribe(
      (data) => {
        this.appointmentsToday[rowIndex] = data;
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

}