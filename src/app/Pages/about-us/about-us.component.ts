import { Component } from '@angular/core';
import { ScrollToTopComponent } from '../../Misc/scroll-to-top/scroll-to-top.component';

@Component({
  selector: 'app-about-us',
  standalone: true,
  imports: [ScrollToTopComponent],
  templateUrl: './about-us.component.html',
  styleUrl: './about-us.component.scss'
})
export class AboutUsComponent {

}
