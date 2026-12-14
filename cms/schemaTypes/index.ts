import { link } from './objects/link';
import { navItem } from './objects/navItem';
import { imageWithAlt } from './objects/imageWithAlt';
import { richText } from './objects/richText';
import { seo } from './objects/seo';
import { ghlForm } from './objects/ghlForm';
import { faqItem, office, socialLink, youtubeVideo } from './objects/misc';
import { siteSettings } from './documents/siteSettings';
import { navigation } from './documents/navigation';
import { homePage } from './documents/homePage';

export const schemaTypes = [
  // documents
  homePage,
  siteSettings,
  navigation,
  // objects
  link,
  navItem,
  imageWithAlt,
  richText,
  seo,
  ghlForm,
  office,
  socialLink,
  faqItem,
  youtubeVideo,
];

/** Documents that exist exactly once (fixed IDs). */
export const singletonTypes = new Set(['homePage', 'siteSettings', 'navigation']);
