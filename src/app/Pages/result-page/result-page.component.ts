import { Component } from '@angular/core';
import { FlightSearchComponent } from '../../Components/flight-search/flight-search.component';
import { ResultSidebarComponent } from '../../Components/result-sidebar/result-sidebar.component';
import { ResultItemsComponent } from '../../Components/result-items/result-items.component';

@Component({
  selector: 'app-result-page',
  standalone: true,
  imports: [
    FlightSearchComponent,
    ResultSidebarComponent,
    ResultItemsComponent,
  ],
  templateUrl: './result-page.component.html',
  styleUrl: './result-page.component.scss',
})
export class ResultPageComponent {}
