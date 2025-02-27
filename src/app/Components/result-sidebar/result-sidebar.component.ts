import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  inject,
  Input,
  Output,
} from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTabsModule } from '@angular/material/tabs';
import { MatSliderModule } from '@angular/material/slider';
import { MatSelectModule } from '@angular/material/select';
import { FormBuilder, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { CommonModule } from '@angular/common';
import { MatDividerModule } from '@angular/material/divider';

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
    MatDividerModule
  ],
  templateUrl: './result-sidebar.component.html',
  styleUrl: './result-sidebar.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ResultSidebarComponent {
  @Input() carriers: any[] = [];
  @Input() stops: number[] = [];
  @Input() departureTimes: string[] = [];
  private readonly _formBuilder = inject(FormBuilder);
  @Output() filtersChanged = new EventEmitter<any[]>();
  selectedCarriers: string[] = [];

  onCarrierChange(carrier: string, event: Event) {
    const inputElement = event.target as HTMLInputElement;

    if (inputElement) {
      if (inputElement.checked) {
        this.selectedCarriers.push(carrier);
        console.log('airline', carrier);
      } else {
        this.selectedCarriers = this.selectedCarriers.filter(
          (c) => c !== carrier
        );
      }

      this.filtersChanged.emit(this.selectedCarriers);
    }
  }

  getAirlineLogoUrl(iataCode: string): string {
    if (iataCode === '8D' || iataCode === 'FITS AVIATION  PVT  LTD') {
      return '../../../assets/Fitsair_logo.png';
    } else if (iataCode === 'XY') {
      return '../../../assets/flynaas.png';
    } else if (iataCode === 'SRILANKAN AIRLINES') {
      const baseUrl = 'https://images.daisycon.io/airline/';
      const width = 400;
      const height = 250;
      const color = 'ffffff';

      return `${baseUrl}?width=${width}&height=${height}&color=${color}&iata=UL`;
    } else {
      const baseUrl = 'https://images.daisycon.io/airline/';
      const width = 400;
      const height = 250;
      const color = 'ffffff';

      return `${baseUrl}?width=${width}&height=${height}&color=${color}&iata=${iataCode}`;
    }
  }
}
