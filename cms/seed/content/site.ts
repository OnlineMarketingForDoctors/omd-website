/**
 * Site-wide settings: navigation, footer, offices, social, tracking.
 * Will become the Sanity `siteSettings` + `navigation` singletons.
 *
 * URLs mirror the live WordPress site so existing links/SEO keep working as
 * other pages are migrated.
 */
import type { GhlForm, Link, NavItem, Office, SocialLink } from '../types';

export const site = {
  name: 'Online Marketing For Doctors',
  shortName: 'OMD',
  url: 'https://onlinemarketingfordoctors.com',
  locale: 'en_AU',
  phone: { label: 'Call', href: 'tel:+61291917388' },
  searchAction: '/search/',
};

/* ------------------------------------------------------------------ */
/* Tracking & third-party embeds (all carried over from the live site) */
/* ------------------------------------------------------------------ */
export const tracking = {
  gtmId: 'GTM-T2RF6F5',
  metaPixelId: '1926927687526959',
  /** GoHighLevel / LeadConnector chat widget */
  ghlChatWidgetId: '692d44ed36936d69f797a7d7',
};

export const ghlForms = {
  contactShort: { id: 'fR2chSfDjXYlqwbo4AnZ', name: 'Contact SHORT', height: 793 },
  soldBeforeTheySitDown: { id: 'hqgguWswHT911ajzzRoU', name: 'Sold Before They Sit Down', height: 676 },
} satisfies Record<string, GhlForm>;

/* ------------------------------------------------------------------ */
/* Navigation                                                          */
/* ------------------------------------------------------------------ */
const whoWeHelp: NavItem[] = [
  {
    label: 'Hair Transplant Clinics',
    href: '/hair-transplant-marketing/',
    children: [
      { label: 'Hair Transplant Email Automation', href: '/email-automations-hair-transplant/' },
      { label: 'Hair Transplant Sales Funnel', href: '/hair-transplant-sales-funnel/' },
    ],
  },
  {
    label: 'Plastic Surgeons',
    href: '/plastic-surgeon-marketing/',
    children: [{ label: 'Web Design For Cosmetic & Plastic Surgeons', href: '/web-design-for-cosmetic-plastic-surgeons/' }],
  },
  { label: 'Aesthetic Clinics', href: '/marketing-for-aesthetic-clinics/' },
  {
    label: 'Rheumatologists',
    href: '/rheumatologists/',
    children: [{ label: 'Web Design For Rheumatologists', href: '/web-design-for-rheumatologists/' }],
  },
  {
    label: 'Orthopaedic Surgeons',
    href: '/orthopaedic-surgeons/',
    children: [{ label: 'Web Design For Orthopaedic Surgeons', href: '/web-design-for-orthopaedic-surgeons/' }],
  },
  { label: 'Dermatologists', href: '/dermatologists/' },
  { label: 'Vein Clinics', href: '/vein-surgeons/' },
  { label: 'Vasectomy Clinics', href: '/vasectomy-marketing/' },
  { label: 'Opthalmologists', href: '/ophthalmology-marketing/' },
  { label: 'Weight Loss Surgery Clinics', href: '/marketing-for-weight-loss-surgery-clinics/' },
  { label: 'Mental Health Clinics', href: '/marketing-for-mental-health-clinics/' },
  { label: 'Chiropractors', href: '/chiropractors/' },
  { label: 'Men & Women Health Doctors', href: '/men-women-health-doctors/' },
  { label: 'Dentists', href: '/dental-marketing/' },
  { label: 'Veterinary Practices', href: '/veterinary-seo/' },
  { label: 'GP Practices', href: '/gp-practice-marketing/' },
];

const services: NavItem[] = [
  { label: 'Digital Marketing Strategy', href: '/digital-marketing-strategy/' },
  { label: 'Patient Generation Blueprint', href: '/patient-generation-blueprint/' },
  {
    label: 'Web Design & Development',
    href: '/medical-web-design/',
    children: [
      { label: 'Pricing Proposal', href: '/web-design-quote/' },
      { label: 'Website Audit', href: '/website-audit/' },
    ],
  },
  { label: 'Google Advertising', href: '/medical-paid-advertising/' },
  { label: 'Facebook & Instagram Advertising', href: '/facebook-instagram-advertising/' },
  { label: 'Search Engine Optimisation', href: '/medical-seo-services/' },
  { label: 'App Development', href: '/app-development-services/' },
  { label: '24/7 AI Patient Coordinator', href: '/ai-assistant-for-medical-clinics/' },
  { label: 'AI Marketing Services', href: '/ai-marketing/' },
  { label: 'Sales Funnel', href: '/medical-sales-funnel/' },
  { label: 'Photography', href: '/photography/' },
  { label: 'Videography', href: '/videography/' },
  { label: 'CRM For Medical Practices', href: '/crm-for-medical-practices/' },
  { label: 'PR and Digital Media Services', href: '/pr-and-digital-media-services/' },
  { label: 'Referral Marketing', href: '/referral-marketing/' },
  { label: 'Content Marketing', href: '/medical-content-marketing/' },
  { label: 'Reputation Management', href: '/reputation-building/' },
  { label: 'Email Marketing', href: '/medical-email-marketing/' },
  { label: 'Online Presence Analysis', href: '/medical-online-presence-analysis/' },
];

/** The pill menu in the centre of the header. */
export const mainNav: NavItem[] = [
  {
    label: 'About',
    href: '/about-us/',
    children: [
      {
        label: 'Meet Our Directors',
        children: [
          { label: 'About Huyen Truong', href: '/about-huyen-truong/' },
          { label: 'About Steven Tait', href: '/about-steven-tait/' },
        ],
      },
      { label: 'Meet Our Team', href: '/meet-our-team/' },
      { label: 'How We Roll', href: '/how-we-roll/' },
    ],
  },
  { label: 'Services', href: '/services/', children: services },
  { label: 'Who We Help', children: whoWeHelp },
  { label: 'Shop', href: '/shop/', children: [{ label: 'Practice Acceleration Programs', href: '/practice-acceleration-programs/' }] },
  {
    label: 'OMD Media',
    children: [
      { label: 'OMD TV', href: '/omd-tv/' },
      { label: 'OMD Podcasts', href: '/podcast/' },
      { label: 'OMD Guest Podcasts', href: '/podcast-guests/' },
      { label: 'OMD Media Mentions', href: '/media-coverage/' },
      { label: 'Event Gallery', href: '/event-gallery/' },
      { label: 'Blog / News', href: '/blog/' },
    ],
  },
  {
    label: 'Our Work',
    href: '/our-work/',
    children: [
      { label: 'Case Studies', href: '/case-studies/' },
      { label: 'Project Portfolio', href: '/our-work/' },
      { label: 'Success Stories', href: '/testimonials/' },
    ],
  },
  {
    label: 'Contact',
    href: '/contact-us/',
    children: [
      { label: 'Book a Discovery Call', href: '/discovery-call-booking/' },
      { label: 'Book a Strategy Call', href: '/strategy-call-booking/' },
      { label: 'Book a Lunch & Learn Training', href: '/lunch-learn-booking/' },
      { label: 'Locations', href: '/contact-us/#locations' },
      { label: 'Parking Information', href: '/contact-us/#parking' },
    ],
  },
];

const locations: NavItem[] = [
  {
    label: 'Australia',
    href: '/au/',
    children: [
      { label: 'Sydney', href: '/au/sydney/' },
      { label: 'Melbourne', href: '/au/melbourne/' },
      { label: 'Brisbane & Gold Coast', href: '/au/brisbane/' },
      { label: 'Adelaide', href: '/au/adelaide/' },
      { label: 'Perth', href: '/au/perth/' },
    ],
  },
  {
    label: 'UK',
    href: '/uk/',
    children: [
      { label: 'London', href: '/uk/london/' },
      { label: 'Manchester', href: '/uk/manchester/' },
      { label: 'Birmingham', href: '/uk/birmingham/' },
      { label: 'Liverpool', href: '/uk/liverpool/' },
      { label: 'Leeds', href: '/uk/leeds/' },
      { label: 'Newcastle', href: '/uk/newcastle/' },
      { label: 'Sheffield', href: '/uk/sheffield/' },
      { label: 'Southampton', href: '/uk/southampton/' },
      { label: 'Portsmouth', href: '/uk/portsmouth/' },
    ],
  },
  { label: 'Scotland', children: [{ label: 'Glasgow', href: '/scotland/glasgow/' }] },
  { label: 'Ireland', children: [{ label: 'Dublin', href: '/ireland/dublin/' }] },
  {
    label: 'USA',
    href: '/usa/',
    children: [
      { label: 'Houston', href: '/usa/houston/' },
      { label: 'New York', href: '/usa/new-york/' },
      { label: 'Los Angeles', href: '/usa/los-angeles/' },
      { label: 'Chicago', href: '/usa/chicago/' },
      { label: 'Dallas', href: '/usa/dallas/' },
      { label: 'Philadelphia', href: '/usa/philadelphia/' },
      { label: 'Washington', href: '/usa/washington/' },
      { label: 'Phoenix', href: '/usa/phoenix/' },
      { label: 'Atlanta', href: '/usa/atlanta/' },
      { label: 'Miami', href: '/usa/miami/' },
    ],
  },
  {
    label: 'Canada',
    children: [
      { label: 'Montreal', href: '/canada/montreal/' },
      { label: 'Toronto', href: '/canada/toronto/' },
      { label: 'Vancouver', href: '/canada/vancouver/' },
    ],
  },
  {
    label: 'Asia',
    children: [
      { label: 'Dubai', href: '/asia/dubai/' },
      { label: 'Singapore', href: '/asia/singapore/' },
    ],
  },
  { label: 'Türkiye', children: [{ label: 'Istanbul', href: '/turkiye/istanbul/' }] },
  { label: 'Europe', href: '/europe/' },
];

/** The slide-out "More" panel. */
export const moreNav: NavItem[] = [
  {
    label: 'Resource Centre',
    href: '/resource-centre/',
    children: [
      { label: 'For Aesthetic Clinics', href: '/resource-centre-for-aesthetic-clinics/' },
      { label: 'For Hair Transplant Clinics', href: '/resource-centre-for-hair-transplant-clinics/' },
      { label: 'For Medical & Healthcare Clinics', href: '/resource-centre-for-other-medical-clinics/' },
      { label: 'For Ophthalmology Clinics', href: '/resource-centre-for-ophthalmology-clinics/' },
      { label: 'For Orthopedic Clinics', href: '/resource-centre-for-orthopedic-clinics/' },
      { label: 'For Vein Clinics', href: '/resource-centre-for-vein-clinics/' },
      { label: 'Quiz: How Good Is Your Website?', href: '/quiz-how-good-is-your-website/' },
    ],
  },
  { label: 'Ebooks', href: '/resources/' },
  { label: 'Webinars', href: '/webinars/' },
  {
    label: 'Free Training Events',
    href: '/free-trainings/',
    children: [
      { label: 'For Aesthetic Clinics', href: '/free-trainings/#tab-aesthetic' },
      { label: 'For Hair Transplant Clinics', href: '/free-trainings/#tab-hair-transplant' },
      { label: 'For Vein Clinics', href: '/free-trainings/#tab-vein' },
      { label: 'For Orthopedic Clinics', href: '/free-trainings/#tab-orthopedic' },
      { label: 'For Ophthalmology Clinics', href: '/free-trainings/#tab-ophthalmology' },
      { label: 'For Other Types of Clinics', href: '/free-trainings/#tab-other' },
    ],
  },
  {
    label: 'Events',
    href: '/events/',
    children: [
      { label: 'FUE Europe Conference 2026', href: '/fue-europe-conference/' },
      { label: 'ISHRS Conference 2026', href: '/ishrs-conference/' },
      { label: 'ISAPS Conference 2026', href: '/isaps-conference/' },
      { label: 'ESCRS Congress 2026', href: '/escrs-conference/' },
      { label: 'Event Gallery', href: '/event-gallery/' },
    ],
  },
  { label: 'FAQs', href: '/faqs/' },
  { label: 'Locations', children: locations },
  { label: 'Strategic Partners', href: '/strategic-partners/' },
  { label: 'Client Feedback', href: '/client-feedback/' },
  { label: 'Leave a Review', href: '/leave-review/' },
  { label: 'Careers', href: '/careers/' },
];

export const secondaryNav: Link[] = [
  { label: 'Online Payment Portal', href: '/payment/' },
  { label: 'Terms of Use', href: '/terms-of-use/' },
  { label: 'Privacy', href: '/privacy-information/' },
];

/** On mobile the "More" panel shows everything. */
export const mobileNav: NavItem[] = [{ label: 'Home', href: '/' }, ...mainNav, ...moreNav];

/* ------------------------------------------------------------------ */
/* Footer                                                              */
/* ------------------------------------------------------------------ */
export const social: SocialLink[] = [
  { network: 'facebook', href: 'https://www.facebook.com/OnlineMarketingForDoctors/' },
  { network: 'linkedin', href: 'https://www.linkedin.com/company/online-marketing-for-doctors' },
  { network: 'youtube', href: 'https://www.youtube.com/channel/UC0Rj-0q7AlvBtXO29bSI3Qg' },
  { network: 'instagram', href: 'https://www.instagram.com/onlinemarketingfordoctors/' },
  { network: 'tiktok', href: 'https://www.tiktok.com/@omd.tv' },
  { network: 'x', href: 'https://twitter.com/OMDGlobal' },
];

const email = 'contactus@onlinemarketingfordoctors.com';

export const offices: Office[] = [
  {
    name: 'Sydney Office',
    city: 'Sydney',
    addressLines: ['B407/440 Harris Street', 'Ultimo, NSW, 2007'],
    phones: [{ label: '+61 2 9191 7388', href: 'tel:+61291917388' }],
    email,
  },
  {
    name: 'Melbourne Office',
    city: 'Melbourne',
    addressLines: ['Unit 309/7 Claremont St', 'South Yarra VIC 3141'],
    phones: [{ label: '+61 3 9008 6996', href: 'tel:+61390086996' }],
    email,
  },
  {
    name: 'London Office',
    city: 'London',
    addressLines: ['19 Portland Pl', 'London W1B 1PX, UK'],
    phones: [
      { label: '+44 20 4572 2823', href: 'tel:+442045722823' },
      { label: '+44 7466 374523', href: 'tel:+447466374523', note: '(Mobile & WhatsApp)' },
    ],
    email,
  },
  {
    name: 'Gold Coast Office',
    city: 'Gold Coast',
    addressLines: ['Suite 12603/36 Old Burleigh Rd', 'Surfers Paradise QLD 4217, Australia'],
    phones: [{ label: '+61 3 9008 6996', href: 'tel:+61390086996' }],
    email,
  },
  {
    name: 'Miami',
    city: 'Miami',
    addressLines: ['2121 Biscayne Blvd', 'Miami, FL 33137, USA'],
    phones: [],
    email,
  },
];

export const footer = {
  about:
    'Online Marketing For Doctors is a full-service digital marketing agency focused exclusively on connecting patients around the world with the best medical and healthcare providers in their fields. We help medical practices to grow their practices faster & easier through a proven 7-step marketing framework, giving you an expert patient generation team for less than the cost of an entry-level marketing employee.',
  /** Two columns of locations, as on the live site. */
  locationColumns: [
    ['Australia', 'Europe', 'UK', 'Scotland', 'Ireland'].map((n) => locations.find((l) => l.label === n)!),
    locations.filter((l) => ['USA', 'Canada', 'Asia', 'Türkiye'].includes(l.label)),
  ],
  services: services
    .filter((s) => s.label !== 'Patient Generation Blueprint')
    .map(({ label, href }) => ({ label, href: href! })),
  practicesTitle: 'Marketing For Specific Practices',
  practices: whoWeHelp.map(({ label, href }) => ({
    label: label === 'Vein Clinics' ? 'Vein Surgeons' : label,
    href: href!,
  })),
  googlePartner: {
    href: 'https://www.google.com/partners/agency?id=8337632512',
    badge: 'https://www.gstatic.com/partners/badge/images/2022/PartnerBadgeClickable.svg',
  },
  copyright: `© 2011-${new Date().getFullYear()} OMD International Pty Ltd | ABN: 73 702 423 167 | ACN: 702 423 167 | All Rights Reserved`,
  legal: [
    { label: 'Sitemap', href: '/sitemap/' },
    { label: 'Privacy Policy', href: '/privacy-policy/' },
    { label: 'Disclaimer', href: '/disclaimer/' },
  ] satisfies Link[],
};

/** JSON-LD LocalBusiness entries carried over from the live site. */
export const localBusinessSchema = [
  {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'Online Marketing for Doctors',
    url: site.url,
    telephone: '02 9191 7388',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '444 Harris street',
      addressLocality: 'Ultimo',
      addressRegion: 'NSW',
      postalCode: '2007',
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'Online Marketing for Doctors Melbourne',
    url: site.url,
    telephone: '+61 3 9008 6996',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '58/24-38 Little Bourke Street',
      addressLocality: 'Melbourne',
      addressRegion: 'VIC',
      postalCode: '3000',
    },
  },
];
