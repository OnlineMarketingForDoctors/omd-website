import { html, img } from '../../types';
import { linkTiles, tile } from './shared';

const p = (s: string) => html(`<p>${s}</p>`);
const value = (number: string, heading: string, headingSize: 'large' | 'medium', body: string, variant: string, extra: Record<string, unknown> = {}) => ({
  _type: 'numberedValueSection',
  number,
  heading,
  headingSize,
  body: p(body),
  variant,
  ...extra,
});

export const howWeRoll = {
  _id: 'page-how-we-roll',
  title: 'How We Roll',
  slug: 'how-we-roll',
  headerTheme: 'dark',
  seo: {
    title: 'How We Roll | Online Marketing For Doctors',
    description: 'Discover our winning approach to medical marketing. Elevate your practice with proven strategies and expert guidance.',
  },
  banner: {
    image: img('pages/how-we-roll/banner.jpg', 'This is how we roll – 9 things to know about our agency'),
    heading: 'How We Roll',
    hideText: true,
    fit: 'contain',
  },
  sections: [
    value('1', 'WE DO THIS BECAUSE WE **LOVE IT**', 'large',
      'Our business is built on love. We’re dreamers and doers who believe in relentlessly exploring what’s possible. We’re passionate, playful and deeply invested in our art.',
      'photo', { background: img('pages/how-we-roll/love-it-bg.jpg', 'The OMD team at work') }),
    value('2', 'WE BELIEVE EVERYTHING\n**IS ACHIEVABLE**', 'large',
      'Doesn’t matter what you want to create, experience or make happen. We hold an unshakeable belief in possibility. That with humility, passion and focus - we can make just about anything come to life.',
      'split', { background: img('backgrounds/soft-brush-bg.jpg'), image: img('pages/how-we-roll/dream-it.png', 'If you can dream it, you can do it') }),
    value('3', 'WE **DON\'T DO** MEDIOCRE', 'medium',
      'We give everything 120% and then some. We’re obsessive about exceeding expectations and going above and beyond for you, ourselves and each other. Our goal is to deliver a consistent experience to our clients through our 5 core values:',
      'list', { background: img('pages/how-we-roll/mediocre-bg.jpg'), items: ['Responsive', 'Thorough', 'Results Driven', 'Proactive', 'Accountable'] }),
    value('4', 'WE **SELL** THINGS', 'large',
      'We are proud to make and sell some of the best lead generation services and online training programs in the world for healthcare professionals. Our goal is to have every client feel blown away by their experience and know they’re aligned with a company that truly cares about them for the long haul.',
      'split', { image: img('pages/how-we-roll/we-sell-things.jpg', 'OMD lead generation services and training programs') }),
    value('5', 'THAT’S HOW 99% OF WHAT YOU GET\n**STAYS FREE**', 'medium',
      'We’re relentless in our commitment to produce the world’s best free educational content. It’s sponsor-free and funded solely by us. Don’t begrudge us for marketing our paid programs, which allow us to feed our families, give back and continue to give you the vast majority of our creative work, free of charge.',
      'photo', { background: img('pages/how-we-roll/stays-free-bg.jpg') }),
    value('6', 'TRUST IS **EVERYTHING**', 'medium',
      'We’re plain-speakers who mean what we say. We’re honest with our clients, our audience and each other. If our services or training programs aren’t right for you, we’ll say so. When mistakes happen, we take responsibility and work our tails off to make things right.',
      'black'),
    value('7', 'WE LOVE **OUR CLIENTS**', 'medium',
      'You’re the reason we exist. You help us create meaningful change in this world. We’re obsessive about customer happiness, responding to emails and working non-stop to make sure you feel as valued,<br>respected and appreciated as you truly are.',
      'photo', { background: img('pages/how-we-roll/love-clients-bg.jpg'), darkText: true }),
    value('8', 'WE\'RE NOT FOR **EVERYONE**', 'medium',
      'Our sense of humour is off-beat and our sense of optimism is unstoppable. We’re irreverent and straight-shooting. We take a strong stand for kindness. We take our work seriously, but not ourselves.',
      'black'),
    value('9', 'WE\'VE GOT **YOUR BACK**', 'medium',
      'Anything we recommend is because we truly, genuinely believe in it. We don’t make money selling other people’s programs. You have our word: any affiliated endorsements are clearly disclosed, plain and simple.',
      'photo', { background: img('pages/how-we-roll/got-your-back-bg.jpg') }),
    linkTiles(tile.successStories, tile.aboutUs, tile.resourcesAlt),
  ],
};
