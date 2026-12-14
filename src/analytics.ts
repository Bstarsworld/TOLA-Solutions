// Google Analytics 4 for the Google Ad Grant.
// Nothing loads until SITE_INFO.googleAnalyticsId is set (a "G-XXXXXXX" ID from analytics.google.com).
// Events sent (mark the starred ones as "key events" in GA4, then import them into Google Ads as conversions):
//   * generate_lead      a contact, volunteer, partner or program form reached the thank-you page
//   * donation_reported  a visitor pressed "I've donated" and reached the thank-you page
//   * sign_up            footer mailing-list signup
//   * click_donate       opened the donation form (Zeffy)
//     click_phone / click_email   tapped the phone number or email address
//     page_view          every page, including moves inside the site
import { SITE_INFO } from './data/siteData';

type Params = Record<string, string | number | undefined>;
type GtagWindow = Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void };

const id = () => SITE_INFO.googleAnalyticsId;
const w = () => (typeof window === 'undefined' ? null : (window as GtagWindow));
let started = false;

export function initAnalytics() {
  const win = w();
  if (!win || !id() || started) return;
  started = true;
  win.dataLayer = win.dataLayer || [];
  win.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    win.dataLayer!.push(arguments);
  };
  win.gtag('js', new Date());
  // Page views are sent by trackPageView so moves between pages inside the site count too.
  win.gtag('config', id(), { send_page_view: false });
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id())}`;
  document.head.appendChild(s);

  // Phone, email and donation-form links anywhere on the site
  document.addEventListener('click', (e) => {
    const a = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
    if (!a) return;
    const href = a.getAttribute('href') || '';
    if (href.startsWith('tel:')) trackEvent('click_phone');
    else if (href.startsWith('mailto:')) trackEvent('click_email');
    else if (href.includes('zeffy.com')) trackEvent('click_donate', { method: 'zeffy_link' });
  }, true);
}

export function trackEvent(name: string, params: Params = {}) {
  initAnalytics(); // pages can send events before the app's own startup code has run
  const win = w();
  if (!win?.gtag || !id()) return;
  win.gtag('event', name, params);
}

export function trackPageView(path: string, title: string) {
  trackEvent('page_view', { page_path: path, page_location: window.location.href, page_title: title });
}

// Called by the thank-you page with the ?type= it was sent with.
export function trackConversion(type: string) {
  if (type === 'donation') trackEvent('donation_reported', { form_type: type });
  else trackEvent('generate_lead', { form_type: type });
}
