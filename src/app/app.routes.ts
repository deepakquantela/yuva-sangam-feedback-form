import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login';
import { FeedbackForm } from './components/feedback-form/feedback-form';
import { AuthGuard } from './guards/app.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: 'login',
    component: LoginComponent
  },
  {
    path: 'feedback',
    component: FeedbackForm,
    canActivate: [AuthGuard]  
  },
  {
    path: '**',
    redirectTo: 'login'
  }
];