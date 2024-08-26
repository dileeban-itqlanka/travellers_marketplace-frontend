import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.scss'
})
export class SignupComponent {
  signupData = {
    username: '',
    password: '',
    confirmPassword: '',
    firstName: '',
    lastName: '',
    countryCode: '+61',
    telephone: '',
    email: '',
    salutation: 'Mr'
  };

  onSignup() {
    if (this.signupData.password !== this.signupData.confirmPassword) {
      alert('Passwords do not match!');
      return;
    }

    // Handle signup logic here
    console.log(this.signupData);
    // You can send the signupData to your signup service or API
  }
}
