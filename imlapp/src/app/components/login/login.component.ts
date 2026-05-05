import { Component } from '@angular/core';
import { LoginService } from 'src/app/services/login.service';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  username: string = ''
  password: string = ''

  constructor(private loginService: LoginService, private router: Router, private toastr: ToastrService) {}

  onSubmit() {
    this.loginService.login(this.username, this.password).subscribe(
      (response: any) => {
        if (response.message === 'Login bem-sucedido!' && response.token) {
          localStorage.setItem('token', response.token)
          this.toastr.success('Login bem-sucedido!')
          this.router.navigate(['/admin/dashboard'])
        } else {
          this.toastr.error('Login ou senha inválidos!')
        }
      },
      (error) => {
        this.toastr.error('Ocorreu um erro ao efetuar o login!')
      }
    )
  }
}