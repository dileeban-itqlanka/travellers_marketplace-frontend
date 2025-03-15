import { Component } from '@angular/core';
import { DomSanitizer, SafeUrl } from '@angular/platform-browser';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { Router } from '@angular/router';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';
import { AdminLoginService } from '../../../Services/Admin-Services/Login/admin-login.service';

@Component({
  selector: 'app-admin-login',
  standalone: true,
  imports: [MatCheckboxModule,MatSelectModule, CommonModule, MatFormFieldModule,MatInputModule,ReactiveFormsModule,FormsModule,MatButtonModule],
  templateUrl: './admin-login.component.html',
  styleUrl: './admin-login.component.scss'
})
export class AdminLoginComponent {
  loginForm: FormGroup;
  showPassword: boolean = false;

  constructor(
    private sanitizer: DomSanitizer,
    private formBuilder: FormBuilder,
    private route: Router,
    private snackBar: MatSnackBar,
    private adminLogin: AdminLoginService
  ) {
    this.loginForm = this.formBuilder.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(4)]],
    });
  }

  onSubmit(): void {
    if (this.loginForm.valid) {
      const email = this.loginForm.value.email;
      const password = this.loginForm.value.password;

      if(email === 'shafwan.anwer@gmail.com' && password === 'pass123')
      {
          this.route.navigate(['/admin-dashboard']);
      }

      // this.adminLogin.login(email, password).subscribe(
      //   (response) => {
      //     // this.openSnackBar('Successful Login');
      //     this.adminlogin.setSession(response);
      //     this.route.navigate(['/admin-dashboard']);
      //   },
        // (error: HttpErrorResponse) => {
        //   if (error.status === 401) {
        //     console.error(
        //       'Login failed:',
        //       error.error?.error || 'Invalid credentials'
        //     );
        //     // this.openErrorSnackBar(error.error?.error || 'Invalid credentials');
        //   } else {
        //     console.error(
        //       'Login failed:',
        //       error.message || 'An error occurred'
        //     );
        //     // this.openErrorSnackBar(error.message || 'An error occurred');
        //   }
        // }
      // );
    }
  }

  // openSnackBar(message: string) {
  //   this.snackBar.openFromComponent(SnackbarComponent, {
  //     data: { message },
  //     duration: 3000,
  //     panelClass: 'success-snackbar',
  //   });
  // }

  // openErrorSnackBar(message: string) {
  //   this.snackBar.openFromComponent(SnackbarComponent, {
  //     data: { message },
  //     duration: 3000,
  //     panelClass: 'error-snackbar',
  //   });
  // }
}
