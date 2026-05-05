import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CepService } from 'src/app/services/cep.service';// Importe o serviço CepService

@Component({
  selector: 'app-form.component',
  templateUrl: './address-form.component.html',
  styleUrls: ['./address-form.component.css']
})
export class AddressFormComponent {
  Form2: FormGroup;

  constructor(
    private formBuilder: FormBuilder,
    private cepService: CepService // Injete o serviço CepService
  ) {
    this.Form2 = this.formBuilder.group({
      cep: ['', Validators.required],
      rua: ['', Validators.required],
      bairro: ['', Validators.required],
      numero: ['', Validators.required],
      complemento: [''],
      cidade: ['', Validators.required],
      estado: ['', Validators.required],
    });
  }

  verificarFormulario2(): boolean {
    return this.Form2.valid;
  }
  pesquisarCEP(event: any) {
    const cepValue = event.target.value;
    this.cepService.buscarCEP(cepValue).subscribe(
      (data) => {
        if (!data.erro) {
          this.Form2.patchValue({
            rua: data.logradouro,
            bairro: data.bairro,
            cidade: data.localidade,
            estado: data.uf
          });
        } else {
          alert("CEP não encontrado.");
        }
      },
      (error) => {
        console.error(error);
        alert("Erro ao buscar CEP. Verifique a conexão ou tente novamente mais tarde.");
      }
    );
  }
  
}
