import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/public/home/home.component').then(m => m.HomeComponent)
  },
  {
    path: 'jobs/:jobId',
    loadComponent: () => import('./features/public/job-public-detail/job-public-detail.component').then(m => m.JobPublicDetailComponent)
  },
  {
    path: 'public',
    loadChildren: () => import('./features/public/public.routes').then(m => m.publicRoutes)
  },
  {
    path: 'candidate',
    loadChildren: () => import('./features/candidate/candidate.routes').then(m => m.candidateRoutes)
  },
  {
    path: 'recruiter',
    loadChildren: () => import('./features/recruiter/recruiter.routes').then(m => m.recruiterRoutes)
  },
  {
    path: 'management',
    loadChildren: () => import('./features/management/management.routes').then(m => m.managementRoutes)
  },
  {
    path: 'payment-success',
    loadComponent: () => import('./features/payment/payment-success/payment-success.component').then(m => m.PaymentSuccessComponent)
  },
  {
    path: 'payment-failed',
    loadComponent: () => import('./features/payment/payment-failed/payment-failed.component').then(m => m.PaymentFailedComponent)
  },
  {
    path: 'interview-feedback',
    loadComponent: () => import('./features/public/interview-feedback/interview-feedback.component').then(m => m.InviteeFeedbackComponent)
  },
  {
    path: '**',
    redirectTo: ''
  }

];
