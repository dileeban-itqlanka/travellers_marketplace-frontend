import { Routes } from '@angular/router';
import { HomeComponent } from './Pages/home/home.component';
import { ContactComponent } from './Pages/contact/contact.component';
import { ResultPageComponent } from './Pages/result-page/result-page.component';
import { PreBookingComponent } from './Pages/pre-booking/pre-booking.component';
import { AdminComponent } from './Pages/Admin-Pages/admin/admin.component';
import { AdminLoginComponent } from './Pages/Admin-Pages/admin-login/admin-login.component';
import { AdminSignupComponent } from './Pages/Admin-Pages/admin-signup/admin-signup.component';
import { AuthGuard } from './Services/Auth/auth.guard';
import { ScrollToTopComponent } from './Misc/scroll-to-top/scroll-to-top.component';

export const routes: Routes = [
  { path: '', component: HomeComponent},
  { path: 'result', component: ResultPageComponent },
  { path: 'contact', component: ContactComponent },
  { path: 'result', component: ResultPageComponent },
  { path: 'prebooking', component: PreBookingComponent},
  {path: 'admin-login',component: AdminLoginComponent,},
  {path: 'admin-signup',component: AdminSignupComponent,},
  {
    path: 'admin-dashboard',
    component: AdminComponent,
    canActivate: [AuthGuard]
  },
  { path: '', redirectTo: 'admin-dashboard', pathMatch: 'full' },
];

