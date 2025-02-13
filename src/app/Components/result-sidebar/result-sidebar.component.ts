import { ChangeDetectionStrategy, Component, EventEmitter, inject, Input, Output } from '@angular/core';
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
  @Input() airlines: string[] = [];
  @Input() stops: number[] = [];
  @Input() departureTimes: string[] = [];
  readonly airlinesForm: FormGroup;
  @Output() filtersChanged = new EventEmitter<any>();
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
  maxTransfers: number = 2; // Default value
  form: FormGroup;
  selectedAirports: string[] = [];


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
    this.form = new FormGroup({
      departure: new FormControl(null, Validators.required), // For Airport From
      destination: new FormControl(null, Validators.required), // For Airport To
    });
    this.fetch();
  }
  checked: any;
  flightchecked: any;
  formatLabel(value: number): string {
    if (value >= 1000) {
      return Math.round(value / 1000) + 'k';
    }

    return `${value}`;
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

  emitFilters() {
    const airlines = Object.keys(this.airlinesForm.value).filter(
      (key) => this.airlinesForm.value[key]
    );
    const filters = {
      airlines,
      airports: this.selectedAirports,
      maxTransfers: this.maxTransfers,
    };
    this.filtersChanged.emit(filters);
  }


  incrementTransfers(): void {
    if (this.maxTransfers < 4) {
      this.maxTransfers++;
      this.emitFilters();
    }
  }

  decrementTransfers(): void {
    if (this.maxTransfers > 0) {
      this.maxTransfers--;
      this.emitFilters();
    }
  }
}
