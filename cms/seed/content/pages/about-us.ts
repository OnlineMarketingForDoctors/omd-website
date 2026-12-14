import { html, img } from '../../types';
import { teamSection } from './meet-our-team';

const P = 'pages/about-us';
const logos = [
  ['01-daily-mail-uk-logo.png', 'Daily Mail UK'],
  ['02-forbes-logo-2.png', 'Forbes'],
  ['03-entrepreneur-logo.png', 'Entrepreneur'],
  ['04-mashable-logo.png', 'Mashable'],
  ['05-business-insider-logo-2.png', 'Business Insider'],
  ['06-smart-company-logo-1.png', 'SmartCompany'],
  ['07-marketing-mag-logo.png', 'Marketing Mag'],
  ['08-content-marketing-virtual-summit-logo.png', 'Content Marketing Virtual Summit'],
  ['09-london-insider-logo.png', 'London Insider'],
  ['10-thrive-global-logo.png', 'Thrive Global'],
  ['11-new-york-weekly.png', 'New York Weekly'],
  ['12-herald-sun.png', 'Herald Sun'],
  ['13-sales-tech-series-logo.png', 'SalesTech Series'],
  ['14-ceo-weekly-logo.png', 'CEO Weekly'],
  ['15-globe-mail-canada-logo.png', 'The Globe and Mail'],
  ['16-technology-org-logo.webp', 'Technology.org'],
  ['17-big-news-network-logo.png', 'Big News Network'],
  ['18-msn-logo-1.png', 'MSN'],
  ['19-yahoo-finance-logo.png', 'Yahoo! Finance'],
  ['20-usa-today-logo.png', 'USA Today'],
  ['21-sem-logo.png', 'Search Engine Magazine'],
].map(([f, alt]) => img(`press-about/${f}`, `${alt} logo`));

export const aboutUs = {
  _id: 'page-about-us',
  title: 'About Us',
  slug: 'about-us',
  headerTheme: 'light',
  seo: {
    title: 'About our Digital Marketing Agency for Healthcare Practices',
    description:
      "Scale Your Practice Fast. We're the leading digital marketing agency, helping medical clinics grow and scale with proven strategies. Click to learn more.",
  },
  banner: {
    image: img(`${P}/banner.jpg`, 'Huyen Truong speaking at a medical conference'),
    heading: 'Global Medical Marketing Agency\nConnecting **Leading Clinics** With\nLocal Patients Worldwide',
    badge: img(`${P}/google-reviews-badge.png`, 'Google reviews 5.0 rating'),
    contentTop: 65,
  },
  sections: [
    { _type: 'featuredInSection' },
    {
      _type: 'introStatsSection',
      image: img(`${P}/global-reach.jpg`, 'Global Reach, Local Expertise, Proven Results'),
      heading: 'Global Reach. Local Expertise. Proven Results',
      body: html(
        '<p>Are you looking for a trusted medical marketing agency with global experience and local insight to take your clinic to the next level of patient growth?</p><p>Look no further.</p><p>Online Marketing for Doctors (OMD) is a global medical marketing agency, we help medical practices to grow their clinics faster &amp; easier through a proven marketing framework, <strong>giving you an expert lead generation team for less than the cost of an entry-level employee.</strong></p><p>Founded in 2011, Online Marketing For Doctors began with a simple mission: to connect patients with the best medical and healthcare providers in their fields.</p><p>Today, we proudly partner with clinics across Australia, the UK, the US, Canada, South America, Europe, and Asia – helping them grow, scale, and thrive.</p>',
      ),
      stats: [
        { icon: img(`${P}/stat-since-2011.svg`), value: 'Since 2011', label: 'Established' },
        { icon: img(`${P}/stat-5-continents.svg`), value: '5+', label: 'Continents' },
        { icon: img(`${P}/stat-100s-clinics-served.svg`), value: '100s', label: 'Clinics Served' },
        { icon: img(`${P}/stat-3x-avg--roi.svg`), value: '3x+', label: 'Avg. ROI' },
      ],
    },
    {
      _type: 'logosStorySection',
      tone: 'grey',
      background: img('backgrounds/white-brush-bg.png'),
      heading: 'How We Started',
      body: html(
        '<p><strong>Online Marketing For Doctors (OMD)</strong> was founded in 2011 by <strong>Huyen Truong</strong>. What began as a small digital marketing service in Australia and New Zealand has grown into a <strong>global medical marketing agency</strong>, proudly serving healthcare professionals across <strong>five continents</strong> – from Australia to North and South America, Europe, and Asia.</p>',
      ),
      logos,
      logosHref: '/media-coverage/',
      image: img(`${P}/how-we-started.jpg`, 'Huyen Truong at the Royal College of Surgeons of England in London'),
      caption: 'Huyen Truong at the Royal College of Surgeons of England in London, UK',
      closing: html(
        '<p>From Sydney to London, Bangkok to Buenos Aires, we bridge the gap between medical expertise and patient trust. Through SEO, digital advertising, and AI-powered content, we help healthcare providers strengthen their reputation and attract more of the right patients.</p>',
      ),
    },
    {
      _type: 'alternatingRowsSection',
      tone: 'light',
      variant: 'plain',
      arrow: true,
      background: img('backgrounds/green-brush-bg.png'),
      heading: 'The Moment It All Began',
      rows: [
        {
          image: img(`${P}/moment-arrival.webp`, 'Huyen Truong arriving in Australia with two suitcases'),
          caption:
            'When Huyen first arrived in Australia, she had just two suitcases, shared an old house with eight students and one bathroom, and carried a $100,000 student debt — but a big dream.',
          body: html(
            '<p>“I still remember my second day in Sydney as a young student from Vietnam. I had nothing – just a big dream and a scholarship at the University of Technology Sydney.</p><p>During my welcome session, my student advisor asked, <em>‘What do you want to do after graduation?’</em></p><p>Without hesitation, I told her, <em>‘I want to build a leading medical marketing agency.’</em></p><p>She looked surprised – after all, I was just a first-year student – and asked, <em>‘Why medical marketing?’</em></p>',
          ),
        },
        {
          image: img(`${P}/warren-buffett.jpg`, 'Huyen Truong with Warren Buffett'),
          caption: 'During her studies in marketing and business consulting in the United States, Huyen Truong met renowned investor Warren Buffett.',
          body: html(
            '<p>I explained that I had family members who were talented doctors and surgeons, deeply dedicated to their craft, yet they struggled to reach patients because they didn’t know how to market themselves. Meanwhile, less experienced competitors who promoted themselves well were thriving. I wanted to <strong>bridge that gap</strong> – to help connect patients with the best medical professionals, not just the best marketers.”</p><p>Her response was simple: ‘That’s an ambitious dream. How can I help?’ I smiled and said, ‘Could you connect me with the university alumni network? And show me how to access the job board so I can find my first digital marketing internship?’</p><p>And that’s where the journey truly began.</p>',
          ),
        },
      ],
      moreLabel: 'Read More',
      moreHeading: 'The First $100 Project',
      more: html(
        '<p>“My first job was a $100 gig to research, audit, and write an SEO development plan for a job that I found through UTS university’s job board. I spent countless nights reading every SEO book I could find on Amazon – back then, there weren’t many – and delivered a detailed 10-page report (there was no ChatGPT back then 😊 )</p><p>My first client was impressed. She asked me to manage her Facebook Ads next. Then came internships, referrals, and real projects.</p><p>Soon, I landed my first official internship in social media, website management, and SEO – for a UTS alumnus. They became my very first long-term client… and they’re still with OMD today.” – Huyen said.</p><h3>From One Dream to a Global Team</h3><p>From that first $100 project, <strong>Online Marketing For Doctors</strong> grew steadily into a trusted partner for medical and healthcare professionals worldwide. What started as one student’s dream to help doctors reach more patients is now a full-scale medical marketing agency helping hundreds of clinics grow with ethical, data-driven, and patient-focused strategies.</p><p><a href="/about-huyen-truong/"><strong>Read more about Huyen’s journey →</strong></a></p>',
      ),
    },
    {
      _type: 'alternatingRowsSection',
      tone: 'grey',
      variant: 'numbered',
      arrow: true,
      background: img('backgrounds/reasons-bg.png'),
      heading: 'Why Medical & Healthcare Clinics Choose OMD',
      intro: html(
        '<p>OMD provides you with a complete solution – from positioning your clinic as a desirable choice for your ideal patients, to attracting the right audience and converting them into bookings.</p><p>People and processes are the two key factors behind every successful business and campaign – and over more than a decade, we’ve refined both through continuous innovation and hands-on experience building patient generation systems for clinics around the world.</p><p>Below are the <strong>three key reasons clinics across 5 continents choose OMD:</strong></p>',
      ),
      rows: [
        {
          image: img(`${P}/video-1.jpg`, '5X ROI in 12 months – British Face Clinic success story'),
          youtubeId: '7NFv-GgRxJI',
          heading: 'We Offer You a Proven Process & High ROI Formula',
          body: html(
            '<p><strong>We don’t take shortcuts</strong> when it comes to building a reliable and predictable patient generation framework for clinics designed to give clinics clarity, control, and measurable growth.</p><p>Over the years, we have refined our process through running hundreds of medical marketing campaigns and developed a <strong>proven formula</strong> for delivering <strong>consistent, high-return outcomes</strong> for our clients.</p><p>We have delivered consistent and long-lasting results for a large number of medical and health care specialists since 2011. <strong>Our ROI is at least 3-fold and we have evidence to prove that.</strong> Your investment will pay for itself multiple times.</p>',
          ),
        },
        {
          image: img(`${P}/video-2.jpg`, '730% more patients in 8 months – Delta Clinics success story'),
          youtubeId: 'AXRws_IDB1g',
          heading: 'We Give You A-list Team Members',
          body: html(
            '<p>Every great campaign starts with a great team.</p><p>At OMD, our team members are carefully selected to join our clients’ campaigns. Each new member goes through a <strong>rigorous five-step recruitment process</strong> with thorough background checks to ensure they are not only technically skilled but also a strong cultural fit.</p><p>We only hire <strong>A-players</strong> – professionals who are driven, detail-oriented, and genuinely care about helping our clients succeed.</p><p><strong>The OMD team trains weekly</strong> across all areas of digital marketing to continuously refine their expertise and stay ahead of industry trends. Our team is made up of hardworking, driven individuals with good hearts who genuinely care about our clients’ success. <strong>They treat every client’s campaign as if it were their own business</strong> – a mentality we carry across all projects, regardless of your clinic’s size or budget.</p>',
          ),
        },
        {
          image: img(`${P}/video-3.jpg`, '24/7 OMD AI agent to handle new patient enquiries'),
          youtubeId: 'z3t3KZG7c_I',
          heading: 'We Make You More Innovative',
          body: html(
            '<p>OMD is proud to be one of the <strong>world’s first medical marketing agencies</strong> to develop <strong>AI solutions specifically for medical clinics</strong>.</p><p>With <strong>OMD AI</strong>, you gain access to a <a href="/ai-assistant-for-medical-clinics/">24/7 AI patient coordinator</a> that can receive enquiries, answer questions, follow up automatically, and convert leads into bookings – saving clinics thousands of dollars per month in payroll costs while significantly boosting new patient bookings.</p><p>We constantly look for smarter, more efficient ways to help clinics grow –<strong> so you’re not just keeping up with the future of marketing, you’re leading it.</strong></p>',
          ),
        },
      ],
    },
    { _type: 'foundersSection' },
    {
      _type: 'missionVisionSection',
      cards: [
        {
          title: 'OMD Mission',
          body: 'To connect millions of patients with the best medical and healthcare clinics around the world – helping people access quality care while empowering clinics to grow ethically and sustainably.',
          image: img(`${P}/mission.webp`, 'OMD Mission'),
        },
        {
          title: 'OMD Vision',
          body: 'To become the world’s leading patient generation partner for medical and healthcare clinics.',
          image: img(`${P}/vision.webp`, 'OMD Vision'),
        },
      ],
    },
    {
      _type: 'alternatingRowsSection',
      tone: 'light',
      variant: 'card',
      arrow: false,
      background: img('backgrounds/difference-bg.png'),
      heading: 'The OMD Difference',
      rows: [
        {
          image: img(`${P}/difference-1.jpg`, 'Online Marketing For Doctors team in London'),
          heading: 'Built on Great People. Measured by Results.',
          body: html(
            '<p>At OMD, every team member has been carefully selected to play a vital role in our clients’ campaigns. Each <strong>new hire goes through a rigorous five-step recruitment process</strong>, including thorough background checks, to ensure cultural alignment and to confirm that they are true “A-players” in their field.</p><p>Our people are not only recruited to a high standard – they are continuously trained and tested on a weekly basis across all areas of digital marketing. This ensures their skills remain sharp, their expertise grows steadily, and they stay ahead of industry changes.</p><p>What <strong>sets us apart is our culture</strong>. Our team is <strong>hardworking, driven, and genuinely cares about our clients’ success</strong>. We treat every client campaign as if it were our own business. That mindset is carried across all accounts, regardless of clinic size or marketing budget.</p>',
          ),
        },
        {
          image: img(`${P}/difference-2.jpg`, 'The OMD team celebrating together'),
          heading: 'A Culture Built Around Excellence',
          body: html(
            '<p>We believe in sourcing the best talent with integrity, without being constrained by geography. <strong>Great people aren’t limited to postcodes, and neither are we.</strong> Wherever they are in the world, if they demonstrate drive, dedication to continuous improvement, and genuine care for our clients’ businesses, they have the opportunity to join our A-list team.</p><p>In an industry often challenged by high staff turnover, OMD stands out. We have retained our people far longer than the industry standard – <strong>with many of our team members staying for over five years, and some since the agency’s very beginning more than a decade ago.</strong></p><p>We’re also proud to be the first medical marketing agency globally to introduce a four-day working week, recognising and rewarding the productivity and commitment of our team.</p><p>One thing is certain: you’ll enjoy working with us.</p>',
          ),
        },
      ],
    },
    { _type: 'clientsSaySection', heading: 'What Clients Say About OMD' },
    { ...teamSection, heading: 'Our Stars', tone: 'grey', background: img('backgrounds/white-brush-bg.png') },
    {
      _type: 'ctaSection',
      heading: 'Ready to Grow Your Clinic?',
      body: 'Join hundreds of medical practices worldwide who have transformed their patient acquisition with OMD’s proven strategies.',
      buttons: [
        { _type: 'link', label: 'Book your free strategy call', href: '/discovery-call-booking/' },
        { _type: 'link', label: 'View the Success Case Studies', href: '/case-studies/' },
      ],
      note: 'No obligation. Discover how we can help your clinic reach more patients.',
    },
  ],
};
