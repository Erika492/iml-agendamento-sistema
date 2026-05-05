import { Component, OnInit } from '@angular/core';
import { AppointmentService } from 'src/app/services/appointment.service';
import { ToastrService } from 'ngx-toastr';


@Component({
  selector: 'app-missing-appointments',
  templateUrl: './missing-appointments.component.html',
  styleUrls: ['./missing-appointments.component.css']
})
export class MissingAppointmentsComponent {

  appointmentsMissing: any[] = []

  constructor(private toastr: ToastrService, private appointmentService: AppointmentService) {}

  ngOnInit(): void {
      
      this.appointmentService.getAppointmentsMissing().subscribe(
        (data) => {
          if (data.length === 0) {
            this.toastr.info('Não há agendamentos ausentes');
          }
          this.appointmentsMissing = data;
        }
      )
  }

}
