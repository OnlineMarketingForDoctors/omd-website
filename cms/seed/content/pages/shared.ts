import { img } from '../../types';

export const DIVE_DEEPER = 'IF YOU WANT TO DIVE DEEPER INTO OUR WORLD, THESE LINKS LEAD THE WAY';
export const tile = {
  howWeRoll: { label: 'HOW WE ROLL', href: '/how-we-roll/', image: img('tiles/how-we-roll.jpg', 'How we roll') },
  omdTv: { label: 'OMD TV SHOW', href: '/omd-tv/', image: img('tiles/omd-tv-show.jpg', 'OMD TV show') },
  resources: { label: 'INCREDIBLE RESOURCES', href: '/shop/', image: img('tiles/view-our-shop.jpg', 'Incredible resources') },
  successStories: { label: 'SUCCESS STORIES', href: '/case-studies/', image: img('tiles/success-stories.jpg', 'Success stories') },
  aboutUs: { label: 'ABOUT US', href: '/about-us/', image: img('tiles/about-us.jpg', 'About us') },
  resourcesAlt: { label: 'INCREDIBLE RESOURCES', href: '/shop/', image: img('tiles/incredible-resources.jpg', 'Incredible resources') },
  portfolio: { label: 'VIEW OUR PORTFOLIO', href: '/our-work/', image: img('tiles/view-our-shop.jpg', 'View our portfolio') },
};
export const linkTiles = (...tiles: (typeof tile)[keyof typeof tile][]) => ({ _type: 'linkTilesSection', heading: DIVE_DEEPER, fullWidth: true, tiles });
