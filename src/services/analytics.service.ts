
import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

declare global {
  interface Window {
    dataLayer: any[];
    gtag: (...args: any[]) => void;
  }
}

@Injectable({
  providedIn: 'root'
})
export class AnalyticsService {
  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  init() {
    if (isPlatformBrowser(this.platformId)) {
      console.log('Analytics Service Initialized');
      // The actual script loading happens in index.html
    }
  }

  trackEvent(eventName: string, eventDetails: any) {
    if (isPlatformBrowser(this.platformId) && window.gtag) {
      window.gtag('event', eventName, eventDetails);
    }
  }
}
