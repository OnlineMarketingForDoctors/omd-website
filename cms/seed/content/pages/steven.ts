import { img, media, mediaText, prose } from '../../types';
import { linkTiles, tile } from './shared';
import { testimonialsSection } from './testimonials';

const LIVE = 'https://onlinemarketingfordoctors.com/wp-content/uploads/2024/09/';
/** Videos not yet copied off the old site keep their old URL until uploaded in the Studio. */
const video = (title: string, file: string, poster: string, downloaded: boolean) => ({
  title,
  ...(downloaded ? { video: media(`${file}.mp4`) } : { videoUrl: `${LIVE}${file}.mp4` }),
  poster: img(`pages/steven/poster-${poster.toLowerCase()}.png`, title),
});

export const steven = {
  _id: 'page-about-steven-tait',
  title: 'About Steven Tait',
  slug: 'about-steven-tait',
  headerTheme: 'light',
  seo: {
    title: 'About Steven Tait | Online Marketing For Doctors',
    description:
      'Learn about Steven Tait, the expert behind our company. Discover his passion for empowering medical professionals to succeed. Get inspired!',
  },
  banner: {
    image: img('pages/steven/banner.jpg', 'Steven Tait'),
    scriptWord: 'Hey!',
    heading: '**I’m Steven**',
    bigHighlight: true,
    text: 'Marketing Speaker & Educator',
    align: 'left',
  },
  sections: [
    {
      _type: 'proseSection',
      background: img('backgrounds/soft-brush-bg.jpg'),
      body: prose(
        '<p><span class="script">Hi,</span>I’m Steven Tait.</p>',
        mediaText(
          '<p>I\'m a passionate educator and advocate in the power of effective marketing.</p><p>Far from relying on deceptive practices and over-promising and under-delivering, I use a clear statistic driven strategy to inform and drive digital marketing initiatives that I have used successfully to build and expand companies across a range of industries; from vehicle hires to international importers to plastic surgeons.</p><p>My most recent speaking gig was at the Non-Surgical Symposium in the Gold Coast, discussing the latest medical regulations in Australia, and how you can successfully navigate these regulations while still driving more leads your way. If you\'d like to learn more about this topic, check out our free <a href="/podcast/">podcasts</a> and other <a href="/resource-centre/">resources</a> to get the latest strategies you can use to drive more success your way.</p>',
          img('pages/steven/about-steven-tait.jpg', 'Steven Tait'),
        ),
      ),
    },
    {
      _type: 'videoGallerySection',
      heading: 'SPEAKING **Events**',
      videos: [
        video('Steven Tait Presented at BAAPs 2025 Key Takeaways', 'Steven-Tait-Presented-At-Baaps-2025-Key-Takeaways', 'Steven-Tait-Presented-at-BAAPs-2025-Key-Takeaways', false),
        video('Steven Tait Presented at BAAPs 2025 About SEO', 'Steven-Tait-Presented-At-Baaps-2025-About-Seo', 'Steven-Tait-Presented-at-BAAPs-2025-About-SEO', true),
        video('British Association of Aesthetic Plastic Surgeons 2024', 'British-Association-of-Aesthetic-Plastic-Surgeons-2024-1', 'British-Association-of-Aesthetic-Plastic-Surgeons-2024-1', false),
        video('British Association of Aesthetic Plastic Surgeons 2024', 'British-Association-of-Aesthetic-Plastic-Surgeons-2024-2', 'British-Association-of-Aesthetic-Plastic-Surgeons-2024-2', true),
        video('Non-Surgical Symposium 2024', 'Nss-Presentation-1', 'Nss-Presentation-1', false),
        video('Non-Surgical Symposium 2024', 'Nss-Presentation-2-1', 'Nss-Presentation-2-1', true),
        video('The Remarkable Practice Event 2023', 'Adelaide-Steven-1', 'Adelaide-Steven-1', true),
        video('The Remarkable Practice Event 2023', 'Adelaide-Steven-2', 'Adelaide-Steven-2', true),
      ],
    },
    testimonialsSection,
    linkTiles(tile.howWeRoll, tile.omdTv, tile.resources),
  ],
};
