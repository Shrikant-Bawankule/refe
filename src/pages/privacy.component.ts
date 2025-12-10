import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-privacy-policy',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="min-h-screen pt-32 pb-20 px-4 md:px-8 max-w-4xl mx-auto">
      <div class="bg-white dark:bg-slate-900 rounded-3xl p-8 md:p-12 shadow-xl border border-slate-200 dark:border-slate-800">
        <h1 class="font-display font-bold text-3xl md:text-4xl mb-8 text-slate-900 dark:text-white">Privacy Policy – Referrix</h1>
        
        <div class="prose dark:prose-invert max-w-none text-slate-600 dark:text-slate-400 leading-relaxed">
          <p class="mb-6">At Referrix, your privacy is important to us. This Privacy Policy explains how we collect, use, and protect your information when you use our website and services.</p>

          <h2 class="font-display font-bold text-xl text-slate-900 dark:text-white mt-8 mb-4">Information We Collect</h2>
          <p class="mb-4">When you purchase a plan or contact us, we may collect the following details:</p>
          <ul class="list-disc pl-5 mb-6 space-y-2">
            <li>Full name</li>
            <li>Email address</li>
            <li>Phone number</li>
            <li>Payment transaction information (via Cashfree)</li>
            <li>Plan selected (Toolkit, Early Access, or Premium)</li>
          </ul>
          <p class="mb-6 font-medium text-slate-900 dark:text-white">We do not store any card, UPI, or banking information — all payments are securely processed by Cashfree.</p>

          <h2 class="font-display font-bold text-xl text-slate-900 dark:text-white mt-8 mb-4">How We Use Your Information</h2>
          <p class="mb-4">Your information is used only to:</p>
          <ul class="list-disc pl-5 mb-6 space-y-2">
            <li>Deliver purchased services (Telegram channel access or toolkit PDF)</li>
            <li>Send payment confirmation emails</li>
            <li>Provide job updates and referrals</li>
            <li>Offer customer support</li>
            <li>Maintain internal records</li>
          </ul>
          <p class="mb-6">We never sell or share your data with third-party marketers or advertisers.</p>

          <h2 class="font-display font-bold text-xl text-slate-900 dark:text-white mt-8 mb-4">Data Storage</h2>
          <p class="mb-4">Customer information is stored securely in:</p>
          <ul class="list-disc pl-5 mb-6 space-y-2">
            <li>Gmail communication records</li>
            <li>Protected databases (Google Sheets for order processing)</li>
          </ul>
          <p class="mb-6">Access to these systems is restricted to authorized team members only.</p>

          <h2 class="font-display font-bold text-xl text-slate-900 dark:text-white mt-8 mb-4">Data Safety</h2>
          <p class="mb-6">We use reasonable security measures to protect your data but no online transmission can be guaranteed 100% secure.</p>

          <h2 class="font-display font-bold text-xl text-slate-900 dark:text-white mt-8 mb-4">Cookies</h2>
          <p class="mb-6">Referrix does not use any cookies or trackers except optional analytics tools to understand website usage.</p>

          <h2 class="font-display font-bold text-xl text-slate-900 dark:text-white mt-8 mb-4">User Rights</h2>
          <p class="mb-6">You may request access, correction, or removal of your personal data by contacting us at: <a href="mailto:referrix.team@gmail.com" class="text-indigo-600 dark:text-indigo-400 font-medium">referrix.team@gmail.com</a></p>

          <h2 class="font-display font-bold text-xl text-slate-900 dark:text-white mt-8 mb-4">Policy Updates</h2>
          <p class="mb-6">This Privacy Policy may be updated occasionally. Changes will be posted on this page.</p>
        </div>
      </div>
    </div>
  `
})
export class PrivacyPolicyComponent {}
