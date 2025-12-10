import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-refund-policy',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="min-h-screen pt-32 pb-20 px-4 md:px-8 max-w-4xl mx-auto">
      <div class="bg-white dark:bg-slate-900 rounded-3xl p-8 md:p-12 shadow-xl border border-slate-200 dark:border-slate-800">
        <h1 class="font-display font-bold text-3xl md:text-4xl mb-8 text-slate-900 dark:text-white">Refund & Cancellation Policy – Referrix</h1>
        
        <div class="prose dark:prose-invert max-w-none text-slate-600 dark:text-slate-400 leading-relaxed">
          <p class="mb-6">Due to the nature of instant-access digital products, we generally do not support refunds once service has been delivered.</p>

          <h2 class="font-display font-bold text-xl text-slate-900 dark:text-white mt-8 mb-4">Refund Eligibility</h2>
          <p class="mb-4">Refunds may be considered only if:</p>
          <ul class="list-disc pl-5 mb-6 space-y-2">
            <li>✅ Payment was successful but access was not delivered due to technical failure from our system.</li>
          </ul>

          <h2 class="font-display font-bold text-xl text-slate-900 dark:text-white mt-8 mb-4">Non-Refundable Cases</h2>
          <p class="mb-4">Refunds will not be provided for:</p>
          <ul class="list-disc pl-5 mb-6 space-y-2">
            <li>❌ Change of mind after access delivery</li>
            <li>❌ Joining the Telegram group and then requesting refund</li>
            <li>❌ Downloading toolkit PDFs</li>
            <li>❌ Access suspension due to misuse / violations</li>
            <li>❌ Failure to receive job offers</li>
          </ul>

          <h2 class="font-display font-bold text-xl text-slate-900 dark:text-white mt-8 mb-4">Support Resolution</h2>
          <p class="mb-6">If you experience delivery issues, please report within 24 hours of purchase at: <a href="mailto:referrix.team@gmail.com" class="text-indigo-600 dark:text-indigo-400 font-medium">referrix.team@gmail.com</a>. Our team will verify and resolve the case manually.</p>

          <h2 class="font-display font-bold text-xl text-slate-900 dark:text-white mt-8 mb-4">Refund Processing Time</h2>
          <p class="mb-6">Approved refunds are processed through the original payment method via Cashfree within 7–10 business days.</p>
        </div>
      </div>
    </div>
  `
})
export class RefundPolicyComponent {}
