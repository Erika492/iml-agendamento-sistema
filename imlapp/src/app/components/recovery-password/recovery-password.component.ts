import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-recovery-password',
  templateUrl: './recovery-password.component.html',
  styleUrls: ['./recovery-password.component.css']
})

export class RecoveryPasswordComponent implements OnInit {

  formRecoveryPassword!: FormGroup;
  private baseUrl = 'https://imlapi.onrender.com'

  constructor(private formBuilder: FormBuilder, private toastr: ToastrService, private http: HttpClient, private router: Router) { }


  ngOnInit(): void {
    
    this.formRecoveryPassword = this.formBuilder.group({
      email: ['', [Validators.required, Validators.email]],
    })

  }

  onSubmit() {
    const recoveryPasswordData = {
      email: this.formRecoveryPassword.get('email')?.value,
    }

    if (this.formRecoveryPassword.get('email')?.invalid) {
      this.toastr.error('Preencha todos os campos!')
      return
    }

    this.http.post(`${this.baseUrl}/request-password-reset`, recoveryPasswordData).subscribe(
      (response: any) => {
        if (response.message === "E-mail de recuperação de senha enviado com sucesso!") {
          this.toastr.success("E-mail de recuperação de senha enviado com sucesso!")
          setTimeout(() => {
            this.router.navigate(['/admin/login'])
          }, 1000)
        } 
      },
      (error) => {
        this.toastr.error('Erro ao enviar e-mail!')
      }
    )
  }

}
