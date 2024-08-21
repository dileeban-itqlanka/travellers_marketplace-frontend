import { Routes } from '@angular/router';
import { HomeComponent } from './Pages/home/home.component';
import { AboutUsComponent } from './Pages/about-us/about-us.component';
import { BlogComponent } from './Pages/blog/blog.component';
import { ContactComponent } from './Pages/contact/contact.component';
import { PolicyPageComponent } from './Pages/policy-page/policy-page.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'who-we-are', component: AboutUsComponent },
  { path: 'blog', component: BlogComponent },
  { path: 'contact', component: ContactComponent },
  { path: 'policy', component: PolicyPageComponent },
];
