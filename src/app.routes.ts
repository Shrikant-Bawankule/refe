
import { Routes } from '@angular/router';
import { LandingComponent } from './pages/landing.component';
import { PrivacyPolicyComponent } from './pages/privacy.component';
import { TermsConditionsComponent } from './pages/terms.component';
import { RefundPolicyComponent } from './pages/refund.component';
import { NotFoundComponent } from './pages/not-found.component';

export const routes: Routes = [
  { path: '', component: LandingComponent },
  { path: 'privacy-policy', component: PrivacyPolicyComponent },
  { path: 'terms-conditions', component: TermsConditionsComponent },
  { path: 'refund-policy', component: RefundPolicyComponent },
  { path: '404', component: NotFoundComponent },
  { path: '**', redirectTo: '404' }
];
