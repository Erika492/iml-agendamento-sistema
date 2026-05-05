import { Component } from '@angular/core';
import { RedirectService } from '../../services/redirect.service';

@Component({
  selector: 'app-payment-form',
  templateUrl: './payment-form.component.html',
  styleUrls: ['./payment-form.component.css']
})
export class PaymentFormComponent {
  selectedFile: File | null = null;
  constructor(private redirectService: RedirectService) {}

  onFileSelected(event: any): void {
    const fileList: FileList = event.target.files;
    this.selectedFile = fileList.length > 0 ? fileList[0] : null;
  }

  get SelectedReceipt(): boolean {
    return !!this.selectedFile;
  }

  sendForm(): void {
    this.scheduleCompleted  = true;
    this.resetscheadule();

    this.redirectService.redirectAfterDelay('/monitoring', 5000);
  }

  scheduleCompleted : boolean = false;

  resetscheadule(): void {
    setTimeout(() => {
      this.scheduleCompleted = false;
    }, 5000); 
  }

  

}
