import { howWeRoll } from './how-we-roll';
import { huyen } from './huyen';
import { steven } from './steven';
import { aboutUs } from './about-us';
import { meetOurTeam } from './meet-our-team';
import { clientTestimonials } from './testimonials';
import { teamMembers } from './team';

/** Inner pages (`page` documents). */
export const pages = [aboutUs, meetOurTeam, howWeRoll, huyen, steven];
/** Documents the pages reference (created first). */
export const pageDocs = [...clientTestimonials, ...teamMembers];
