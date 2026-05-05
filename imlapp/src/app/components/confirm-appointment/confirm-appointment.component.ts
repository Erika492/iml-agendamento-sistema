import { Component, OnInit } from '@angular/core';
import { ScheduleService } from 'src/app/services/schedule.service';
import { ToastrService } from 'ngx-toastr';
import { AppointmentService } from 'src/app/services/appointment.service';
import { Router } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-confirm-appointment',
  templateUrl: './confirm-appointment.component.html',
  styleUrls: ['./confirm-appointment.component.css'],
})
export class ConfirmAppointmentComponent implements OnInit {
  schedule: any[] = [];
  availableHours: any[] = [];
  dataSelected: string | undefined;
  hourSelected: string | undefined;
  token: string = '';
  private baseUrl = 'https://imlapi.onrender.com';

  constructor(
    private scheduleService: ScheduleService,
    private toastr: ToastrService,
    private appointmentService: AppointmentService,
    private router: Router,
    private route: ActivatedRoute,
    private http: HttpClient
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe((params) => {
      this.token = params['token'];
    });

    this.scheduleService.getScheduleDates().subscribe(
      (data) => {
        this.schedule = data;
      },
      (error) => {
        console.error('Erro ao buscar os agendamentos:', error);
      }
    );
  }

  selectDate(event: any) {
    this.dataSelected = event.target.value;

    const date = {
      date: this.dataSelected,
    };

    this.scheduleService.getScheduleTimes(date).subscribe(
      (data) => {
        this.availableHours = data;
      },
      (error) => {
        console.error('Erro ao buscar os horários disponíveis:', error);
      }
    );
  }

  selectHour(event: any) {
    this.hourSelected = event.target.value;
  }

  confirmSchedule() {
    const scheduleData = {
      date: this.dataSelected,
      hour: this.hourSelected,
    };

    if (this.dataSelected === undefined || this.hourSelected === undefined) {
      this.toastr.error('Selecione uma data e um horário!');
    }

    this.http
      .post(
        `${this.baseUrl}/confirmAppointmentWithSchedule/${this.token}`,
        scheduleData
      )
      .subscribe(
        (response: any) => {
          if (response.message == 'Horário confirmado com sucesso!') {
            this.toastr.success('Horário confirmado com sucesso!');
            setTimeout(() => {
              this.router.navigate(['/home']);
            }, 1000);
          } else {
            this.toastr.error(
              'Não foi possível confirmar o horário, tente novamente'
            );
          }
        },
        (error) => {
          this.toastr.error('Ocorreu um erro');
        }
      );
  }
}
