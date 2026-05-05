import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-days-form',
  templateUrl: './days-form.component.html',
  styleUrls: ['./days-form.component.css']
})
export class DaysFormComponent {
  meuForm: FormGroup;

  constructor(private formBuilder: FormBuilder) {
    this.meuForm = this.formBuilder.group({
      selectedDate: ['', Validators.required],
      selectedTime: ['', Validators.required]
    });
  }

  verificarFormulario(): boolean {
    return this.meuForm.valid;
  }
}
