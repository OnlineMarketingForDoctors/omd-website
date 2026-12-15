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
import { page } from './documents/page';
import { sharedContent } from './documents/sharedContent';
import { clientTestimonial, teamMember } from './documents/people';
import { buttonLink, inlineImage, mediaText, pageText, videoEmbed } from './objects/pageText';
import { layoutTypes } from './sections/layout';
import { sectionTypes } from './sections';

export const schemaTypes = [
  // documents
  homePage,
  page,
  sharedContent,
  teamMember,
  clientTestimonial,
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
  pageText,
  mediaText,
  buttonLink,
  inlineImage,
  videoEmbed,
  ...layoutTypes,
  ...sectionTypes,
];

/** Documents that exist exactly once (fixed IDs). */
export const singletonTypes = new Set(['homePage', 'siteSettings', 'navigation', 'sharedContent']);
