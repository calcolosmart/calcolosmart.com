'use client';

import { useCallback, useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { createGtag } from '@/lib/analytics/gtag';

const GA_MEASUREMENT_ID = 'G-0HDKNVKMG5';
const CONSENT_STORAGE_KEY = 'calcolosmart_cookie_consent';
const CONSENT_EVENT = 'calcolosmart:consent-updated';

type CookiePreferences = {
  analytics?: boolean;
};

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    'ga-disable-G-0HDKNVKMG5'?: boolean;
  }
}

function readAnalyticsConsent(): boolean {
  try {
    const stored = localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!stored) return false;
    const preferences = JSON.parse(stored) as CookiePreferences;
    return preferences.analytics === true;
  } catch {
    return false;
  }
}

function clearGoogleAnalyticsCookies() {
  const cookieNames = document.cookie
    .split(';')
    .map((cookie) => cookie.trim().split('=')[0])
    .filter((name) => /^_ga($|_)/.test(name));

  for (const name of cookieNames) {
    document.cookie = `${name}=; Max-Age=0; path=/; SameSite=Lax`;
    document.cookie = `${name}=; Max-Age=0; path=/; domain=.${window.location.hostname}; SameSite=Lax`;
  }
}

export function GoogleAnalytics() {
  const pathname = usePathname();
  const pathnameRef = useRef(pathname);
  const loadStateRef = useRef<'idle' | 'loading' | 'ready'>('idle');
  const analyticsAllowedRef = useRef(false);
  const lastPageViewRef = useRef<string | null>(null);

  const sendPageView = useCallback(() => {
    if (
      !analyticsAllowedRef.current ||
      loadStateRef.current !== 'ready' ||
      !window.gtag
    ) {
      return;
    }

    const currentPath = pathnameRef.current || '/';
    if (lastPageViewRef.current === currentPath) return;

    lastPageViewRef.current = currentPath;
    window.gtag('event', 'page_view', {
      page_path: currentPath,
      page_location: window.location.href,
      page_title: document.title,
    });
  }, []);

  const syncAnalyticsConsent = useCallback((enabled: boolean) => {
    analyticsAllowedRef.current = enabled;
    window['ga-disable-G-0HDKNVKMG5'] = !enabled;

    if (!enabled) {
      window['ga-disable-G-0HDKNVKMG5'] = true;
      window.gtag?.('consent', 'update', {
        analytics_storage: 'denied',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
      });
      lastPageViewRef.current = null;
      clearGoogleAnalyticsCookies();
      return;
    }

    if (loadStateRef.current === 'ready') {
      window.gtag?.('consent', 'update', { analytics_storage: 'granted' });
      sendPageView();
      return;
    }

    if (loadStateRef.current === 'loading') return;

    loadStateRef.current = 'loading';
    window.dataLayer = window.dataLayer || [];
    // Must push the native `arguments` object (see lib/analytics/gtag.ts):
    // a rest-parameter array is silently ignored by gtag.js, so the tag
    // loads but consent/config/page_view never run and nothing is collected.
    window.gtag = createGtag(window.dataLayer);
    window.gtag('consent', 'default', {
      analytics_storage: 'denied',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      wait_for_update: 500,
    });

    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
    script.onload = () => {
      window.gtag?.('js', new Date());
      // Consent state before config, so the first page_view is measured
      // with analytics_storage granted (script only loads after consent).
      window.gtag?.('consent', 'update', {
        analytics_storage: analyticsAllowedRef.current ? 'granted' : 'denied',
      });
      window.gtag?.('config', GA_MEASUREMENT_ID, { send_page_view: false });
      loadStateRef.current = 'ready';
      sendPageView();
    };
    script.onerror = () => {
      loadStateRef.current = 'idle';
      script.remove();
    };

    document.head.appendChild(script);
  }, [sendPageView]);

  useEffect(() => {
    pathnameRef.current = pathname;
    sendPageView();
  }, [pathname, sendPageView]);

  useEffect(() => {
    const handleConsentChange = (event: Event) => {
      const customEvent = event as CustomEvent<CookiePreferences>;
      syncAnalyticsConsent(customEvent.detail?.analytics === true);
    };

    window.addEventListener(CONSENT_EVENT, handleConsentChange);
    syncAnalyticsConsent(readAnalyticsConsent());

    return () => {
      window.removeEventListener(CONSENT_EVENT, handleConsentChange);
    };
  }, [syncAnalyticsConsent]);

  return null;
}
