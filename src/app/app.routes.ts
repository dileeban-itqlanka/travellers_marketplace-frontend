import { Routes } from '@angular/router';
import { HomeComponent } from './Pages/home/home.component';
import { ContactComponent } from './Pages/contact/contact.component';
import { PolicyPageComponent } from './Pages/policy-page/policy-page.component';
import { ResultPageComponent } from './Pages/result-page/result-page.component';
import { LoginComponent } from './Components/login/login.component';
import { SignupComponent } from './Components/signup/signup.component';
import { ServicesComponent } from './Pages/services/services.component';

export const routes: Routes = [
  { path: '', component: ResultPageComponent },
  { path: 'service', component: ServicesComponent},
  { path: 'contact', component: ContactComponent },
  { path: 'policy', component: PolicyPageComponent },
  { path: 'result', component: ResultPageComponent },
  { path: 'login', component: LoginComponent },
  { path: 'signup', component: SignupComponent },
  
];
