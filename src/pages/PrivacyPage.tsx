import { SITE_INFO } from '../data/siteData';
import { PageRoute, ModalType } from '../types';
import { pathOf } from '../routes';

interface PrivacyPageProps {
  onNavigate: (page: PageRoute) => void;
  onOpenModal?: (type: ModalType) => void;
}

const sections: { title: string; body: string[] }[] = [
  {
    title: 'Who we are',
    body: [
      `${SITE_INFO.name} ("TOLA Solutions", "we") is a 501(c)(3) youth mentoring nonprofit at ${SITE_INFO.address}. This policy explains what information our website, tolasolutions.org, collects and how we use it.`,
    ],
  },
  {
    title: 'Information you give us',
    body: [
      'When you use a form on our site (contact, volunteer, partnership, program interest or our mailing list), we collect what you type in: usually your name, email address and phone number, your area of interest, a youth participant\'s age or grade if you choose to share it, and your message.',
      'Form submissions are delivered to our email inbox (info@tolasolutions.org) through FormSubmit, an email-delivery service. We use them only to answer you, arrange volunteering or program participation, and, if you join our mailing list, send occasional updates about our programs and events.',
    ],
  },
  {
    title: 'Donations',
    body: [
      'Donations are processed by Zeffy, a payment platform for nonprofits. Your card or bank details go directly to Zeffy; we never see or store them. Zeffy shares your name, email and gift details with us so we can thank you and send tax receipts. Zeffy\'s own privacy policy applies to information you give them.',
    ],
  },
  {
    title: 'Analytics and advertising',
    body: [
      'We use Google Analytics to understand how people find and use our site: pages visited, how long, the type of device and browser, the general area (city or region) a visit comes from, and whether a form was completed. Google Analytics uses cookies to do this. We use these reports to improve the site and to measure our ads through the Google Ad Grants program, which promotes our programs in Google search results.',
      'We do not send your name, email address or phone number to Google Analytics. You can block it with your browser\'s cookie settings or with Google\'s opt-out add-on at tools.google.com/dlpage/gaoptout. Learn how Google uses this data at policies.google.com/technologies/partner-sites.',
      'Our site also loads fonts from Google Fonts, which receives your browser\'s standard connection information (such as IP address) to deliver them.',
    ],
  },
  {
    title: 'What we don\'t do',
    body: [
      'We do not sell, rent or trade your personal information. We share it only with the service providers named above to run our site and programs, or when the law requires it.',
    ],
  },
  {
    title: 'Children\'s privacy',
    body: [
      'Our programs serve youth, but our website forms are meant for parents, guardians and adults. We do not knowingly collect personal information online from children under 13. If you believe a child has sent us information, contact us and we will delete it.',
    ],
  },
  {
    title: 'How long we keep information',
    body: [
      'We keep form messages and contact details only as long as we need them to respond, run our programs, keep donation records the law requires, or send updates you asked for.',
    ],
  },
  {
    title: 'Your choices',
    body: [
      'You can unsubscribe from our emails at any time, or ask us to see, correct or delete the information we hold about you, by emailing info@tolasolutions.org or calling (386) 259-5542.',
    ],
  },
  {
    title: 'Changes to this policy',
    body: [
      'If we change how we handle information, we will update this page and the date below.',
    ],
  },
];

export function PrivacyPage({ onNavigate }: PrivacyPageProps) {
  return (
    <div className="w-full">
      <section className="bg-[#49B7C9] text-[#FAF8F4] py-14 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-3">
          <h1 className="text-3xl sm:text-5xl font-bold font-serif leading-tight">Privacy Policy</h1>
          <p className="text-base sm:text-lg text-[#FAF8F4]/95">Last updated: December 14, 2026</p>
        </div>
      </section>

      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto bg-white rounded-3xl p-6 sm:p-10 shadow-sm border border-stone-200 space-y-8">
          {sections.map((s) => (
            <div key={s.title} className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold font-serif text-[#0791AE]">{s.title}</h2>
              {s.body.map((p, i) => (
                <p key={i} className="text-stone-700 leading-relaxed">{p}</p>
              ))}
            </div>
          ))}

          <div className="space-y-3 border-t border-stone-200 pt-8">
            <h2 className="text-xl sm:text-2xl font-bold font-serif text-[#0791AE]">Contact us</h2>
            <p className="text-stone-700 leading-relaxed">
              {SITE_INFO.name}
              <br />
              {SITE_INFO.address}
              <br />
              <a className="text-[#0791AE] hover:underline" href={`mailto:${SITE_INFO.email}`}>{SITE_INFO.email}</a>
              {' · '}
              <a className="text-[#0791AE] hover:underline" href={`tel:${SITE_INFO.phonePrimary.replace(/[^\d]/g, '')}`}>{SITE_INFO.phonePrimary}</a>
            </p>
            <p className="text-stone-700">
              Questions about our programs?{' '}
              <a
                href={pathOf('contact')}
                onClick={(e) => { e.preventDefault(); onNavigate('contact'); }}
                className="text-[#0791AE] font-semibold hover:underline"
              >
                Visit our contact page
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
