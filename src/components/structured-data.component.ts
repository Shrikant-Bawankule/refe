
import { Component, OnInit, inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';

@Component({
  selector: 'app-structured-data',
  standalone: true,
  template: '',
})
export class StructuredDataComponent implements OnInit {
  private document = inject(DOCUMENT);

  ngOnInit() {
    const script = this.document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": "Referrix",
      "url": "https://referrix.com",
      "logo": "https://referrix.com/assets/logo.png",
      "description": "Get Quality Job Referrals From Real Employees. A landing page for a job referral platform.",
      "sameAs": [
        "https://t.me/referrix_community",
        "https://linkedin.com/company/referrix"
      ],
      "contactPoint": {
        "@type": "ContactPoint",
        "email": "referrix.team@gmail.com",
        "contactType": "customer support"
      }
    });
    this.document.head.appendChild(script);

    // Product Schema for Subscription
    const productScript = this.document.createElement('script');
    productScript.type = 'application/ld+json';
    productScript.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Product",
      "name": "Referrix Premium Membership",
      "description": "Access to verified job referrals and daily updates from 60+ companies.",
      "image": "https://referrix.com/assets/cover.png",
      "brand": {
        "@type": "Brand",
        "name": "Referrix"
      },
      "offers": {
        "@type": "AggregateOffer",
        "lowPrice": "0",
        "highPrice": "382",
        "priceCurrency": "INR"
      }
    });
    this.document.head.appendChild(productScript);
  }
}
