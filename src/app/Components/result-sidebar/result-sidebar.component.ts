import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTabsModule } from '@angular/material/tabs';
import { MatSliderModule } from '@angular/material/slider';
import { MatSelectModule } from '@angular/material/select';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { FlightService } from '../../Services/Flight/flight.service';
import { UtilityService } from '../../Services/Utility/utility.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-result-sidebar',
  standalone: true,
  imports: [
    MatIconModule,
    CommonModule,
    MatButtonModule,
    MatCheckboxModule,
    FormsModule,
    MatTabsModule,
    MatSliderModule,
    MatSelectModule,
    ReactiveFormsModule,
  ],
  templateUrl: './result-sidebar.component.html',
  styleUrl: './result-sidebar.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ResultSidebarComponent {
  readonly airlinesForm: FormGroup;
  private readonly _formBuilder = inject(FormBuilder);
  toppings = new FormControl('');
  toppingList: string[] = [
    'Sri Lankan',
    'Qatar',
    'Emirates',
    'Singapore',
    'Fits',
    'Air Asia',
  ];
  airports: any[] = [];
  form: FormGroup | undefined;
  maxTransfers: number = 2; // Default value

  constructor(
    private flightService: FlightService,
    private utilityService: UtilityService
  ) {
    this.airlinesForm = this._formBuilder.group({
      'AIR INDIA': false,
      'CATHAY PACIFIC': false,
      'CHINA EASTERN AIRLINES': false,
      EMIRATES: false,
      'ETIHAD AIRWAYS': false,
    });
  }
  checked: any;
  formatLabel(value: number): string {
    if (value >= 1000) {
      return Math.round(value / 1000) + 'k';
    }

    return `${value}`;
  }

  ngOnInit() {
    this.form = new FormGroup({
      departure: new FormControl(null, Validators.required), // For Airport From
      destination: new FormControl(null, Validators.required), // For Airport To
    });
    this.fetch();
  }

  fetch() {
    this.utilityService.fetchAirports().subscribe(
      (data) => {
        this.airports = data;
      },
      (error) => {
        console.error('Error fetching airport data', error);
      }
    );
  }

  incrementTransfers(): void {
    if (this.maxTransfers < 4) {
      // Set an upper limit if needed
      this.maxTransfers++;
    }
  }

  decrementTransfers(): void {
    if (this.maxTransfers > 0) {
      // Prevent going below 0
      this.maxTransfers--;
    }
  }
}
