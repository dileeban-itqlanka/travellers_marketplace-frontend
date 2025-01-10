import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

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

  constructor(private router: Router) {}


  onLogin() {
    // Simulate authentication logic
    if (this.loginData.username === 'admin' && this.loginData.password === 'admin') {
      // Redirect to admin page
      this.router.navigate(['/admin']);
    } else {
      // Display an error or handle other cases
      alert('Invalid username or password!');
    }
  }
}
