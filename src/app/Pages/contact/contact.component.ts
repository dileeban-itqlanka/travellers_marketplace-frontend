import { Component } from '@angular/core';
import { environment } from '../../../environments/environment';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss'
})
export class ContactComponent {
address = environment.address;
phone = environment.phone;
email = environment.email;
location: SafeResourceUrl;

constructor(private sanitizer: DomSanitizer) {
  this.location = this.sanitizer.bypassSecurityTrustResourceUrl(environment.location);
}
}
