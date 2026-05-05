import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CpfValidatorService {

  constructor() { }

  validateCpf(cpf: string): boolean {
    cpf = cpf.replace(/\D/g, '')
    if (cpf.length !== 11) {
      return false
    }

    if (/^(\d)\1+$/.test(cpf)) {
      return false;
    }

    let sum = 0
    for (let i = 0; i < 9; i++) {
      sum += parseInt(cpf.charAt(i)) * (10 - i)
    }
    let rest = 11 - (sum % 11)
    let verifyingDigit = rest >= 10 ? 0 : rest

    sum = 0
    for (let i = 0; i < 10; i++) {
      sum += parseInt(cpf.charAt(i)) * (11 - i)
    }

    rest = 11 - (sum % 11)
    let verifyingDigit2 = rest >= 10 ? 0 : rest

    if (parseInt(cpf.charAt(9)) === verifyingDigit && parseInt(cpf.charAt(10)) === verifyingDigit2) {
      return true
    } else {
      return false
    }

  }
}