import { Component } from '@angular/core';
import { MatDialogModule } from '@angular/material/dialog';  

@Component({
  selector: 'app-baggage-conditions-dialog',
  standalone: true,
  imports: [MatDialogModule],  
  templateUrl: './baggage-conditions-dialog.component.html',
  styleUrls: ['./baggage-conditions-dialog.component.scss']
})
export class BaggageConditionsDialogComponent {
  unit = 'kg';

  toggleUnit(newUnit: string): void {
      this.unit = newUnit;
  }
}

