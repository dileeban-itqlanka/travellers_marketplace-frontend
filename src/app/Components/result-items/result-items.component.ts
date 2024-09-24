import { Component, Input } from '@angular/core';
import { FlightOption } from '../../Models/flight-option.model';
import {MatButtonModule} from '@angular/material/button';
import {MatDividerModule} from '@angular/material/divider';
@Component({
  selector: 'app-result-items',
  standalone: true,
  imports: [MatButtonModule, MatDividerModule],
  templateUrl: './result-items.component.html',
  styleUrl: './result-items.component.scss'
})
export class ResultItemsComponent {
  @Input() flight!: FlightOption;
}
