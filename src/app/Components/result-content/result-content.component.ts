import { Component } from '@angular/core';
import { ResultItemsComponent } from '../result-items/result-items.component';

@Component({
  selector: 'app-result-content',
  standalone: true,
  imports: [ResultItemsComponent],
  templateUrl: './result-content.component.html',
  styleUrl: './result-content.component.scss'
})
export class ResultContentComponent {

}
