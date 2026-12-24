import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { SignupComponent } from './signup/signup.component';
import { SITE } from './site.config';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: `${SITE.name}: hands-on cooking lessons` },
  { path: 'signup/:id', component: SignupComponent, title: `Sign up | ${SITE.name}` },
  { path: '**', redirectTo: '' },
];
