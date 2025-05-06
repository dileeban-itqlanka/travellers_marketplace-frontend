import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-payment-dialog',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './payment-dialog.component.html',
  styleUrl: './payment-dialog.component.scss'
})
export class PaymentDialogComponent {
  currentStep = 1;

  goToStep(step: number) {
    this.currentStep = step;
  }
}
