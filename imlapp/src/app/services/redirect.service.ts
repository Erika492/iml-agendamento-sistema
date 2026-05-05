import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class RedirectService {
  constructor(private router: Router) {}

  redirectAfterDelay(url: string, delayMs: number): void {
    setTimeout(() => {
      this.router.navigate([url]);
    }, delayMs);
  }
}
