import { Component, Renderer2, ElementRef, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CepService } from 'src/app/services/cep.service';
import { ToastrService } from 'ngx-toastr';
import { RedirectService } from 'src/app/services/redirect.service';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { CpfValidatorService } from 'src/app/services/cpf-validator.service';

@Component({
  selector: 'app-scheadule-form',
  templateUrl: './scheadule-form.component.html',
  styleUrls: ['./scheadule-form.component.css']
})
export class ScheaduleFormComponent implements OnInit {
  formAppointment!: FormGroup;
  selectedFile: File | null = null;
  base64Pdf: string | null = null;
  private baseUrl = 'https://imlapi.onrender.com'

  constructor(private formBuilder: FormBuilder, private cepService: CepService, private toastr: ToastrService, private redirectService: RedirectService, private renderer: Renderer2, private el: ElementRef, private http: HttpClient, private router: Router, private cpfValidatorService: CpfValidatorService) {

  }

  ngOnInit(): void {
    this.formAppointment = this.formBuilder.group({
      fullName: ['', Validators.required], // Use Validators conforme necessário
      cpf: ['', Validators.required],
      phone: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      cep: ['', Validators.required],
      street: ['', Validators.required],
      district: ['', Validators.required],
      number: ['', Validators.required],
      complement: [''],
      city: ['', Validators.required],
      state: ['', Validators.required],
      file: ['', Validators.required],
    })
  }

  onFileSelected(event: any): void {
    const file: File = event.target.files[0]
    if (file) {

      const fileName = file.name.split('.')
      const fileExtension = fileName[fileName.length - 1].toLocaleLowerCase()

      if (fileExtension == 'pdf') {

        const reader = new FileReader()
        reader.onload = () => {
          const base64Data = reader.result as string
          const base64WithoutHeader = base64Data.split(',')[1]
          this.base64Pdf = base64WithoutHeader
        }
        reader.readAsDataURL(file)

      } else {
        this.toastr.error('Por favor, anexe um arquivo PDF')
        return 
      }

    }
  }
  get SelectedReceipt(): boolean {
    return !!this.selectedFile;
  }

  scheduleCompleted: boolean = false;

  resetscheadule(): void {
    setTimeout(() => {
      this.scheduleCompleted = false;
    }, 5000);
  }

  verificarFormulario(): boolean {
    return this.formAppointment.valid;
  }


  pesquisarCEP(event: any) {
    const cepValue = event.target.value;
    this.cepService.buscarCEP(cepValue).subscribe(
      (data) => {
        if (!data.erro) {
          this.formAppointment.patchValue({
            street: data.logradouro,
            district: data.bairro,
            city: data.localidade,
            state: data.uf,
          });
        }
      },
      (error) => {
        console.error(error);
        this.toastr.error('Não foi possível buscar o CEP, preencha os campos manualmente.')
      }
    );
  }

  CPFformat(event: any) {
    const input = event.target as HTMLInputElement;
    let value = input.value.replace(/\D/g, ''); // Remove todos os não dígitos
    if (value.length > 3) {
      value = value.substring(0, 3) + '.' + value.substring(3);
    }
    if (value.length > 7) {
      value = value.substring(0, 7) + '.' + value.substring(7);
    }
    if (value.length > 11) {
      value = value.substring(0, 11) + '-' + value.substring(11, 13);
    }
    this.formAppointment.get('cpf')?.setValue(value, { emitEvent: false }); // Atualiza o valor sem disparar eventos
  }

  phoneformat(event: any) {
    const input = event.target as HTMLInputElement;
    let value = input.value.replace(/\D/g, ''); // Remove todos os não dígitos
    if (value.length === 11) {
      value = `(${value.substring(0, 2)}) ${value.substring(2, 7)}-${value.substring(7, 11)}`;
    } else if (value.length === 10) {
      value = `(${value.substring(0, 2)}) ${value.substring(2, 6)}-${value.substring(6, 10)}`;
    } else if (value.length === 9) {
      value = `${value.substring(0, 1)} ${value.substring(1, 5)}-${value.substring(5, 9)}`;
    } else if (value.length === 8) {
      value = `${value.substring(0, 4)}-${value.substring(4, 8)}`;
    }
    this.formAppointment.get('phone')?.setValue(value, { emitEvent: false }); // Atualiza o valor sem disparar eventos
  }


  sendForm() {

    if (!this.base64Pdf) {
      this.toastr.error('Por favor, anexe o comprovante de pagamento')
      return;
    }

    const cpf = this.formAppointment.get('cpf')?.value
    if (!this.cpfValidatorService.validateCpf(cpf)) {
      this.toastr.error('Insira um CPF válido')
      return
    }

    const AppointmentData = {
      fullName: this.formAppointment.get('fullName')?.value,
      cpf: this.formAppointment.get('cpf')?.value,
      email: this.formAppointment.get('email')?.value,
      phone: this.formAppointment.get('phone')?.value,
      cep: this.formAppointment.get('cep')?.value,
      street: this.formAppointment.get('street')?.value,
      district: this.formAppointment.get('district')?.value,
      number: this.formAppointment.get('number')?.value,
      complement: this.formAppointment.get('complement')?.value,
      city: this.formAppointment.get('city')?.value,
      state: this.formAppointment.get('state')?.value,
      file: this.base64Pdf
    }

    return this.http.post(`${this.baseUrl}/newAppointment`, AppointmentData).subscribe(
      (response: any) => {
        if (response.message === 'Já existe um agendamento para essa pessoa.') {
          this.toastr.error('Já existe um agendamento com esse CPF.');
        } else if (response.message === 'Adicionado com sucesso!') {
          this.toastr.success('Agendamento criado com sucesso!');
          this.router.navigate(['/']);
        }
      },
      (error) => {
        this.toastr.error('Não foi possível criar o agendamento');
      }
    )
  }
}