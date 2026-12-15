import type { StructureResolver } from 'sanity/structure';
import { CogIcon } from '@sanity/icons/Cog';
import { HomeIcon } from '@sanity/icons/Home';
import { MenuIcon } from '@sanity/icons/Menu';
import { ShareIcon } from '@sanity/icons/Share';

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Content')
    .items([
      S.listItem().title('Home page').id('homePage').icon(HomeIcon).child(S.document().schemaType('homePage').documentId('homePage')),
      S.documentTypeListItem('page').title('Pages'),
      S.divider(),
      S.documentTypeListItem('teamMember').title('Team members'),
      S.documentTypeListItem('clientTestimonial').title('Client testimonials'),
      S.listItem().title('Shared content (sliders)').id('sharedContent').icon(ShareIcon).child(S.document().schemaType('sharedContent').documentId('sharedContent')),
      S.divider(),
      S.listItem().title('Navigation').id('navigation').icon(MenuIcon).child(S.document().schemaType('navigation').documentId('navigation')),
      S.listItem().title('Site settings').id('siteSettings').icon(CogIcon).child(S.document().schemaType('siteSettings').documentId('siteSettings')),
    ]);
