import { img, prose } from '../../types';
import { linkTiles, tile } from './shared';
import { teamDepartments } from './team';

export const teamSection = {
  _type: 'teamSection',
  scriptWord: 'Meet',
  heading: 'Our **Stars**',
  departments: teamDepartments,
};

const P = 'pages/meet-our-team';
export const meetOurTeam = {
  _id: 'page-meet-our-team',
  title: 'Meet Our Team',
  slug: 'meet-our-team',
  headerTheme: 'light',
  seo: {
    title: 'Meet Our Team of Healthcare & Medical Marketing Consultants',
    description:
      'Discover our team of experts at Online Marketing for Doctors. Meet our healthcare marketing consultants dedicated to helping your practice thrive.',
  },
  banner: {
    image: img(`${P}/banner.jpg`, 'Huyen Truong with the Online Marketing For Doctors team at the Sydney office'),
    heading: 'Meet **Our Team**',
  },
  sections: [
    { _type: 'featuredInSection' },
    {
      _type: 'textBlockSection',
      scriptWord: 'The',
      heading: 'OMD **Difference**',
      background: img('backgrounds/grey-splash-bg.png'),
      body: prose(
        '<p>At OMD, every team member has been carefully selected to play a vital role in our clients’ campaigns. Each<strong> new hire goes through a rigorous five-step recruitment process</strong>, including thorough background checks, to ensure cultural alignment and to confirm that they are true “A-players” in their field.</p><p>Our people are not only recruited to a high standard – they are continuously <strong>trained and tested on a weekly basis </strong>across all areas of digital marketing. This ensures their skills remain sharp, their expertise grows steadily, and they stay ahead of industry changes.</p><p>What<strong> sets us apart is our culture</strong>. Our team is <strong>hardworking, driven, and genuinely cares about our clients’ success</strong>. We treat every client campaign as if it were our own business. That mindset is carried across all accounts, regardless of clinic size or marketing budget.</p>',
      ),
      moreLabel: 'Read more',
      more: prose(
        '<p>We believe in sourcing the best talent with integrity, without being constrained by geography. <strong>Great people aren’t limited to postcodes, and neither are we.</strong> Wherever they are in the world, if they demonstrate drive, dedication to continuous improvement, and genuine care for our clients’ businesses, they have the opportunity to join our A-list team.</p><p>In an industry often challenged by high staff turnover, OMD stands out. We have retained our people far longer than the industry standard – <strong>with many of our team members staying for over five years, and some since the agency’s very beginning more than a decade ago.</strong></p><p>We’re also proud to be the first medical marketing agency globally to introduce a four-day working week, recognising and rewarding the productivity and commitment of our team.</p><p>One thing is certain: you’ll enjoy working with us.</p>',
      ),
    },
    {
      _type: 'photoCardSection',
      variant: 'framed',
      image: img('backgrounds/mountain-bg.png', 'A climber looking at a snowy mountain'),
      body: prose(
        '<p><strong>Our Vision</strong></p><p>To be the world’s leading patient-generation partner for medical and healthcare clinics.</p><p><strong>Our Mission</strong></p><p>To connect millions of patients with the best medical and healthcare clinics in their respective fields worldwide.</p><p><strong>Our 5 Core Values:</strong></p><ol><li>Responsive</li><li>Thorough</li><li>Results Driven</li><li>Proactive</li><li>Accountable</li></ol>',
      ),
    },
    { ...teamSection, background: img('backgrounds/green-splash-bg.png') },
    {
      _type: 'textBlockSection',
      variant: 'card',
      scriptWord: 'Ready',
      heading: 'For The Next **Chapter?**',
      background: img('backgrounds/green-splash-bg.png'),
      body: prose(
        '<p>OMD started in an effort to bridge the gap between health professionals and the people who need their help.</p><p>More often than not, health professionals and clinic owners are underprepared for the world of digital marketing. There’s no shame in this – your time and expertise are better spent helping patients.</p><p>But often, health professionals are either missing out on the opportunity of digital marketing or wasting precious time doing it poorly.</p><p>At OMD, <strong>our goal is to provide smart, easy to understand digital marketing</strong> and outstanding communication, so you can spend less time worrying about marketing and more time helping patients who need you.</p><p>We know how hard it can be to hand over the marketing reigns to someone new – but we have a highly experienced team of digital marketing specialists and health professionals who have an in-depth understanding of HIPAA and AHPRA standards and requirements, plus exceptional skills in digital marketing tactics like <a href="/medical-paid-advertising/">Google &amp; Bing Ads</a>, <a href="/medical-seo-services/">SEO</a>, <a href="/medical-web-design/">Web Design</a>, <a href="/medical-sales-funnel/">Sales Funnel</a>, <a href="/facebook-instagram-advertising/">Social Media Advertising</a>, <a href="/ai-marketing/">AI Solutions</a> and more.</p><p>We exist to help you fill your clinic with more of the people who need you most. Whether you’re looking to expand your patient base or re-engage patients who have dropped off in recent months, we can help your clinic become busier than ever.</p><p>Let’s chat about growing your clinic.</p>',
      ),
      button: { _type: 'link', label: 'Book a Free Strategy Session', href: '/discovery-call-booking/' },
    },
    { ...linkTiles(tile.howWeRoll, tile.omdTv, tile.portfolio), fullWidth: true },
  ],
};
