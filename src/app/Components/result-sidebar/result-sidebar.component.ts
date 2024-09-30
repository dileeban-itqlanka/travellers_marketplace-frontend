import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTabsModule } from '@angular/material/tabs';
import { MatSliderModule } from '@angular/material/slider';
import { MatSelectModule } from '@angular/material/select';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, FormControl } from '@angular/forms';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { CommonModule } from '@angular/common';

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
    CommonModule,
  ],
  templateUrl: './result-sidebar.component.html',
  styleUrls: ['./result-sidebar.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ResultSidebarComponent implements OnInit {
  readonly airlinesForm: FormGroup;
  readonly transfersForm: FormGroup;
  readonly wayBackForm: FormGroup;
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
      numberOfTransfers: [2],
      departureTime: [12],
      arrivalTime: [18],
    });

    this.wayBackForm = this._formBuilder.group({
      wayBackDepartureTime: [8],
      wayBackArrivalTime: [16],
    });

    this.priceForm = this._formBuilder.group({
      price: [50000],
    });
  }

  ngOnInit(): void {}

  formatLabel(value: number): string {
    if (value >= 1000) {
      return Math.round(value / 1000) + 'k';
    }
    return `${value}`;
  }

  // Helper method to return form control
  getControl(controlName: string): FormControl {
    return this.transfersForm.get(controlName) as FormControl;
  }

  getWayBackControl(controlName: string): FormControl {
    return this.wayBackForm.get(controlName) as FormControl;
  }

  getPriceControl(): FormControl {
    return this.priceForm.get('price') as FormControl;
  }

  incrementTransfers(): void {
    const currentTransfers = this.transfersForm.get('numberOfTransfers')?.value;
    if (currentTransfers < 5) {
      this.transfersForm.get('numberOfTransfers')?.setValue(currentTransfers + 1);
    }
  }

  decrementTransfers(): void {
    const currentTransfers = this.transfersForm.get('numberOfTransfers')?.value;
    if (currentTransfers > 0) {
      this.transfersForm.get('numberOfTransfers')?.setValue(currentTransfers - 1);
    }
  }

  getSelectedAirlines(): string[] {
    return Object.keys(this.airlinesForm.value).filter((key) => this.airlinesForm.value[key]);
  }
}
