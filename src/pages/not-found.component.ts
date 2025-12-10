
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ButtonComponent } from '../components/button.component';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [CommonModule, RouterLink, ButtonComponent],
  template: `
    <div class="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 px-4">
      <div class="text-center max-w-lg mx-auto">
        <h1 class="text-9xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 mb-8">404</h1>
        <h2 class="text-3xl font-bold text-slate-900 dark:text-white mb-4">Page Not Found</h2>
        <p class="text-slate-600 dark:text-slate-400 mb-8 text-lg">
          Oops! The page you are looking for seems to have wandered off to find a better job referral.
        </p>
        <div class="flex justify-center gap-4">
          <a routerLink="/">
            <app-button variant="default" size="lg">
              Back to Home
            </app-button>
          </a>
        </div>
      </div>
    </div>
  `
})
export class NotFoundComponent {}
