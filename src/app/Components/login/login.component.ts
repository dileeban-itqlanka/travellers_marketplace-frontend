import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent {
  loginData = {
    username: '',
    password: '',
  };

  onLogin() {
    // Handle login logic here
    console.log(this.loginData);
    // You can send the loginData to your authentication service
  }
}
