import type { StructureResolver } from 'sanity/structure';
import { CogIcon } from '@sanity/icons/Cog';
import { HomeIcon } from '@sanity/icons/Home';
import { MenuIcon } from '@sanity/icons/Menu';

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Content')
    .items([
      S.listItem().title('Home page').id('homePage').icon(HomeIcon).child(S.document().schemaType('homePage').documentId('homePage')),
      S.documentTypeListItem('page').title('Pages'),
      S.divider(),
      S.documentTypeListItem('teamMember').title('Team members'),
      S.documentTypeListItem('clientTestimonial').title('Client testimonials'),
      S.divider(),
      S.listItem().title('Navigation').id('navigation').icon(MenuIcon).child(S.document().schemaType('navigation').documentId('navigation')),
      S.listItem().title('Site settings').id('siteSettings').icon(CogIcon).child(S.document().schemaType('siteSettings').documentId('siteSettings')),
    ]);
