import { Routes } from '@angular/router';
import { HomeComponent } from './Pages/home/home.component';
import { ContactComponent } from './Pages/contact/contact.component';
import { ResultPageComponent } from './Pages/result-page/result-page.component';
import { LoginComponent } from './Components/login/login.component';
import { SignupComponent } from './Components/signup/signup.component';
import { PreBookingComponent } from './Pages/pre-booking/pre-booking.component';
import { AdminComponent } from './Pages/Admin-Pages/admin/admin.component';
import { AdminConfigComponent } from './Pages/Admin-Pages/admin-config/admin-config.component';
import { AdminLoginComponent } from './Pages/Admin-Pages/admin-login/admin-login.component';

export const routes: Routes = [
   { path: '', component: HomeComponent},
   { path: 'result', component: ResultPageComponent },
   { path: 'contact', component: ContactComponent },
   { path: 'result', component: ResultPageComponent },
   { path: 'login', component: LoginComponent },
   { path: 'signup', component: SignupComponent },
   { path: 'prebooking', component: PreBookingComponent},
   {
    path: 'admin-login',
    component: AdminLoginComponent,
  },
  {
    path: 'admin-dashboard',
    component: AdminComponent,
  },
  { path: '', redirectTo: 'admin-dashboard', pathMatch: 'full' },
  { path: 'admin-config', component: AdminConfigComponent }
];

