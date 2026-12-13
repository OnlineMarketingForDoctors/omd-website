/**
 * Homepage content.
 *
 * Every section is a typed object. In the Sanity phase this file is replaced
 * by a GROQ query against the `homePage` document; component props stay the same.
 */
import type { ImageMetadata } from 'astro';
import type { FaqItem, Img, Link, RichText, SeoMeta, YouTubeVideo } from '@/lib/types';
import { ghlForms } from './site';

// Images ----------------------------------------------------------------------
import heroPoster from '@/assets/images/home/hero-video-poster.webp';
import googleRating from '@/assets/images/home/google-rating.png';
import brushTick from '@/assets/images/icons/brush-tick.png';
import story1 from '@/assets/images/home/story-1.jpg';
import story2 from '@/assets/images/home/story-2.png';
import story3 from '@/assets/images/home/story-3.jpg';
import story4 from '@/assets/images/home/story-4.jpg';
import pathHire from '@/assets/images/home/path-hire-us.png';
import pathDiy from '@/assets/images/home/path-diy.jpg';
import faqImage from '@/assets/images/home/faq.png';
import resWebinar from '@/assets/images/home/resource-webinar.png';
import resSales from '@/assets/images/home/resource-sales-guide.png';
import resTv from '@/assets/images/home/resource-omd-tv.png';
import founders from '@/assets/images/home/founders.jpg';
import sigHuyen from '@/assets/images/home/signature-huyen.png';
import sigSteven from '@/assets/images/home/signature-steven.png';
import podcastImg from '@/assets/images/home/podcast.png';
import teamImg from '@/assets/images/home/team.jpg';
import soldBook from '@/assets/images/home/sold-before-they-sit-down.png';
import ig1 from '@/assets/images/instagram/DgwyLE9Clrf.webp';
import ig2 from '@/assets/images/instagram/DguRHfsCaaE.webp';
import ig3 from '@/assets/images/instagram/DgrgDfUC00K.webp';
import ig4 from '@/assets/images/instagram/DgpBJQVDUKq.webp';

import testimonialBg from '@/assets/images/backgrounds/testimonial-bg.jpg';
import generateBg from '@/assets/images/backgrounds/generate-bg.jpg';
import aboutBg from '@/assets/images/backgrounds/about-bg.jpg';
import podcastBg from '@/assets/images/backgrounds/podcast-bg.jpg';
import startsBg from '@/assets/images/backgrounds/starts-with-you-bg.jpg';

// Press & client logos are loaded by folder so adding a logo = dropping a file.
const pressFiles = import.meta.glob<{ default: ImageMetadata }>('/src/assets/images/press/*', { eager: true });
const clientFiles = import.meta.glob<{ default: ImageMetadata }>('/src/assets/images/clients/*', { eager: true });

const byName = (files: Record<string, { default: ImageMetadata }>, order: string[], labels: Record<string, string>): Img[] =>
  order.map((name) => {
    const key = Object.keys(files).find((k) => k.split('/').pop()!.replace(/\.[^.]+$/, '') === name);
    if (!key) throw new Error(`Logo not found: ${name}`);
    return { src: files[key].default, alt: labels[name] ?? name };
  });

const DISCOVERY_CALL = '/discovery-call-booking/';

// -----------------------------------------------------------------------------

export const seo: SeoMeta = {
  title: 'Medical Marketing Agency | Online Marketing for Doctors & Healthcare',
  description:
    "Let's fill your waiting room. Grow your practice, boost revenue with our proven medical marketing strategies for doctors and healthcare practices. Call now.",
  ogImage: '/og/home.jpg',
};

export const hero = {
  heading: {
    before: 'Looking for a Medical Marketing Agency That',
    highlight: 'Delivers Sustainable, Tracked Patient Growth',
    after: 'for Your Clinic?',
  },
  body: '<p>We help clinics attract and convert more qualified patients through a proven, data-driven marketing system – with clear tracking from enquiry to booked procedures, so you can see what is driving real growth.</p><p><strong>Find out if our system is the right fit for your clinic.</strong></p>' as RichText,
  primaryCta: { label: 'Book a strategy Call', href: DISCOVERY_CALL } as Link,
  secondaryCta: { label: 'Learn More', href: '#more' } as Link,
  video: { src: '/videos/baaps-2026.mp4', poster: { src: heroPoster, alt: 'BAAPS video' } as Img },
  rating: { image: { src: googleRating, alt: 'Google Rating 5.0 – See all our reviews' } as Img, href: '/testimonials/' },
};

export const featuredIn = {
  heading: 'As Featured In',
  href: '/media-coverage/',
  logos: byName(
    pressFiles,
    ['london-insider', 'daily-mail-uk', 'forbes', 'entrepreneur', 'herald-sun', 'business-insider', 'globe-mail-canada', 'smart-company', 'msn', 'marketing-mag', 'spe', 'thrive-global', 'psp', 'new-york-weekly', 'ceo-weekly', 'mashable'],
    {
      'london-insider': 'London Insider',
      'daily-mail-uk': 'Daily Mail UK',
      forbes: 'Forbes',
      entrepreneur: 'Entrepreneur',
      'herald-sun': 'Herald Sun',
      'business-insider': 'Business Insider',
      'globe-mail-canada': 'The Globe and Mail',
      'smart-company': 'SmartCompany',
      msn: 'MSN',
      'marketing-mag': 'Marketing Mag',
      spe: 'SPE',
      'thrive-global': 'Thrive Global',
      psp: 'PSP',
      'new-york-weekly': 'New York Weekly',
      'ceo-weekly': 'CEO Weekly',
      mashable: 'Mashable',
    },
  ),
};

export const intro = {
  heading: 'Your Premier Global Medical Marketing Agency with Local Expertise',
  subheading: 'Turn Visibility Into Booked Patients - At Scale',
  icon: { src: brushTick, alt: '' } as Img,
  points: [
    'Attract high-value patients from Google, Social and AI platforms',
    'High-credibility, conversion driven websites that inspire trust',
    '24/7 AI and human follow-up for every enquiry',
    'Delivering a minimum 3X return — every $1 invested, $3+ back',
  ],
  clientLogos: byName(
    clientFiles,
    ['harley-street-eye-centre', 'mans-matters', 'british-face-clinic', 'cambridge-clear-beauty', 'victoria-house-clinic', 'ullas-facial-plastic-surgery', 'bb-clinic-uk', 'hr-plastic-surgery', 'symmetry-clinic', 'delta-clinics', 'paul-wilson', 'manaf-khatib', 'uk-hand-wrist-surgery', 'fortes-clinic', 'head2neck', 'the-vision-surgeon', 'ukaaps-capsco', 'save-minds', 'mindful-space-ireland', 'tajmeel-clinic'],
    {
      'harley-street-eye-centre': 'The Harley Street Eye Centre',
      'mans-matters': "Man's Matters",
      'british-face-clinic': 'British Face Clinic',
      'cambridge-clear-beauty': 'Cambridge Clear Beauty',
      'victoria-house-clinic': 'Victoria House Clinic',
      'ullas-facial-plastic-surgery': 'Ullas Facial Plastic Surgery',
      'bb-clinic-uk': 'BB Clinic UK',
      'hr-plastic-surgery': 'HR Plastic Surgery',
      'symmetry-clinic': 'Symmetry Clinic',
      'delta-clinics': 'Delta Clinics',
      'paul-wilson': 'Paul Wilson Aesthetics',
      'manaf-khatib': 'Manaf Khatib',
      'uk-hand-wrist-surgery': 'UK Hand & Wrist Surgery',
      'fortes-clinic': 'Fortes Clinic',
      head2neck: 'Head2Neck',
      'the-vision-surgeon': 'The Vision Surgeon',
      'ukaaps-capsco': 'UKAAPS CAPSCO',
      'save-minds': 'Save Minds',
      'mindful-space-ireland': 'Mindful Space Ireland',
      'tajmeel-clinic': 'Tajmeel Clinic',
    },
  ),
};

const storyAlt = 'Growing a clinic shouldn’t feel this hard';
export const story = {
  id: 'more',
  heading: 'Growing a clinic shouldn’t feel this hard',
  blocks: [
    {
      image: { src: story1, alt: storyAlt },
      body: '<p><strong>Dear Clinic Builder,</strong></p><p>We get it.</p><p>Growing a clinic is hard – really hard.<br>You weren’t taught how to run a business in medical school.</p><p>It takes more than clinical skill to build a thriving practice.</p><p>You’re probably wondering where your next patient will come from. Stressed, restless, and losing sleep like a teething two-year-old. Watching your hair turn fifty shades of grey from all the uncertainty.</p><p>And to top it all off… You’re being pulled in a thousand different directions.</p><p>Ohmygawd!<br>Should I blog? Be on TikTok?<br>Build a personal brand? Document my entire life on Instagram?</p>',
    },
    {
      image: { src: story2, alt: storyAlt },
      body: '<p>Somehow, you’re expected to be both a clinician and a marketer.</p><p>The reality is that most clinic owners are overwhelmed by choice.</p><p>Then you look around at other clinics. – their busy schedules, packed operating lists, and polished social media profiles – and wonder, <em>why them?</em></p><p>We call this the fog of uncertainty.</p><p>It’s exhausting. It’s distracting. And it makes it incredibly difficult to know where to focus your time, energy, and budget.</p>',
    },
    {
      image: { src: story3, alt: storyAlt },
      body: '<p>But this isn’t about us… It’s about you.</p><p>You’re reading this right now because, in some way shape or form, your clinic isn’t where you want it to be.</p><p>Or maybe you’re flying… and you simply want more.</p><p>More security.<br>More money.<br>More respect from your colleagues.<br><strong>More freedom.</strong><br>More memories.<br><strong>More time with your family.</strong><br>More business-class flights with your spouse to places that result in more sand between your toes.</p><p>Whatever success looks like to you, it starts with having a clear strategy and a plan to get there.</p><p>Choose your path below and let’s explore what’s possible.</p>',
    },
    {
      image: { src: story4, alt: storyAlt },
      heading: 'So... what happens next?',
      body: '<p>At this point, you have a choice.</p><p>You can continue trying to piece everything together yourself, testing different strategies, platforms and ideas in the hope that something sticks.</p><p>Or…<br>You can shortcut years of trial and error and tap into what already works for other similar clinics.</p><p>That’s exactly why we’ve created the resources below.</p><p>Choose the option that best reflects where your clinic is today, and we’ll point you in the right direction.</p>',
    },
  ] as { image: Img; heading?: string; body: RichText }[],
};

export const paths = {
  heading: 'How Would You Like To Grow Your Clinic?',
  body: '<p>Whether you’d prefer a team to do the heavy lifting for you or you’d rather learn the strategies yourself, we’ve created two paths to help you move forward.</p><p>Choose the option that best suits your goals, resources, and stage of growth.</p>' as RichText,
  cards: [
    {
      image: { src: pathHire, alt: 'Hire Us To Do it for you' } as Img,
      title: 'Hire Us',
      highlight: 'To Do it for you',
      body: 'Let our team handle everything — from patient lead generation to conversion — so your clinic can focus on what matters most: delivering exceptional care.',
      cta: { label: 'Book a Discovery Call', href: DISCOVERY_CALL } as Link,
    },
    {
      image: { src: pathDiy, alt: 'Learn How To Do it Yourself' } as Img,
      title: 'Learn How',
      highlight: 'To Do it Yourself',
      body: 'Prefer to take the reins? Access our free books and webinar training to learn the proven systems behind consistent patient growth and streamlined clinic operations.',
      cta: { label: 'Access Free Resources', href: '/resource-centre/' } as Link,
    },
  ],
};

export const generate = {
  background: { src: generateBg, alt: '' } as Img,
  heading: 'Do You Want To Generate More Patients & Have a Consistent Flow of New Patient Bookings?',
  body: 'What is the easiest way for your medical clinic to generate more patients? Follow our proven 7 step marketing framework. This simple and cost-effective method has helped many clinics; learn how it can help yours!',
  subheading: 'Want to know how we do it?',
  cta: { label: 'yes, i’d like to see how', href: DISCOVERY_CALL } as Link,
};

export const testimonial = {
  background: { src: testimonialBg, alt: '' } as Img,
  heading: 'Why Online Marketing For Doctors?',
  quote:
    '“They have methodically transformed my digital presence and <strong>my sales have gone through the roof</strong>. I have not been disappointed and to be honest, they have exceeded my expectations. I look forward to a long relationship with OMD.”',
  author: 'Dr Geoff Cashion',
  role: 'Owner – Vasectomy Australia',
  website: { label: 'www.vasectomyaustralia.com.au', href: 'https://vasectomyaustralia.com.au', newTab: true } as Link,
  video: { id: 'pupwzfL8XJM', title: 'Dr Geoff Cashion – Vasectomy Australia' } as YouTubeVideo,
  /** Client video testimonials playlist (PLbOl9V5ctEqWUVodHN1iq35NYmyrfyY6X). */
  videos: [
    'E8IAp99Rw-0', 'Jgja7iS_t3I', 'qoMFJd-bKR0', '7NFv-GgRxJI', 'AXRws_IDB1g', 't5WOpSmElcQ',
    'pmflMI__EKo', '1nR3a1XMpnw', 'mF-DnPV_Fhc', '5ZCD4tLjrI8', 'pupwzfL8XJM', 'TS8l4JW32dM',
  ].map((id, i) => ({ id, title: `OMD client testimonial ${i + 1}` })) as YouTubeVideo[],
};

export const faq = {
  eyebrow: 'FAQ',
  heading: 'You’ve got questions, We’ve got answers',
  image: { src: faqImage, alt: 'You’ve got questions, We’ve got answers' } as Img,
  items: [
    {
      question: 'When can I expect to see results?',
      answer:
        '<p>It depends on your starting point. If you’ve already done some digital marketing, you’ll likely see faster results. However, if you’re starting from scratch, it may take a little longer as we first need to set up the complete patient generation infrastructure. Once your campaign is fully launched, you’ll typically start seeing tangible results from the <strong>second month onwards.</strong></p>',
    },
    {
      question: 'How do I know the campaign will work and bring the results we’re looking for?',
      answer:
        '<p>From the start, we’ll establish benchmarks based on your current performance and measure progress every month against both these benchmarks and your targeted KPIs.</p><p>You’ll see consistent improvements in your <strong>Google local map rankings</strong>, <strong>Google AI Overviews</strong>, <strong>organic search visibility</strong>, and <strong>other AI search platforms</strong>. These will translate into <strong>more enquiries</strong>, <strong>higher-quality leads</strong>, and <strong>increased bookings</strong> for your main procedures, treatments or products.</p>',
    },
    {
      question: 'What budget do I need to start with?',
      answer:
        '<p>Marketing shouldn’t be seen as a cost — it’s an investment that delivers measurable returns. If the campaign performs well, increasing your budget simply means increasing your profits.</p><p>We’ll measure your <strong>ROI monthly</strong>, giving you full transparency on how well the campaign is performing so you can confidently reinvest, knowing your money is working harder than in any other marketing channel.</p><p>Typically, you should start with a <strong>minimum budget of $AUD 3,000 (approx. £GBP 1,500 / €EUR 1,700 / $USD 2,000)</strong> per digital channel (e.g., SEO, Paid Per Click Ads, or Social Ads). The final budget depends on the <strong>number of procedures/services/treatments</strong> you want to promote and the <strong>number of channels</strong> involved.</p>',
    },
    {
      question: 'How can I make sure the campaign is successful?',
      answer:
        '<p>For your campaigns to be successful, it’s essential to maintain a high conversion rate from enquiry to consultation, and from consultation to procedure booking (ideally at least 50%).</p><p>Here are other key success factors:</p><ul><li>Build a <strong>strong sales process</strong> with a well-trained team dedicated to handling patient enquiries and consultations.</li><li>Showcase <strong>impressive before-and-after results</strong>, <strong>patient case studies</strong>, and <strong>authentic reviews</strong> to boost trust and credibility.</li><li>Keep your online reputation in great shape by checking Reddit and other review sites, and responding thoughtfully to any negative comments.</li><li>Clearly communicate your <strong>unique points of difference</strong> and <strong>value propositions</strong>.</li><li>Offer <strong>accessible payment plan options</strong> for patients who need financial flexibility.</li></ul><p>By combining these internal strengths with our proven marketing systems, your campaign will perform at its highest potential.</p>',
    },
    {
      question: 'How long is the campaign engagement?',
      answer:
        '<p>We recommend a <strong>minimum 12-month commitment</strong> for the first year. This period is crucial for building the marketing infrastructure including website revamp, social media optimisation, conversion rate improvement, and content development (such as patient reviews and case studies).</p><p>Most clients experience <strong>significant, exponential growth from the second year onwards</strong>, once the foundation built in the first year starts compounding results.</p>',
    },
    {
      question: 'What if it doesn’t work out? What happens?',
      answer:
        '<p>Before we launch, we outline clear performance projections and set realistic expectations for your campaign. If you’ve previously run digital marketing campaigns, you’ll likely notice improvements even faster.</p><p>Over the past decade, every client who has followed our recommendations precisely has seen measurable results. However, if you’ve implemented all our strategies exactly as advised and still don’t experience any improvement, you may contact us to review your case and request an early termination of the agreement.</p>',
    },
  ] as FaqItem[],
};

export const resources = {
  eyebrow: 'How',
  heading: 'We Can Help You Grow Your Practice Faster?',
  body: 'Download One of The Most Powerful Guides to Create, Grow and Scale Your Medical Practice',
  items: [
    {
      image: { src: resWebinar, alt: 'Webinar' } as Img,
      highlight: '3 Must Use Strategies',
      title: 'That Will Generate New Patients & Referrals',
      cta: { label: 'Sign Up To Webinar', href: '/sales-funnel-webinar/' } as Link,
    },
    {
      image: { src: resSales, alt: 'Sales Guide' } as Img,
      highlight: '7 Figure',
      title: 'Samurai Sword Sales Guide For Clinics',
      cta: { label: 'Convert more enquiries', href: '/samurai-sales-guide/' } as Link,
    },
    {
      image: { src: resTv, alt: 'OMD TV' } as Img,
      highlight: 'The Number 1',
      title: 'Ability You Need To Grow Your Practice',
      cta: { label: 'Watch Video', href: '/number-1-ability-you-need-to-grow-practice/' } as Link,
    },
  ],
};

export const about = {
  background: { src: aboutBg, alt: 'Huyen Truong and Steven Tait, co-founders of Online Marketing For Doctors' } as Img,
  mobileImage: { src: founders, alt: 'Huyen Truong and Steven Tait, co-founders of Online Marketing For Doctors' } as Img,
  signatures: [
    { src: sigHuyen, alt: 'Huyen Truong' },
    { src: sigSteven, alt: 'Steven Tait' },
  ] as Img[],
  label: 'About',
  greeting: 'Hi',
  names: 'We’re Huyen Truong & Steven Tait',
  role: 'Co-Founders',
  body: 'We are leading a star team of digital marketers helping medical clinics all over the world double their new patient enquiries in less than 6 months.',
  cta: { label: 'Learn More', href: '/about-us/' } as Link,
};

export const podcast = {
  background: { src: podcastBg, alt: '' } as Img,
  eyebrow: 'Podcast',
  heading: 'The Place To Be To Grow & Scale Profitable Practices',
  body: 'The Online Marketing For Doctors podcast show is laser-focused on helping you, the motivated healthcare practitioners, implement clever, effective marketing ideas that you can use to GROW and SCALE your practice into the empire it deserves to be.',
  image: { src: podcastImg, alt: 'Online Marketing For Doctors podcast' } as Img,
  cta: { label: 'Check out the episodes', href: '/podcast/' } as Link,
};

export const startsWithYou = {
  background: { src: startsBg, alt: '' } as Img,
  heading: 'It All Starts With',
  script: 'you',
  subheading: 'Where Do You Want Your Clinic To Be In 12 Months?',
  body: 'Whether you’re looking for more patients, greater financial security, or a clinic that runs without constant firefighting, everything starts with a clear plan.',
  cta: { label: 'book a discovery call', href: DISCOVERY_CALL } as Link,
};

export const contact = {
  id: 'locations',
  image: { src: teamImg, alt: 'Online Marketing For Doctors London UK Ireland Scotland EU Team' } as Img,
  heading: 'Locations & contact us',
  body: 'Our offices are conveniently located across the UK, USA, and Australia — we look forward to hearing from you.',
  form: ghlForms.contactShort,
};

export const instagram = {
  eyebrow: 'Follow Us',
  heading: 'Follow Us On Instagram For Daily Inspiration & Exclusive Updates!',
  cta: { label: 'Follow on Instagram', href: 'https://www.instagram.com/onlinemarketingfordoctors/', newTab: true } as Link,
  /**
   * Latest posts, snapshotted from the live site's Instagram feed (Dec 2026).
   * Static for now; will be refreshed from the Instagram API or managed in Sanity.
   */
  posts: [
    { href: 'https://www.instagram.com/reel/DgwyLE9Clrf/', type: 'video', image: { src: ig1, alt: '“Hair loss is not just an aesthetic problem.” After years of performing hair restoration procedures…' } },
    { href: 'https://www.instagram.com/p/DguRHfsCaaE/', type: 'image', image: { src: ig2, alt: 'Four years together and another Christmas worth celebrating! This December, we had the pleasure of catching up with Belinda from Allmedic…' } },
    { href: 'https://www.instagram.com/reel/DgrgDfUC00K/', type: 'video', image: { src: ig3, alt: 'A fully booked clinic today doesn’t guarantee financial stability tomorrow…' } },
    { href: 'https://www.instagram.com/p/DgpBJQVDUKq/', type: 'carousel', image: { src: ig4, alt: 'If our passports could talk, they would have quite a few stories to tell about 2026!…' } },
  ] as { href: string; type: 'image' | 'video' | 'carousel'; image: Img }[],
};

export const whyChooseUs = {
  eyebrow: 'Why Choose Us',
  heading: 'Why Choose Us As Your <br>Medical Marketing Agency',
  body: '<p>We tackle the problem of doctors not having enough patients, by bringing you effective medical marketing strategies to boost your medical practice.</p><p>As your goto-medical marketing agency, we can help you reach the prospective patients who need you the most. We’re all about real connections, using strategies that actually work, such as <a href="/medical-seo-services/">search engine optimisation (SEO)</a>, <a href="/medical-paid-advertising/">Google ads</a>, <a href="/facebook-instagram-advertising/">social media</a> and <a href="/medical-content-marketing/">content marketing</a> to engage YOUR exact target audience.</p><p>Why pick us? Because we get the medical world, and we’ve proven we can bring more patients through your door. We have a ton of industry experience working with medical specialists across the world. Let’s strengthen your online presence and connect you with those who are searching for your medical services.</p>' as RichText,
  readMoreLabel: 'Read More',
  readMore: '<h3>Achieving Results for Medical Professionals</h3><p>Helping medical professionals succeed is our mission. In today’s fast-moving world, understanding medical marketing is key for your practice to thrive. Without a smart strategy to connect you with the exact people looking for your medical services, your exceptional skills might not lead to success.</p><p>Ever heard of Vincent van Gogh? The famous artist who left a big mark on the art world? Surprisingly, he faced money struggles in his life. He made over 2,100 artworks, like the famous “The Starry Night,” but only sold one piece, “The Red Vineyard,” for just $20 when he was alive.</p><p>His art only became really valuable years after he passed away. This story shows that having talent isn’t enough if no one knows about you – that’s where marketing comes in.</p><p>Working with a medical marketing agency is a game-changer. It’s like having a coach to help you navigate the world of online medical marketing. You’ll save time by not needing to figure it all out on your own. You’ll also save money by avoiding common mistakes.</p><p>Our expertise means you don’t need to start from scratch – we have a proven medical marketing strategy that works every time. While you focus on your practice, we’ll handle spreading the word like pros.</p><p>Our integrated marketing strategy works! Everything is carefully set up to match your needs. Our effective digital marketing services, boost your online presence, increase patient engagement and turn potential clients into appointments.</p><p>So, why not team up with OMD? Together, we can grow your medical practice.</p><p>Want to know more? Book a free discovery call with us today.</p>' as RichText,
  cta: { label: 'Sounds Good, Please Book Me In', href: DISCOVERY_CALL } as Link,
};

/** Lead-magnet popup: shown after 30s to visitors arriving from search or external sites (matches live). */
export const leadPopup = {
  delaySeconds: 30,
  referrerSources: ['search', 'external'] as const,
  image: { src: soldBook, alt: 'Sold Before They Sit Down book' } as Img,
  heading: 'Sold Before They Sit Down',
  subheading: '6 Questions to Ask Before the Consult That Convert 10% More Patients',
  body: 'Instantly increase your surgery conversions with Huyen Truong’s pre-consultation framework to qualify prospects, handle objections upfront, and ensure your patients arrive ready to say yes.',
  form: ghlForms.soldBeforeTheySitDown,
};
