import { Component, OnInit } from '@angular/core'
import { HttpClient, HttpHeaders  } from '@angular/common/http'
import { ToastrService } from 'ngx-toastr'
import { FormGroup, FormBuilder, Validators } from '@angular/forms'
import { Router } from '@angular/router'
import { ScheduleService } from 'src/app/services/schedule.service'

@Component({
  selector: 'app-timeline-admin',
  templateUrl: './timeline-admin.component.html',
  styleUrls: ['./timeline-admin.component.css']
})

export class TimelineAdminComponent implements OnInit {

  formDate! : FormGroup
  date: string = ''
  schedule: any = []
  scheduleData: any

  private baseUrl = 'https://imlapi.onrender.com'

  constructor(private http: HttpClient, private toastr: ToastrService, private formBuilder: FormBuilder, private router: Router, private scheduleService: ScheduleService) { }

  ngOnInit(): void {
    this.formDate = this.formBuilder.group({
      date: ['', [Validators.required]]
    })

    this.scheduleService.getScheduleDates().subscribe(
      (data) => {
        this.schedule = data;
      },
      (error) => {
        console.error('Erro ao buscar os agendamentos:', error);
      }
    );

  }

  formatDate(event: any) {
    const input = event.target as HTMLInputElement
    let value = input.value.replace(/\D/g, '') 
  
    if (value.length > 8) {
      value = value.slice(0, 8) 
    }
  
    if (value.length >= 2) {
      value = `${value.substring(0, 2)}-${value.substring(2)}`
    }
  
    if (value.length >= 5) {
      value = `${value.substring(0, 5)}-${value.substring(5)}`
    }
  
    this.formDate.get('date')?.setValue(value, { emitEvent: false });
  }

  // getAtualDate() {
  //   const date = new Date()
  //   const day = date.getDate()
  //   const month = date.getMonth() + 1
  //   const year = date.getFullYear()

  //   const dayString = day < 10 ? `0${day}` : `${day}`
  //   const monthString = month < 10 ? `0${month}` : `${month}`

  //   const currentDate = `${dayString}/${monthString}/${year}`
  //   return currentDate
  // }

  
  
  onSubmit() {

    if (this.formDate.invalid) {
      this.toastr.error('Informe uma data!')
      return
    }

    // if (this.formDate.get('date')?.value < this.getAtualDate()) {
    //   this.toastr.error('Não é possível inserir uma data passada')
    //   return
    // }

    const dateData = {
      date: this.formDate.get('date')?.value
    }

    this.http.post(`${this.baseUrl}/createDate`, dateData).subscribe(
      (response: any) => {
        if (response.message === "Horários cadastrados com sucesso") {
          this.toastr.success('Horários cadastrados com sucesso!')
          setTimeout(() => {
            location.reload()
          }, 500)
        } else if (response.message === "Esta data já está cadastrada") {
          this.toastr.error('Já existem horários cadastrados para essa data!')
        }
      },
      (error: any) => {
        this.toastr.error('Erro ao cadastrar data!')
      }
    )
  }

  deleteSchedule(rowIndex: number) {
  const date = this.schedule[rowIndex].date;

  // Display a confirmation dialog
  const userConfirmed = window.confirm('Deseja realmente excluir esta data?');

  if (userConfirmed) {
    // If the user confirmed, proceed with deletion
    this.http
      .delete(`${this.baseUrl}/deleteSchedule/${date}`)
      .subscribe(
        (response: any) => {
          if (response.message === 'Horários deletados com sucesso') {
            this.toastr.success('Horários deletados com sucesso');
            setTimeout(() => {
              location.reload();
            }, 500);
          } else if (
            response.message === 'Esta data não está cadastrada'
          ) {
            this.toastr.error('Esta data não está cadastrada');
          }
        },
        (error: any) => {
          this.toastr.error('Erro ao deletar horários!');
        }
      );
  }
}
}
