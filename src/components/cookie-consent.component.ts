import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cookie-consent',
  standalone: true,
  imports: [CommonModule],
  template: `
    @if (isVisible()) {
      <div class="fixed bottom-4 left-4 right-4 md:left-auto md:right-4 md:max-w-md z-[100] animate-fade-in-up">
        <div class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-2xl flex flex-col gap-4">
          <div class="flex items-start gap-4">
             <div class="text-3xl">🍪</div>
             <div class="flex-1">
                <h3 class="font-bold text-slate-900 dark:text-white mb-1">Cookie Consent</h3>
                <p class="text-sm text-slate-600 dark:text-slate-400">
                  We use cookies to improve your experience and analyze site traffic. By clicking "Accept", you agree to our use of cookies.
                </p>
             </div>
          </div>
          <div class="flex gap-3 justify-end">
            <button 
              (click)="hide()" 
              class="px-4 py-2 text-sm font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
            >
              Decline
            </button>
            <button 
              (click)="hide()" 
              class="px-4 py-2 text-sm font-semibold bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg shadow-lg hover:shadow-indigo-500/20 transition-all"
            >
              Accept
            </button>
          </div>
        </div>
      </div>
    }
  `
})
export class CookieConsentComponent {
  isVisible = signal(true);

  hide() {
    this.isVisible.set(false);
  }
}