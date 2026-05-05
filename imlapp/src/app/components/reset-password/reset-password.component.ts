import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-reset-password',
  templateUrl: './reset-password.component.html',
  styleUrls: ['./reset-password.component.css']
})
export class ResetPasswordComponent implements OnInit {

  newPassword: string = '';
  confirmPassword: string = '';
  token: string = '';

  passwordRequirements = {
    lowercase: false,
    uppercase: false,
    number: false,
    special: false
  };

  passwordMatchError: boolean = false;

 
  private baseUrl = 'https://imlapi.onrender.com';

  constructor(private http: HttpClient, private toastr: ToastrService, private router: Router, private route: ActivatedRoute) { }

  checkPasswordRequirements() {
    const newPassword = this.newPassword;
    this.passwordRequirements.lowercase = /[a-z]/.test(newPassword);
    this.passwordRequirements.uppercase = /[A-Z]/.test(newPassword);
    this.passwordRequirements.number = /[0-9]/.test(newPassword);
    this.passwordRequirements.special = /[!@#$%^&*()_+{}\[\]:;<>,.?~\\-]/.test(newPassword);
    this.checkPasswordMatch();
  }

  checkPasswordMatch() {
    this.passwordMatchError = this.newPassword !== this.confirmPassword;
  }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
       this.token = params['token'];
    })
  }

  resetPassword() {
   
    if (this.newPassword !== this.confirmPassword) {
      this.toastr.error('As senhas não conferem')
      return;
    }

    const resetPasswordData = {
      password: this.newPassword,
      confirmPassword: this.confirmPassword
    }

    this.http.post(`${this.baseUrl}/reset-password/${this.token}`, resetPasswordData)
      .subscribe(
        (response: any) => {
          if (response.message == "Senha redefinida com sucesso!") {
            this.toastr.success('Senha atualizada com sucesso!');
            this.router.navigate(['/login']); 
          } else {
            this.toastr.error('Não foi possível atualizar a senha, tente novamente.');
          }
        },
        (error) => {
          this.toastr.error('Ocorreu um erro ao redefinir a senha');
        }
      );
  }
}
