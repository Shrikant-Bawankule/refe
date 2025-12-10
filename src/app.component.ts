
import { Component, signal, inject, ChangeDetectionStrategy, OnInit } from '@angular/core';
import { CommonModule, DOCUMENT } from '@angular/common';
import { RouterOutlet, RouterLink, Router } from '@angular/router';
import { ButtonComponent } from './components/button.component';
import { IconComponent } from './components/icon.component';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { ContactFormComponent } from './components/contact-form.component';
import { CookieConsentComponent } from './components/cookie-consent.component';
import { StructuredDataComponent } from './components/structured-data.component';
import { AnalyticsService } from './services/analytics.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule, 
    RouterOutlet, 
    RouterLink, 
    ButtonComponent, 
    IconComponent,
    ContactFormComponent,
    CookieConsentComponent,
    StructuredDataComponent
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-structured-data></app-structured-data>
    <app-cookie-consent></app-cookie-consent>

    <div class="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 selection:bg-indigo-500 selection:text-white transition-colors duration-300 overflow-x-hidden">
      
      <!-- Navbar -->
      <nav class="fixed w-full z-50 bg-white/80 dark:bg-slate-950/80 backdrop-blur-lg border-b border-slate-200 dark:border-slate-800 transition-all duration-300">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex justify-between h-20 items-center">
            <div class="flex-shrink-0 cursor-pointer flex items-center gap-3" (click)="scrollToTop()">
              <div class="w-10 h-10 rounded-xl flex items-center justify-center overflow-hidden" [innerHTML]="logoSvg">
              </div>
              <span class="text-xl font-display font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-400">
                Referrix
              </span>
            </div>
            
            <!-- Desktop Nav -->
            <div class="hidden md:flex items-center space-x-8">
              <button (click)="scrollToSection('how-it-works')" class="text-sm font-semibold hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">How It Works</button>
              <button (click)="scrollToSection('pricing')" class="text-sm font-semibold hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Pricing</button>
              <button (click)="scrollToSection('resources')" class="text-sm font-semibold hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Resources</button>
              <button (click)="scrollToSection('stories')" class="text-sm font-semibold hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Stories</button>
              
              <div class="h-6 w-px bg-slate-200 dark:bg-slate-800"></div>
              
              <app-button variant="ghost" size="icon" (onClick)="toggleTheme()" className="text-slate-600 dark:text-slate-300 rounded-full">
                  @if (isDarkMode()) {
                    <app-icon name="Sun" [size]="20"></app-icon>
                  } @else {
                    <app-icon name="Moon" [size]="20"></app-icon>
                  }
              </app-button>

              <app-button (onClick)="scrollToSection('pricing')" variant="gradient" className="shadow-lg shadow-indigo-500/20">
                Get Started
              </app-button>
            </div>

            <!-- Mobile menu button -->
            <div class="md:hidden flex items-center gap-4">
               <app-button variant="ghost" size="icon" (onClick)="toggleTheme()">
                  @if (isDarkMode()) {
                    <app-icon name="Sun" [size]="20"></app-icon>
                  } @else {
                    <app-icon name="Moon" [size]="20"></app-icon>
                  }
               </app-button>
              <button (click)="toggleMobileMenu()" class="p-2 text-slate-600 dark:text-slate-300">
                @if (mobileMenuOpen()) {
                  <app-icon name="X"></app-icon>
                } @else {
                  <app-icon name="Menu"></app-icon>
                }
              </button>
            </div>
          </div>
        </div>

        <!-- Mobile Nav -->
        @if (mobileMenuOpen()) {
          <div class="md:hidden bg-white dark:bg-slate-950 border-b border-slate-100 dark:border-slate-800 animate-fade-in absolute w-full shadow-xl z-50">
            <div class="px-4 pt-2 pb-6 space-y-2">
              <button (click)="scrollToSection('how-it-works')" class="block w-full text-left px-4 py-4 text-base font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl">How It Works</button>
              <button (click)="scrollToSection('pricing')" class="block w-full text-left px-4 py-4 text-base font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl">Pricing</button>
              <button (click)="scrollToSection('resources')" class="block w-full text-left px-4 py-4 text-base font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl">Resources</button>
              <button (click)="scrollToSection('stories')" class="block w-full text-left px-4 py-4 text-base font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl">Stories</button>
              <div class="pt-4 px-2">
                <app-button (onClick)="mobileMenuAction()" className="w-full h-12 text-lg" variant="gradient">Get Started</app-button>
              </div>
            </div>
          </div>
        }
      </nav>

      <router-outlet></router-outlet>
      
      <!-- Contact Form Section -->
      <app-contact-form></app-contact-form>

      <!-- Footer -->
      <footer class="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8 text-sm">
          <!-- Column 1 -->
          <div>
             <div class="flex items-center gap-2 mb-4 text-white font-bold text-xl font-display">
                <div class="w-8 h-8 rounded-lg flex items-center justify-center overflow-hidden" [innerHTML]="logoSvg"></div>
                Referrix
             </div>
             <p class="mb-4">Your trusted partner in landing quality job referrals from verified professionals.</p>
          </div>

          <!-- Column 2 -->
          <div>
             <h4 class="text-white font-bold mb-4">Quick Links</h4>
             <ul class="space-y-2">
                <li><button (click)="scrollToSection('how-it-works')" class="hover:text-indigo-400 transition-colors">How It Works</button></li>
                <li><button (click)="scrollToSection('pricing')" class="hover:text-indigo-400 transition-colors">Pricing</button></li>
                <li><button (click)="scrollToSection('pricing')" class="hover:text-indigo-400 transition-colors">Get Started</button></li>
             </ul>
          </div>

          <!-- Column 3 -->
          <div>
             <h4 class="text-white font-bold mb-4">Legal</h4>
             <ul class="space-y-2">
                <li><a routerLink="/privacy-policy" class="hover:text-white transition-colors cursor-pointer">Privacy Policy</a></li>
                <li><a routerLink="/terms-conditions" class="hover:text-white transition-colors cursor-pointer">Terms & Conditions</a></li>
                <li><a routerLink="/refund-policy" class="hover:text-white transition-colors cursor-pointer">Refund Policy</a></li>
             </ul>
          </div>

          <!-- Column 4 -->
          <div>
             <h4 class="text-white font-bold mb-4">Contact</h4>
             <ul class="space-y-2">
                <li>
                  <a href="mailto:referrix.team@gmail.com" class="hover:text-white transition-colors block py-1">referrix.team&#64;gmail.com</a>
                </li>
                <li>
                  <a href="https://wa.me/919405626552" target="_blank" rel="noreferrer" class="hover:text-white transition-colors block py-1">WhatsApp: +91 9405626552</a>
                </li>
                <li>
                    <a href="https://t.me/referrix_community" target="_blank" rel="noreferrer" class="hover:text-white transition-colors block py-1">Telegram Community</a>
                </li>
             </ul>
          </div>
        </div>
        <div class="max-w-7xl mx-auto px-4 mt-12 pt-8 border-t border-slate-800 text-center text-sm font-medium text-slate-500">
           © 2024 Referrix. Made with ❤️ and 🍵
        </div>
      </footer>

    </div>
  `
})
export class AppComponent implements OnInit {
  private document = inject(DOCUMENT);
  private router = inject(Router);
  private sanitizer = inject(DomSanitizer);
  private analytics = inject(AnalyticsService);

  // State Signals
  mobileMenuOpen = signal(false);
  isDarkMode = signal(false);

  LINKS = {
    FREE_TELEGRAM: "https://t.me/+lLd2h5Iae204Nzk1"
  };
  
  // Custom SVG Logo Implementation
  get logoSvg(): SafeHtml {
    const svgString = `
      <svg width="100%" height="100%" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="100" height="100" rx="20" fill="#0F172A"/>
        <path d="M30 75V25" stroke="url(#paint0_linear)" stroke-width="6" stroke-linecap="round"/>
        <path d="M30 45L60 25" stroke="url(#paint1_linear)" stroke-width="6" stroke-linecap="round"/>
        <path d="M30 45H65C73.2843 45 80 38.2843 80 30C80 21.7157 73.2843 15 65 15H30" stroke="url(#paint2_linear)" stroke-width="6" stroke-linecap="round"/>
        <path d="M30 45L70 85" stroke="url(#paint3_linear)" stroke-width="6" stroke-linecap="round"/>
        <circle cx="30" cy="25" r="5" fill="#22D3EE"/>
        <circle cx="30" cy="75" r="5" fill="#3B82F6"/>
        <circle cx="30" cy="45" r="5" fill="#22D3EE"/>
        <circle cx="70" cy="85" r="5" fill="#22D3EE"/>
        <circle cx="60" cy="25" r="5" fill="#4ADE80"/>
        
        <!-- Magnifying Glass Element -->
        <circle cx="65" cy="45" r="8" stroke="#4ADE80" stroke-width="4"/>
        <line x1="71" y1="51" x2="78" y2="58" stroke="#4ADE80" stroke-width="4" stroke-linecap="round"/>

        <defs>
          <linearGradient id="paint0_linear" x1="30" y1="25" x2="30" y2="75" gradientUnits="userSpaceOnUse">
            <stop stop-color="#22D3EE"/>
            <stop offset="1" stop-color="#3B82F6"/>
          </linearGradient>
          <linearGradient id="paint1_linear" x1="30" y1="45" x2="60" y2="25" gradientUnits="userSpaceOnUse">
            <stop stop-color="#22D3EE"/>
            <stop offset="1" stop-color="#4ADE80"/>
          </linearGradient>
          <linearGradient id="paint2_linear" x1="30" y1="45" x2="80" y2="15" gradientUnits="userSpaceOnUse">
            <stop stop-color="#22D3EE"/>
            <stop offset="1" stop-color="#4ADE80"/>
          </linearGradient>
          <linearGradient id="paint3_linear" x1="30" y1="45" x2="70" y2="85" gradientUnits="userSpaceOnUse">
            <stop stop-color="#22D3EE"/>
            <stop offset="1" stop-color="#06B6D4"/>
          </linearGradient>
        </defs>
      </svg>
    `;
    return this.sanitizer.bypassSecurityTrustHtml(svgString);
  }

  constructor() {
    // Theme Init
    if (typeof localStorage !== 'undefined') {
      if (localStorage['theme'] === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        this.isDarkMode.set(true);
        this.document.documentElement.classList.add('dark');
      } else {
        this.isDarkMode.set(false);
        this.document.documentElement.classList.remove('dark');
      }
    }
  }

  ngOnInit() {
    this.analytics.init();
  }

  toggleTheme() {
    if (this.isDarkMode()) {
      this.document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
      this.isDarkMode.set(false);
    } else {
      this.document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
      this.isDarkMode.set(true);
    }
  }

  toggleMobileMenu() {
    this.mobileMenuOpen.update(v => !v);
  }

  scrollToSection(id: string) {
    if (this.router.url !== '/') {
      this.router.navigate(['/']).then(() => {
        // Small delay to ensure navigation completes and view renders
        setTimeout(() => this.scrollToElement(id), 100);
      });
    } else {
      this.scrollToElement(id);
    }
    this.mobileMenuOpen.set(false);
  }

  private scrollToElement(id: string) {
    const element = this.document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }

  scrollToTop() {
    if (this.router.url !== '/') {
      this.router.navigate(['/']);
    }
    window.scrollTo({top: 0, behavior: 'smooth'});
  }

  mobileMenuAction() {
    this.mobileMenuOpen.set(false);
    this.scrollToSection('pricing');
  }
}
