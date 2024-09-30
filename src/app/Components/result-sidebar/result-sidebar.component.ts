import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTabsModule } from '@angular/material/tabs';
import { MatSliderModule } from '@angular/material/slider';
import { MatSelectModule } from '@angular/material/select';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatCheckboxModule } from '@angular/material/checkbox';

@Component({
  selector: 'app-result-sidebar',
  standalone: true,
  imports: [
    MatIconModule,
    MatButtonModule,
    MatCheckboxModule,
    FormsModule,
    MatTabsModule,
    MatSliderModule,
    MatSelectModule,
    ReactiveFormsModule,
  ],
  templateUrl: './result-sidebar.component.html',
  styleUrls: ['./result-sidebar.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ResultSidebarComponent implements OnInit {
  readonly airlinesForm: FormGroup;
  readonly transfersForm: FormGroup;
  readonly priceForm: FormGroup;
  checked: boolean = false;
  private readonly _formBuilder = inject(FormBuilder);

  constructor() {
    this.airlinesForm = this._formBuilder.group({
      'AIR INDIA': false,
      'CATHAY PACIFIC': false,
      'CHINA EASTERN AIRLINES': false,
      'EMIRATES': false,
      'ETIHAD AIRWAYS': false,
    });

    this.transfersForm = this._formBuilder.group({
      numberOfTransfers: [2],  // Default number of transfers
    });

    this.priceForm = this._formBuilder.group({
      price: [50000], // Set default price for the ticket slider
    });
  }

  ngOnInit(): void {}

  formatLabel(value: number): string {
    if (value >= 1000) {
      return Math.round(value / 1000) + 'k';
    }
    return `${value}`;
  }

  // Logic to increase or decrease the number of transfers
  incrementTransfers(): void {
    const currentTransfers = this.transfersForm.get('numberOfTransfers')?.value;
    if (currentTransfers < 5) { // Set maximum transfers to 5
      this.transfersForm.get('numberOfTransfers')?.setValue(currentTransfers + 1);
    }
  }

  decrementTransfers(): void {
    const currentTransfers = this.transfersForm.get('numberOfTransfers')?.value;
    if (currentTransfers > 0) { // Set minimum transfers to 0
      this.transfersForm.get('numberOfTransfers')?.setValue(currentTransfers - 1);
    }
  }

  getSelectedAirlines(): string[] {
    return Object.keys(this.airlinesForm.value).filter((key) => this.airlinesForm.value[key]);
  }
}
