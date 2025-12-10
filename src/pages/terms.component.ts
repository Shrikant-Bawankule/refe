import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-terms-conditions',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="min-h-screen pt-32 pb-20 px-4 md:px-8 max-w-4xl mx-auto">
      <div class="bg-white dark:bg-slate-900 rounded-3xl p-8 md:p-12 shadow-xl border border-slate-200 dark:border-slate-800">
        <h1 class="font-display font-bold text-3xl md:text-4xl mb-8 text-slate-900 dark:text-white">Terms & Conditions – Referrix</h1>
        
        <div class="prose dark:prose-invert max-w-none text-slate-600 dark:text-slate-400 leading-relaxed">
          <p class="mb-6">By using Referrix or making any purchase, you agree to the following terms:</p>

          <h2 class="font-display font-bold text-xl text-slate-900 dark:text-white mt-8 mb-4">Services Provided</h2>
          <p class="mb-4">Referrix provides:</p>
          <ul class="list-disc pl-5 mb-6 space-y-2">
            <li>Access to private Telegram referral groups</li>
            <li>Job notifications shared by industry professionals</li>
            <li>A downloadable job seeker toolkit</li>
          </ul>
          <p class="mb-6 font-medium">We do not guarantee job placement or recruitment selection — we facilitate referral information sharing only.</p>

          <h2 class="font-display font-bold text-xl text-slate-900 dark:text-white mt-8 mb-4">Digital Access</h2>
          <ul class="list-disc pl-5 mb-6 space-y-2">
            <li>Upon successful payment, Telegram invitations or PDFs are delivered instantly via email.</li>
            <li>All access is personal and non-transferable.</li>
          </ul>

          <h2 class="font-display font-bold text-xl text-slate-900 dark:text-white mt-8 mb-4">Usage Rules</h2>
          <p class="mb-4">You strictly agree:</p>
          <ul class="list-disc pl-5 mb-6 space-y-2">
            <li>❌ Not to share group invite links</li>
            <li>❌ Not to redistribute PDF toolkits</li>
            <li>❌ Not to copy or repost premium content</li>
          </ul>
          <p class="mb-4">If misuse is detected:</p>
          <ul class="list-disc pl-5 mb-6 space-y-2">
            <li>Access will be revoked immediately</li>
            <li>You may be removed from all Referrix groups</li>
            <li>No refund will apply</li>
          </ul>

          <h2 class="font-display font-bold text-xl text-slate-900 dark:text-white mt-8 mb-4">Prohibited Activities</h2>
          <ul class="list-disc pl-5 mb-6 space-y-2">
            <li>Content misuse</li>
            <li>Link or PDF sharing</li>
            <li>Fraud or payment abuse</li>
            <li>Harassment or spamming inside communities</li>
          </ul>

          <h2 class="font-display font-bold text-xl text-slate-900 dark:text-white mt-8 mb-4">Payments</h2>
          <p class="mb-6">All payments are final and processed securely through Cashfree.</p>

          <h2 class="font-display font-bold text-xl text-slate-900 dark:text-white mt-8 mb-4">Disclaimer</h2>
          <p class="mb-6">Referrix does not control employer hiring decisions. Job referrals are shared opportunities only — hiring remains the employer’s choice.</p>

          <h2 class="font-display font-bold text-xl text-slate-900 dark:text-white mt-8 mb-4">Support</h2>
          <p class="mb-6">For any queries, contact: <a href="mailto:referrix.team@gmail.com" class="text-indigo-600 dark:text-indigo-400 font-medium">referrix.team@gmail.com</a></p>
        </div>
      </div>
    </div>
  `
})
export class TermsConditionsComponent {}
