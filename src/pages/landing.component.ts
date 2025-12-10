
import { Component, signal, afterNextRender, inject, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule, DOCUMENT } from '@angular/common';
import { ButtonComponent } from '../components/button.component';
import { IconComponent } from '../components/icon.component';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CommonModule, ButtonComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
  <!-- Hero Section -->
  <section class="relative overflow-hidden pt-32 pb-20 lg:pt-48 lg:pb-32 perspective-1000">
    <!-- Parallax Background Blobs -->
    <div class="absolute inset-0 pointer-events-none" [style.transform]="'translateY(' + scrollY() * 0.2 + 'px)'">
      <div class="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-500/20 rounded-full blur-[100px] animate-blob mix-blend-multiply dark:mix-blend-screen opacity-70"></div>
      <div class="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-500/20 rounded-full blur-[100px] animate-blob animation-delay-2000 mix-blend-multiply dark:mix-blend-screen opacity-70"></div>
      <!-- Extra subtle layers -->
      <div class="absolute top-1/2 left-1/4 w-[300px] h-[300px] bg-pink-400/10 rounded-full blur-[80px] animate-float opacity-50"></div>
    </div>

    <!-- Floating Decorative Elements with Parallax -->
    <div class="absolute inset-0 pointer-events-none overflow-hidden">
       <!-- Floating Card Left - Interview -->
       <div 
         class="absolute top-1/4 left-5 md:left-20 bg-white/10 dark:bg-slate-800/10 backdrop-blur-md border border-white/20 dark:border-slate-700/30 p-4 rounded-2xl shadow-2xl animate-float hidden lg:block z-0 transform hover:scale-105 transition-transform" 
         [style.animation-delay]="'0s'"
         [style.transform]="'translateY(' + scrollY() * -0.15 + 'px)'"
       >
          <div class="flex items-center gap-3">
             <div class="w-10 h-10 bg-green-500/20 rounded-full flex items-center justify-center text-green-600 dark:text-green-400 shadow-inner">
                <app-icon name="CheckCircle2" [size]="20"></app-icon>
             </div>
             <div>
                <p class="text-xs text-slate-500 dark:text-slate-400 font-medium">Status</p>
                <p class="text-sm font-bold text-slate-800 dark:text-white">Interview Scheduled</p>
             </div>
          </div>
       </div>

       <!-- Floating Card Right - Referral -->
       <div 
         class="absolute bottom-1/3 right-5 md:right-20 bg-white/10 dark:bg-slate-800/10 backdrop-blur-md border border-white/20 dark:border-slate-700/30 p-4 rounded-2xl shadow-2xl animate-float hidden lg:block z-0 transform hover:scale-105 transition-transform" 
         [style.animation-delay]="'2s'"
         [style.transform]="'translateY(' + scrollY() * -0.2 + 'px)'"
       >
          <div class="flex items-center gap-3">
             <div class="w-10 h-10 bg-indigo-500/20 rounded-full flex items-center justify-center text-indigo-600 dark:text-indigo-400 shadow-inner">
                <app-icon name="Mail" [size]="20"></app-icon>
             </div>
             <div>
                <p class="text-xs text-slate-500 dark:text-slate-400 font-medium">New Message</p>
                <p class="text-sm font-bold text-slate-800 dark:text-white">Referral Confirmed</p>
             </div>
          </div>
       </div>
       
       <!-- Abstract Shapes -->
       <div class="absolute top-1/3 right-[15%] w-6 h-6 bg-purple-400/60 rounded-full animate-float blur-[1px] shadow-lg shadow-purple-500/50" [style.animation-delay]="'1s'" [style.transform]="'translateY(' + scrollY() * -0.1 + 'px)'"></div>
       <div class="absolute bottom-1/4 left-[15%] w-8 h-8 bg-indigo-400/60 rounded-full animate-float blur-[1px] shadow-lg shadow-indigo-500/50" [style.animation-delay]="'3s'" [style.transform]="'translateY(' + scrollY() * -0.15 + 'px)'"></div>
       <div class="absolute top-20 right-1/3 w-3 h-3 bg-cyan-400/50 rounded-full animate-pulse blur-[1px]" style="animation-delay: 4s"></div>
    </div>
    
    <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
      <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/50 dark:bg-slate-800/50 border border-indigo-100 dark:border-indigo-900/50 backdrop-blur-md mb-8 animate-fade-in-up shadow-sm hover:shadow-md transition-shadow cursor-default">
        <span class="flex h-2 w-2 relative">
          <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
          <span class="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
        </span>
        <span class="text-sm font-semibold text-indigo-900 dark:text-indigo-200">New: Resume Templates Added</span>
      </div>
      
      <h1 class="text-5xl md:text-7xl font-display font-bold tracking-tight mb-6 leading-[1.1] animate-fade-in-up drop-shadow-2xl dark:drop-shadow-[0_4px_30px_rgba(255,255,255,0.15)]" style="animation-delay: 0.1s">
        Get Quality Job Referrals <br/>
        <span class="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 animate-gradient pb-2">
          From Real Employees
        </span>
      </h1>
      
      <p class="text-lg md:text-xl text-slate-600 dark:text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed animate-fade-in-up drop-shadow-sm" style="animation-delay: 0.2s">
        Get quality referrals from verified professionals + access exclusive job postings for freshers, students & experienced professionals. Your complete job search platform in one place.
      </p>
      
      <div class="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-up" style="animation-delay: 0.3s">
        <app-button size="lg" variant="gradient" (onClick)="scrollToSection('pricing')" className="shadow-xl shadow-indigo-600/20">
          Start Applying Now
          <app-icon name="ArrowRight" className="ml-2 w-5 h-5"></app-icon>
        </app-button>
        
        <app-button size="lg" variant="outline" (onClick)="scrollToSection('how-it-works')">
          How It Works
        </app-button>
      </div>

      <div class="mt-16 flex items-center justify-center gap-8 animate-fade-in-up" style="animation-delay: 0.4s">
        <div class="flex -space-x-3">
          @for (i of [1,2,3,4]; track i) {
            <div class="w-10 h-10 rounded-full border-2 border-white dark:border-slate-900 bg-slate-200 dark:bg-slate-800 flex items-center justify-center text-xs font-bold overflow-hidden shadow-lg transform hover:-translate-y-1 transition-transform">
               <img [src]="'https://picsum.photos/seed/' + (i + 10) + '/100'" alt="Referrix Community Member" loading="lazy" class="w-full h-full object-cover" />
            </div>
          }
          <div class="w-10 h-10 rounded-full border-2 border-white dark:border-slate-900 bg-indigo-100 dark:bg-indigo-900 flex items-center justify-center text-xs font-bold text-indigo-700 dark:text-indigo-300 shadow-lg">
            850+
          </div>
        </div>
        <div class="text-left">
          <div class="flex items-center gap-1">
            @for (i of [1,2,3,4,5]; track i) {
               <app-icon name="Star" className="w-4 h-4 fill-yellow-400 text-yellow-400 drop-shadow-md"></app-icon>
            }
          </div>
          <p class="text-sm font-medium text-slate-500 dark:text-slate-400">Trusted by job seekers</p>
        </div>
      </div>
    </div>
  </section>

  <!-- Stats Section -->
  <section class="py-12 bg-white dark:bg-slate-900 border-y border-slate-100 dark:border-slate-800">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-2 md:grid-cols-4 gap-8">
        @for (stat of stats; track $index) {
          <div 
            [id]="'stat-' + $index"
            data-animate
            class="text-center transition-all duration-700"
            [class.opacity-100]="isVisible()['stat-' + $index]"
            [class.translate-y-0]="isVisible()['stat-' + $index]"
            [class.opacity-0]="!isVisible()['stat-' + $index]"
            [class.translate-y-8]="!isVisible()['stat-' + $index]"
            [style.transition-delay]="$index * 100 + 'ms'"
          >
            <div class="w-12 h-12 mx-auto mb-4 bg-indigo-50 dark:bg-indigo-900/30 rounded-2xl flex items-center justify-center text-indigo-600 dark:text-indigo-400">
              <app-icon [name]="stat.icon" className="w-6 h-6"></app-icon>
            </div>
            <div class="text-3xl font-display font-bold text-slate-900 dark:text-white mb-1">
              {{stat.value}}
            </div>
            <div class="text-sm font-medium text-slate-500 dark:text-slate-400">{{stat.label}}</div>
          </div>
        }
      </div>
    </div>
  </section>

  <!-- How It Works -->
  <section id="how-it-works" class="py-24">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <h2 class="text-3xl md:text-4xl font-display font-bold mb-4">Your Path to Hired</h2>
        <p class="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-lg">
          Stop blind applying. Start networking at scale.
        </p>
      </div>

      <div class="grid md:grid-cols-4 gap-6">
        @for (step of steps; track $index) {
          <div 
            [id]="'step-' + $index"
            data-animate
            class="rounded-3xl border bg-white dark:bg-slate-900/50 backdrop-blur-sm dark:border-slate-800 text-slate-950 dark:text-slate-50 shadow-xl dark:shadow-2xl p-8 text-center border-t-4 border-t-indigo-500 relative overflow-hidden group transition-all duration-700 hover:shadow-2xl hover:-translate-y-2"
            [class.opacity-100]="isVisible()['step-' + $index]"
            [class.translate-y-0]="isVisible()['step-' + $index]"
            [class.opacity-0]="!isVisible()['step-' + $index]"
            [class.translate-y-8]="!isVisible()['step-' + $index]"
            [style.transition-delay]="$index * 150 + 'ms'"
          >
             <div class="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <span class="text-6xl font-display font-bold text-indigo-900 dark:text-indigo-100">{{$index + 1}}</span>
             </div>
             <div class="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-indigo-100 to-purple-100 dark:from-indigo-900 dark:to-purple-900 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <app-icon [name]="step.icon" className="w-8 h-8 text-indigo-600 dark:text-indigo-400"></app-icon>
             </div>
             <h3 class="text-xl font-bold mb-3">{{step.title}}</h3>
             <p class="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">{{step.desc}}</p>
          </div>
        }
      </div>
    </div>
  </section>

  <!-- Pricing Section -->
  <section id="pricing" class="py-24 bg-slate-100 dark:bg-slate-900/50 relative">
    <!-- Background Gradients -->
    <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-6xl max-h-[600px] bg-indigo-500/5 rounded-full blur-3xl pointer-events-none"></div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div 
         id="pricing-header"
         data-animate
         class="text-center mb-16 transition-all duration-700"
         [class.opacity-100]="isVisible()['pricing-header']"
         [class.translate-y-0]="isVisible()['pricing-header']"
         [class.opacity-0]="!isVisible()['pricing-header']"
         [class.translate-y-8]="!isVisible()['pricing-header']"
      >
        <h2 class="text-4xl font-display font-bold mb-4">Simple, Transparent Pricing</h2>
        <p class="text-slate-600 dark:text-slate-400 mb-8">Invest in your career for less than the cost of a networking coffee.</p>
      </div>

      <div class="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto items-start">
        
        <!-- FREE PLAN -->
        <div 
           id="plan-free"
           data-animate
           class="rounded-3xl p-8 bg-white dark:bg-[#0f172a] text-slate-900 dark:text-white shadow-xl relative border border-slate-200 dark:border-slate-800 h-full flex flex-col hover:-translate-y-2 transition-all duration-700"
           [class.opacity-100]="isVisible()['plan-free']"
           [class.translate-y-0]="isVisible()['plan-free']"
           [class.opacity-0]="!isVisible()['plan-free']"
           [class.translate-y-8]="!isVisible()['plan-free']"
        >
          <h3 class="text-2xl font-bold mb-1">Free Explorer</h3>
          <p class="text-slate-500 dark:text-slate-400 text-sm mb-6">Start your journey</p>
          
          <div class="mb-8">
             <span class="text-5xl font-bold">₹0</span>
             <span class="text-slate-500 dark:text-slate-400 text-sm ml-2">/ forever</span>
          </div>

          <ul class="space-y-4 mb-8 flex-1">
            @for (feat of freePlanFeatures; track feat) {
              <li class="flex items-center gap-3 text-sm">
                <app-icon name="CheckCircle2" className="w-5 h-5 text-green-500 dark:text-green-400 shrink-0"></app-icon>
                <span class="text-slate-700 dark:text-slate-200">{{feat}}</span>
              </li>
            }
            @for (feat of freePlanMissing; track feat) {
              <li class="flex items-center gap-3 text-sm opacity-40">
                <app-icon name="XCircle" className="w-5 h-5 text-slate-400 dark:text-slate-500 shrink-0"></app-icon>
                <span class="text-slate-400 dark:text-slate-500">{{feat}}</span>
              </li>
            }
          </ul>
          
          <button 
            class="w-full py-4 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors mt-auto flex items-center justify-center gap-2"
            (click)="handlePlanClick(LINKS.FREE_TELEGRAM, 'Free Plan')"
          >
            Join Community <app-icon name="ArrowRight" className="w-4 h-4"></app-icon>
          </button>
        </div>

        <!-- PREMIUM PLAN -->
        <div 
           id="plan-premium"
           data-animate
           class="rounded-3xl p-8 bg-indigo-50/60 dark:bg-indigo-950/30 text-slate-900 dark:text-white shadow-xl relative border border-indigo-200 dark:border-indigo-800 h-full flex flex-col hover:-translate-y-2 scale-105 z-10 shadow-indigo-900/20 transition-all duration-700 delay-100"
           [class.opacity-100]="isVisible()['plan-premium']"
           [class.translate-y-0]="isVisible()['plan-premium']"
           [class.opacity-0]="!isVisible()['plan-premium']"
           [class.translate-y-8]="!isVisible()['plan-premium']"
        >
          <div class="absolute -top-3 right-8 bg-[#6366f1] text-white text-xs font-bold px-3 py-1 rounded-lg shadow-lg">
            Most Popular
          </div>

          <div class="flex bg-white dark:bg-[#1e1b4b] rounded-full p-1 w-max mb-4 mt-2 border border-indigo-100 dark:border-indigo-800">
             <button 
               (click)="premiumCycle.set('monthly')"
               class="px-3 py-1.5 rounded-full text-xs font-bold transition-all"
               [class]="premiumCycle() === 'monthly' ? 'bg-[#6366f1] text-white' : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'"
             >
               2 Months
             </button>
             <button 
               (click)="premiumCycle.set('quarterly')"
               class="px-3 py-1.5 rounded-full text-xs font-bold transition-all flex items-center gap-1"
               [class]="premiumCycle() === 'quarterly' ? 'bg-[#6366f1] text-white' : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'"
             >
               Quarterly
               <span class="bg-[#10b981] text-white text-[9px] px-1.5 rounded-full">10% OFF</span>
             </button>
          </div>

          <h3 class="text-2xl font-bold mb-1">Premium</h3>
          <p class="text-slate-500 dark:text-slate-400 text-sm mb-6">Perfect for focused job search</p>
          
          <div class="mb-8 flex items-baseline gap-2">
             <span class="text-5xl font-bold">
                {{ premiumCycle() === 'monthly' ? '₹199' : '₹269' }}
             </span>
             <span class="text-slate-500 dark:text-slate-400 text-sm">
                /{{ premiumCycle() === 'monthly' ? '2 months' : '3 months' }}
             </span>
          </div>

          <ul class="space-y-4 mb-8 flex-1">
            @for (feat of premiumPlanFeatures; track feat) {
              <li class="flex items-center gap-3 text-sm">
                <app-icon name="CheckCircle2" className="w-5 h-5 text-green-500 dark:text-green-400 shrink-0"></app-icon>
                <span class="text-slate-700 dark:text-slate-200">{{feat}}</span>
              </li>
            }
            @for (feat of premiumPlanMissing; track feat) {
              <li class="flex items-center gap-3 text-sm opacity-40">
                <app-icon name="XCircle" className="w-5 h-5 text-slate-400 dark:text-slate-500 shrink-0"></app-icon>
                <span class="text-slate-400 dark:text-slate-500">{{feat}}</span>
              </li>
            }
          </ul>
          
          <app-button 
            variant="premium" 
            className="w-full h-12 mt-auto"
            (onClick)="handlePlanClick(premiumCycle() === 'monthly' ? LINKS.PREMIUM_MONTHLY : LINKS.PREMIUM_QUARTERLY, 'Premium Plan ' + premiumCycle())"
          >
            Get Started <app-icon name="ArrowRight" className="w-4 h-4 ml-2"></app-icon>
          </app-button>
        </div>

        <!-- EARLY ACCESS PLAN -->
        <div 
           id="plan-early"
           data-animate
           class="rounded-3xl p-8 bg-purple-50/60 dark:bg-purple-950/30 text-slate-900 dark:text-white shadow-xl relative border border-purple-200 dark:border-purple-800 h-full flex flex-col hover:-translate-y-2 transition-all duration-700 delay-200"
           [class.opacity-100]="isVisible()['plan-early']"
           [class.translate-y-0]="isVisible()['plan-early']"
           [class.opacity-0]="!isVisible()['plan-early']"
           [class.translate-y-8]="!isVisible()['plan-early']"
        >
          <div class="absolute -top-3 right-8 bg-[#f59e0b] text-white text-xs font-bold px-3 py-1 rounded-lg shadow-lg">
            Best Value
          </div>

          <div class="flex bg-white dark:bg-[#3b0764] rounded-full p-1 w-max mb-4 mt-2 border border-purple-100 dark:border-purple-800">
             <button 
               (click)="earlyCycle.set('monthly')"
               class="px-3 py-1.5 rounded-full text-xs font-bold transition-all"
               [class]="earlyCycle() === 'monthly' ? 'bg-[#8b5cf6] text-white' : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'"
             >
               2 Months
             </button>
             <button 
               (click)="earlyCycle.set('quarterly')"
               class="px-3 py-1.5 rounded-full text-xs font-bold transition-all flex items-center gap-1"
               [class]="earlyCycle() === 'quarterly' ? 'bg-[#8b5cf6] text-white' : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'"
             >
               Quarterly
               <span class="bg-[#10b981] text-white text-[9px] px-1.5 rounded-full">15% OFF</span>
             </button>
          </div>

          <h3 class="text-2xl font-bold mb-1">Early Access</h3>
          <p class="text-slate-500 dark:text-slate-400 text-sm mb-6">For freshers & professionals</p>
          
          <div class="mb-8 flex items-baseline gap-2">
             <span class="text-5xl font-bold">
                {{ earlyCycle() === 'monthly' ? '₹299' : '₹382' }}
             </span>
             <span class="text-slate-500 dark:text-slate-400 text-sm">
                /{{ earlyCycle() === 'monthly' ? '2 months' : '3 months' }}
             </span>
          </div>

          <ul class="space-y-4 mb-8 flex-1">
            @for (feat of earlyPlanFeatures; track feat) {
              <li class="flex items-center gap-3 text-sm">
                <app-icon name="CheckCircle2" className="w-5 h-5 text-green-500 dark:text-green-400 shrink-0"></app-icon>
                <span class="text-slate-700 dark:text-slate-200">{{feat}}</span>
              </li>
            }
          </ul>
          
          <app-button 
            variant="early" 
            className="w-full h-12 mt-auto"
            (onClick)="handlePlanClick(earlyCycle() === 'monthly' ? LINKS.EARLY_MONTHLY : LINKS.EARLY_QUARTERLY, 'Early Access ' + earlyCycle())"
          >
            Go Premium <app-icon name="ArrowRight" className="w-4 h-4 ml-2"></app-icon>
          </app-button>
        </div>

      </div>
    </div>
  </section>

  <!-- Resource Toolkit Section -->
  <section id="resources" class="py-20 relative overflow-hidden">
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
       <div
          id="resource-card"
          data-animate
          class="rounded-3xl border bg-gradient-to-r from-amber-50 to-orange-50 dark:from-slate-900 dark:to-slate-800 border-amber-200 dark:border-amber-900/30 p-8 md:p-12 flex flex-col md:flex-row items-center gap-8 relative overflow-hidden shadow-xl dark:shadow-2xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-700"
          [class.opacity-100]="isVisible()['resource-card']"
          [class.translate-y-0]="isVisible()['resource-card']"
          [class.opacity-0]="!isVisible()['resource-card']"
          [class.translate-y-8]="!isVisible()['resource-card']"
       >
          <div class="absolute top-0 right-0 bg-red-500 text-white font-bold text-sm px-4 py-1 rounded-bl-xl shadow-lg z-10">
             80% OFF • LIMITED TIME
          </div>
          <!-- Decorative blobs inside card -->
          <div class="absolute -left-10 -bottom-10 w-40 h-40 bg-orange-300/20 rounded-full blur-3xl"></div>

          <div class="flex-1 space-y-4 z-10">
             <div class="inline-flex items-center gap-2 text-amber-600 dark:text-amber-500 font-bold text-sm uppercase tracking-wide">
                <app-icon name="Database" className="w-4 h-4"></app-icon>
                Premium Toolkit
             </div>
             <h3 class="text-3xl font-display font-bold text-slate-900 dark:text-white">
                Ultimate Job Seeker's Database
             </h3>
             <p class="text-slate-600 dark:text-slate-300">
                One-time purchase. Get our proprietary database of 250+ HR emails, mass hiring company lists, and cold email templates.
             </p>
             <div class="flex items-center gap-4">
                <span class="text-4xl font-bold text-slate-900 dark:text-white">₹50</span>
                <span class="text-xl text-slate-400 line-through decoration-red-500">₹250</span>
             </div>
          </div>
          <div class="z-10 w-full md:w-auto">
             <app-button 
                className="w-full md:w-auto h-14 bg-amber-600 hover:bg-amber-700 text-white shadow-lg hover:shadow-amber-500/20"
                (onClick)="handlePlanClick(LINKS.TOOLKIT_PAYMENT, 'Toolkit')" 
             >
                Get Job Toolkit
                <app-icon name="ArrowRight" className="ml-2 w-5 h-5 text-yellow-300"></app-icon>
             </app-button>
             <p class="text-xs text-center mt-2 text-slate-500">Link available in community</p>
          </div>
       </div>
    </div>
  </section>

  <!-- Testimonials -->
  <section id="stories" class="py-24 bg-white dark:bg-slate-900">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div 
         id="stories-header"
         data-animate
         class="text-center mb-16 transition-all duration-700"
         [class.opacity-100]="isVisible()['stories-header']"
         [class.translate-y-0]="isVisible()['stories-header']"
         [class.opacity-0]="!isVisible()['stories-header']"
         [class.translate-y-8]="!isVisible()['stories-header']"
      >
        <h2 class="text-3xl md:text-4xl font-display font-bold mb-4">Real Student Stories</h2>
        <p class="text-slate-600 dark:text-slate-400">No fake hype. Just people getting jobs.</p>
      </div>
      
      <div class="grid md:grid-cols-3 gap-6">
        @for (story of stories; track $index) {
          <div
            [id]="'story-' + $index"
            data-animate
            class="rounded-3xl border bg-white dark:bg-slate-900/50 backdrop-blur-sm dark:border-slate-800 text-slate-950 dark:text-slate-50 shadow-xl dark:shadow-2xl transition-all duration-700 hover:shadow-2xl hover:-translate-y-2 p-6 h-full flex flex-col justify-between"
            [class.opacity-100]="isVisible()['story-' + $index]"
            [class.translate-y-0]="isVisible()['story-' + $index]"
            [class.opacity-0]="!isVisible()['story-' + $index]"
            [class.translate-y-8]="!isVisible()['story-' + $index]"
            [style.transition-delay]="$index * 150 + 'ms'"
          >
            <div>
               <div class="flex gap-1 mb-4">
                  @for (s of [1,2,3,4,5]; track s) {
                    <app-icon name="Star" className="w-4 h-4 fill-yellow-400 text-yellow-400"></app-icon>
                  }
               </div>
               <p class="text-slate-700 dark:text-slate-300 text-sm leading-relaxed mb-6">"{{story.text}}"</p>
            </div>
            <div class="flex items-center gap-3">
               <div class="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center font-bold text-indigo-600">
                  {{story.name.charAt(0)}}
               </div>
               <div>
                  <p class="font-bold text-sm text-slate-900 dark:text-white">{{story.name}}</p>
                  <p class="text-xs text-slate-500">{{story.company}}</p>
               </div>
            </div>
          </div>
        }
      </div>
    </div>
  </section>

  <!-- FAQ -->
  <section class="py-24 bg-slate-50 dark:bg-slate-950">
    <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
       <h2 
          id="faq-header"
          data-animate
          class="text-3xl font-display font-bold text-center mb-12 transition-all duration-700"
          [class.opacity-100]="isVisible()['faq-header']"
          [class.translate-y-0]="isVisible()['faq-header']"
          [class.opacity-0]="!isVisible()['faq-header']"
          [class.translate-y-8]="!isVisible()['faq-header']"
       >
          Common Questions
       </h2>
       <div class="space-y-4">
          @for (faq of faqs; track $index) {
             <div 
                [id]="'faq-' + $index"
                data-animate
                class="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden transition-all duration-700"
                [class.opacity-100]="isVisible()['faq-' + $index]"
                [class.translate-y-0]="isVisible()['faq-' + $index]"
                [class.opacity-0]="!isVisible()['faq-' + $index]"
                [class.translate-y-8]="!isVisible()['faq-' + $index]"
                [style.transition-delay]="$index * 100 + 'ms'"
             >
                <details class="group">
                    <summary class="flex items-center justify-between p-6 cursor-pointer list-none hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                        <span class="font-bold text-lg text-slate-900 dark:text-white flex items-center gap-3">
                            <span class="w-8 h-8 rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 flex items-center justify-center text-xs shrink-0">?</span>
                            {{faq.q}}
                        </span>
                        <app-icon name="ChevronDown" className="w-5 h-5 text-slate-400 group-open:rotate-180 transition-transform duration-300"></app-icon>
                    </summary>
                    <div class="px-6 pb-6 pl-[4.5rem] pt-0 text-slate-600 dark:text-slate-400 text-sm leading-relaxed animate-fade-in">
                        {{faq.a}}
                    </div>
                </details>
             </div>
          }
       </div>
    </div>
  </section>

  <!-- CTA Banner -->
  <section class="py-20 bg-indigo-600 relative overflow-hidden">
     <div class="absolute inset-0 opacity-20">
        <div class="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent opacity-50"></div>
     </div>
     <div 
        id="cta-box"
        data-animate
        class="max-w-4xl mx-auto px-4 text-center relative z-10 text-white transition-all duration-700"
        [class.opacity-100]="isVisible()['cta-box']"
        [class.translate-y-0]="isVisible()['cta-box']"
        [class.opacity-0]="!isVisible()['cta-box']"
        [class.translate-y-8]="!isVisible()['cta-box']"
     >
        <h2 class="text-4xl md:text-5xl font-display font-bold mb-6">Don't search alone.</h2>
        <p class="text-indigo-100 text-lg mb-8">Join the community of 850+ job seekers supporting each other.</p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
           <app-button variant="white" (onClick)="scrollToSection('pricing')">
              View Plans
           </app-button>
           <app-button 
              className="bg-indigo-700 text-white border border-indigo-500 hover:bg-indigo-800" 
              (onClick)="handlePlanClick(LINKS.FREE_TELEGRAM, 'CTA Banner Free Group')"
           >
              Join Free Group
              <app-icon name="ExternalLink" className="ml-2 w-4 h-4"></app-icon>
           </app-button>
        </div>
     </div>
  </section>
  `
})
export class LandingComponent {
  private document = inject(DOCUMENT);

  // State Signals
  isVisible = signal<Record<string, boolean>>({});
  scrollY = signal(0);
  premiumCycle = signal<'monthly' | 'quarterly'>('monthly');
  earlyCycle = signal<'monthly' | 'quarterly'>('monthly');

  LINKS = {
    FREE_TELEGRAM: "https://t.me/+lLd2h5Iae204Nzk1",
    PREMIUM_MONTHLY: "https://payments.cashfree.com/forms/referrix-premium-2m",
    PREMIUM_QUARTERLY: "https://payments.cashfree.com/forms/referrix-premium-3m",
    EARLY_MONTHLY: "https://payments.cashfree.com/forms/referrix-early-2m",
    EARLY_QUARTERLY: "https://payments.cashfree.com/forms/referrix-early-3m",
    TOOLKIT_FALLBACK: "https://t.me/+lLd2h5Iae204Nzk1",
    TOOLKIT_PAYMENT: "https://payments.cashfree.com/forms/job-seekers-toolkit"
  };

  stats = [
    { label: 'Job Seekers', value: '850+', icon: 'Users' },
    { label: 'Referrals Sent', value: '420+', icon: 'CheckCircle2' },
    { label: 'Companies', value: '60+', icon: 'Building2' },
    { label: 'Success Rate', value: '68%', icon: 'TrendingUp' }
  ];

  steps = [
    { icon: 'Target', title: 'Choose Plan', desc: 'Select the membership that fits your career goals.' },
    { icon: 'Users', title: 'Join Group', desc: 'Instant access to our exclusive Telegram channels.' },
    { icon: 'Zap', title: 'Get Referrals', desc: 'Daily verified openings sent directly to you.' },
    { icon: 'Award', title: 'Get Hired', desc: 'Apply with referrals and land more interviews.' }
  ];

  stories = [
    {
      name: "Ananya R.",
      role: "Fresh Graduate",
      text: "Honestly, the best part isn't even the referrals, it's the verified HR list. I cold emailed 50 people, got 3 replies, and 1 interview. That's way better than my usual 0 replies.",
      company: "Placed at Fintech Startup"
    },
    {
      name: "Rahul K.",
      role: "SDE-1 Aspirant",
      text: "I was skeptical about paying ₹200 but the daily list in the Telegram group saves me hours of scrolling LinkedIn. The referrals are legit, spoke to a guy from Oracle yesterday.",
      company: "Interviewing at Oracle"
    },
    {
      name: "Sarah M.",
      role: "Product Intern",
      text: "The resume templates in the Early Access group actually worked. My ATS score went from 40 to 85. Got a callback from a referral link posted last week.",
      company: "Intern at Swiggy"
    }
  ];

  faqs = [
    { q: "How does the referral system work?", a: "Once you subscribe, you'll be added to a group based on your plan. Referrals and job updates are shared in the group covering multiple companies and job roles - it's not individual-specific but a shared pool for all members." },
    { q: "Will I get referrals for my specific role or company?", a: "Referrals are shared across the group and include a mix of companies and job roles. It's a group-based plan, so all members in your plan receive the same referrals and job updates daily." },
    { q: "How long does it take to start receiving referrals?", a: "Premium members start receiving 25-30 daily updates within 48 hours. Early Access members get 35-40 daily updates with 24-hour priority access." },
    { q: "What if I don't get a job offer?", a: "We provide quality referrals and job updates, not guaranteed job offers. However, referrals increase your interview chances by 3x. If we don't deliver as promised, we offer a full refund within 7 days." },
    { q: "Are the referrers really current employees?", a: "Yes, all our referrers are verified current employees. We maintain relationships with professionals across 60+ companies who have successfully referred candidates." },
    { q: "What's included in the group?", a: "You'll receive daily job postings, referral opportunities, and updates from multiple companies and roles. The more premium your plan, the more updates you receive daily." }
  ];

  freePlanFeatures = ['Free access to community', 'Basic job alerts', '4-5 daily job updates', 'Join Telegram group', 'Monthly career newsletter'];
  freePlanMissing = ['Verified Referrals', 'LinkedIn Optimization', 'Professional Resume Review', 'Priority Support', 'Early Access to Updates'];
  
  premiumPlanFeatures = ['Free access to community', '25-30 daily referrals/job updates', 'Verified Referrals', '48-hour turnaround time', 'LinkedIn profile optimization'];
  premiumPlanMissing = ['Professional Resume Review', 'Priority Support', 'Early Access to Updates', 'ATS Score Analysis', 'Resume Templates'];

  earlyPlanFeatures = ['Free access to community', '35-40 daily job updates/referrals', 'Verified Referrals', '24-hour turnaround time', 'LinkedIn profile optimization', 'Professional Resume Review', 'Priority Support', 'Early Access to Updates', 'ATS Score Analysis', 'Resume Templates'];

  constructor() {
    afterNextRender(() => {
      // Intersection Observer for Animations
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              this.isVisible.update(prev => ({ ...prev, [entry.target.id]: true }));
            }
          });
        },
        { threshold: 0.1 }
      );

      this.document.querySelectorAll('[data-animate]').forEach((el) => {
        observer.observe(el);
      });

      // Scroll Listener for Parallax
      const handleScroll = () => {
        this.scrollY.set(window.scrollY);
      };

      window.addEventListener('scroll', handleScroll, { passive: true });
    });
  }

  scrollToSection(id: string) {
    const element = this.document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }

  handlePlanClick(link: string, planName?: string) {
    // Open link
    window.open(link, '_blank');
  }
}
