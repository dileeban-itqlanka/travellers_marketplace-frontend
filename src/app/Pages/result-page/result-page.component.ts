import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FlightSearchComponent } from '../../Components/flight-search/flight-search.component';
import { ResultSidebarComponent } from '../../Components/result-sidebar/result-sidebar.component';
import { ResultItemsComponent } from '../../Components/result-items/result-items.component';
import { OptionPanelComponent } from '../../Components/option-panel/option-panel.component';
import { ResultContentComponent } from '../../Components/result-content/result-content.component';

@Component({
  selector: 'app-result-page',
  standalone: true,
  imports: [
    FlightSearchComponent,
    ResultSidebarComponent,
    ResultItemsComponent,
    OptionPanelComponent,
    ResultContentComponent,
  ],
  templateUrl: './result-page.component.html',
  styleUrl: './result-page.component.scss',
})
export class ResultPageComponent implements OnInit {
  formData: any;

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    // Extract query params and assign to formData
    // this.route.queryParams.subscribe(params => {
    //   this.formData = params;
    // });
  }
}
