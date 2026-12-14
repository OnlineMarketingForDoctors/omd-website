import { button, img, mediaText, prose } from '../../types';
import { linkTiles, tile } from './shared';
import { testimonialsSection } from './testimonials';

export const huyen = {
  _id: 'page-about-huyen-truong',
  title: 'About Huyen Truong',
  slug: 'about-huyen-truong',
  headerTheme: 'light',
  seo: {
    title: 'About Huyen Truong',
    description:
      'Meet Huyen Truong, founder of Online Marketing For Doctors, and learn about her journey, expertise, and passion for helping medical clinics grow worldwide.',
  },
  banner: {
    image: img('pages/huyen/banner.jpg', 'Huyen Truong'),
    scriptWord: 'Hey!',
    heading: '**I’m Huyen**',
    bigHighlight: true,
    text: 'Search Marketing Strategist of Online Marketing for Doctors\nPassionate Entrepreneur / Writer / TV Show Host / Hip Hop Dancer/ Avid Golfer / World Traveller',
    align: 'left',
  },
  sections: [
    {
      _type: 'proseSection',
      background: img('backgrounds/soft-brush-bg.jpg'),
      body: prose(
        '<p><span class="script">Hi,</span>I’m Huyen Truong</p><p>Not Hannah Truong<br>Or Helen Truong 😉</p>',
        mediaText(
          '<p>I’m <strong>Vietnamese Australian</strong>. I have lived and worked on three different continents, but I was born and raised in Vietnam in a poor working-class family during the de-centralising economy period of the 1990s.<br>It was very tough back then.</p><p>I have walked a path that few other entrepreneurs have. My parents worked very hard juggling various business ventures just to put food on the table.</p><p>I learnt one valuable thing from my parents’ success.</p>',
          img('pages/huyen/huyen-truong.jpg', 'Huyen Truong'),
        ),
        '<p><strong>One word. Persistence. </strong></p><p>Nothing in this world can take the place of good old persistence.</p><p>Talent won’t. Genius won’t. Education won’t.</p>',
        '<blockquote><u>Persistence</u> and determination are all-powerful.</blockquote>',
        '<p>They are the principles that enabled my parents to rise up in their lives when most people their age were giving up or thinking about retirement.</p><p>Growing up, I saw them trying many different types of businesses and opportunities until they finally experienced a breakthrough with one of their businesses when they were in their late 40s.</p><p>My parents had finally turned a business into a multi-million dollar business. But it took a long time to get there.</p>',
      ),
    },
    {
      _type: 'photoCardSection',
      image: img('pages/huyen/about-ht-bg.jpg', 'Huyen Truong standing on a cliff edge'),
      label: 'About',
      intro: 'One word...',
      scriptWord: 'Persistence',
      body: prose(
        '<p>Nothing in this world can take the place of good old persistence.</p><p>Talent won’t.</p><p>Genius won’t.</p><p>Education won’t.</p><p>Persistence and determination are all-powerful.</p>',
      ),
      goldMobile: true,
    },
    {
      _type: 'proseSection',
      background: img('backgrounds/soft-brush-bg-2.jpg'),
      body: prose(
        '<blockquote>It was in this humble beginning that <u>inspired me</u> to dream of a better future for myself, and I picked up <u>my business</u> sense from them.</blockquote>',
        '<p>I started selling candy for money when I was 5. I was trying to sell things around me as much as possible to make any extra cash I could to buy treats that my parents were unable to afford at the time. The entrepreneurial spirit inside of me was unleashed very early on, and I haven’t looked back.</p>',
        mediaText(
          '<p>Through many years of working hard and saving money, my parents were able to send me to the United States for graduate education. I graduated from the University of Missouri-Columbia with an MBA during one of the worst financial crises, 2008–2010.</p><p>I had started selling online advertising in the early 2000s when online marketing was still in its infancy, and I knew back then it would be the future of marketing. But during that financial crisis, Instead of choosing to stay in America and trying to survive there, I decided to make a bold move by packing my bags and moving to Australia. It’s something none of my classmates even considered.</p>',
          img('pages/huyen/huyen-truong-2.jpg', 'Marketing expert for plastic surgeons'),
        ),
        '<p>I moved to Australia in 2011 as a poor student without any connections, no job, money, or family and friends—just two suitcases and more than $100,000 in student debt.</p><p>I started out sharing a room with another student, living in a tiny old house with 8 other students, with no heater and just one bathroom to share. Every night, I could feel the cold, high-pitched whistling winds blowing through the rattling bedroom window, keeping me awake at night. Life didn’t look so promising back then.</p>',
      ),
    },
    {
      _type: 'gallerySplitSection',
      heading: 'WANT TO KNOW MORE ABOUT ME\nAND HOW MY TEAM CAN HELP YOU?',
      images: [
        img('pages/huyen/slide-huyen-machu-pichu.jpg', 'Huyen Truong at Machu Picchu'),
        img('pages/huyen/slide-huyen-truong-hip-hop-dancer.jpg', 'Huyen Truong, hip hop dancer'),
        img('pages/huyen/slide-huyen-truong-hip-hop-dancer-1.jpg', 'Huyen Truong, hip hop dancer'),
        img('pages/huyen/slide-huyen-truong-on-omd-tv-show.jpg', 'Huyen Truong on the OMD TV Show'),
      ],
      quote:
        '“I love hip-hop, golfing, travelling and running our OMD TV show. I’m passionate about helping medical clinics double their daily enquiries in less than 6 months.”',
    },
    {
      _type: 'proseSection',
      background: img('backgrounds/soft-brush-bg.jpg'),
      body: prose(
        '<blockquote>But I had this dream on the first day I stepped foot in Australia of creating a <u>leading digital marketing agency</u>, and that dream has kept me going until today.</blockquote>',
        '<p>Back then, I had no idea how to make it happen, but I just knew deep down that I was going to achieve it someday.</p><p>I started small, slowly building a reputation by working on multiple jobs helping small businesses with their search marketing. Result Driven SEO was the first agency I founded, and while it didn’t happen overnight, it started growing bigger and bigger.</p><p>But it grew to a point when I realised that the competition in this broad industry was getting fierce. The competition was everywhere, and everyone was chasing any potential client making any wild promise they could just to land them.</p><p>It was in those moments that I began to understand the value of specialising in one niche and how it could set my agency apart from my competitors. That’s why I founded <a href="/">Online Marketing For Doctors</a> (OMD) and <a href="https://queenofcosmeticmarketing.com/">Queen of Cosmetic Marketing</a>, to claim my celebrity authority on a niche industry that I know very well.</p><p>This company has since grown incredibly well over time, and I couldn’t be prouder of the work that my wonderful OMD team has done to support doctors, surgeons across Australia and around the world, to achieve their dreams for their practices. It has been incredibly satisfying work.</p><p>But the tale doesn’t end here. It is constantly being rewritten every day with new exciting challenges and opportunities in this dynamically changing and ever-growing industry. And I plan on continuing to push forward, striving to be the best that I can be, in the same fighting spirit that my wonderful parents instilled in me those many years ago.</p>',
      ),
    },
    { _type: 'photoCardSection', image: img('pages/huyen/fully-booked-bg.jpg', 'Huyen Truong smiling') },
    {
      _type: 'proseSection',
      body: prose(
        '<h2>ABOUT <strong>ONLINE MARKETING</strong> FOR DOCTORS</h2>',
        mediaText(
          '<p>One year after launching Online Marketing For Doctors and Queen of Cosmetic Marketing, my agency has experienced an incredible 166% growth rate. That’s why I wanted to write <a href="https://queenofcosmeticmarketing.com/free-book">this book</a>, to show you the power of the niche.</p><p>Today, I’m leading a star team of digital marketers helping medical clinics all over the world to double their new patient enquiries in less than 6 months.</p>',
          img('pages/huyen/huyen-truong-4.jpg', 'Marketing specialists for doctors'),
        ),
        '<p>I have a special interest in the medical industry and an incredible passion in helping doctors, surgeons from around the world to thrive and succeed with their clinics.</p>',
        mediaText(
          '<p>I have built a dream team designed for building incredible medical clinics’ digital marketing campaigns. You get to work with specialists, not generalists.</p><p>We are a boutique team of 30 incredible talents, and we don’t plan on expanding our team any time soon.</p><p>Why?</p>',
          img('pages/huyen/huyen-truong-3.jpg', 'Marketing specialists for surgeons'),
          'left',
        ),
        '<p>Because I don’t work with just any clinic. I select a limited number of clinics in each city to work exclusively with so I can make sure that I personally set a strategy and follow through on the implementation, ensuring that you get unmatched dedication and attention from my team that doesn’t compete against any of my other clients.</p><p>The quality and results of your campaign are second to none, as your success is our ultimate goal and the reason for our existence.</p><p>We are known by our clients for our four core qualities:</p><ul><li>Responsive</li><li>Thorough</li><li>Results Driven</li><li>Proactive</li></ul><p>We work hard to ensure that these qualities are carried throughout our working process with all of our clients.<br>I was lucky to meet Warren Buffet—billionaire and legendary investor—when I was doing my MBA in the USA, and he told us this;</p>',
        mediaText(
          '<p><em>“Someone’s sitting in the shade today because someone planted a tree a long time ago.”</em></p>',
          img('pages/huyen/with-warren-buffet.jpg', 'Huyen Truong with Warren Buffett'),
          'left',
          'Warren Buffet',
        ),
        '<p>Ever since then, I’ve always wanted to plant a tree, a tree of a proven marketing system and framework for medical doctors, surgeons around the world that they can use, so that they can enjoy the benefits that come with successfully growing and scaling their practice.</p>',
        '<p class="text-center">Those qualities pretty much sum us up.<br>If you like what you see, then we’d like to invite you to do the next step</p>',
        button('Book a Strategy Call With OMD Team', '/discovery-call-booking/'),
      ),
    },
    testimonialsSection,
    linkTiles(tile.howWeRoll, tile.omdTv, tile.resources),
  ],
};
