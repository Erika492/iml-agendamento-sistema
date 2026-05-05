import { Component, OnInit } from '@angular/core';
import { AppointmentService } from 'src/app/services/appointment.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-canceled-appointments',
  templateUrl: './canceled-appointments.component.html',
  styleUrls: ['./canceled-appointments.component.css']
})
export class CanceledAppointmentsComponent {

  appointmentsCanceled: any[] = []

  constructor(private toastr: ToastrService, private appointmentService: AppointmentService) {}

  ngOnInit(): void {

    this.appointmentService.getAppointmentsCanceled().subscribe(
      (data) => {
        if (data.length === 0) {
          this.toastr.info('Não há agendamentos cancelados');
        }
        this.appointmentsCanceled = data;
      }
    )

  }

}
