import { html, img, ref } from '../../types';

/** clientTestimonial documents (shared by the founder pages). */
export const clientTestimonials = [
  {
    _id: 'testimonial-hodgkinson',
    title: 'DR HODGKINSON',
    quote: html(
      '<p><em>“<strong>The number of requests for consultations has at least doubled in the last five months</strong>, which is a very good sign. We’re very impressed with how much detail they put into the plan, how they projected what they might be able to achieve for us. I’ve enjoyed working with both principles. We look forward to the future, as right now the present is very positive for us.”</em></p>',
    ),
    credit: 'Dr Darryl Hodgkinson / MBBS (Honors II) FRCS (C), FACS, FACCS, Medical &\nPlastic/Reconstructive Surgeon',
    photo: img('testimonials/dr-hodgkinson.jpg', 'Dr Darryl Hodgkinson'),
    signature: img('testimonials/daryl-hodgkinson.png', 'Signature of Dr Darryl Hodgkinson'),
    youtubeId: 'd_AhqfJ34wY',
  },
  {
    _id: 'testimonial-somia',
    title: 'DR NAVEEN SOMIA',
    quote: html(
      '<p><em>“What I saw was the ranking slowly starting to climb and we were very happy with the way the rankings were going, especially for some of the keywords that I wanted to be on the first page of Google. That translated into a lot of visitors coming to my website. <strong>Over the last 12 months, we have increased the web traffic by over 100% and also increased the conversions by 100%.</strong> And so far, I\'m happy with the progress that we have made. And the one nice thing about Huyen is that every time she had the option to go with the more expensive version, she always recommended the cheaper version with the view of adding value to me as the client, which is very reassuring and a lot different from what my experiences have been in the past.”</em></p>',
    ),
    credit: 'Dr Naveen Somia/ MBBS, PhD, FRACS Medical & Plastic/Reconstructive Surgeon/ ASAPS President',
    photo: img('testimonials/dr-naveen-somia.jpg', 'Dr Naveen Somia'),
    signature: img('testimonials/naveen-somia.png', 'Signature of Dr Naveen Somia'),
    youtubeId: 'IvTJ4JStdvE',
  },
  {
    _id: 'testimonial-attalla',
    title: 'CHELSEA COSMETICS MELBOURNE',
    quote: html(
      '<p><em>“Online Marketing For Doctors have lowered our marketing budget, and we’re getting a much better conversion, which is a big difference between working with them and other SEOs. They didn’t change the whole website, but they organized the website in a way that is easier for the clients to go through, and I think that helped to improve the time clients spent on the website, which reflects on the ranking and reflects on the performance of the website. <strong>We found that we are spending almost one-fourth of our previous budget and getting double the conversion</strong>, which is a great deal to achieve in a short period of time.”</em></p>',
    ),
    credit: 'Dr Mark Attalla – Cosmetic Surgeon/Owner of Chelsea Cosmetics Melbourne',
    photo: img('testimonials/dr-mark-attalla.jpg', 'Dr Mark Attalla'),
    signature: img('testimonials/mark-attalla.png', 'Signature of Dr Mark Attalla'),
    youtubeId: 'xKabS6Nrpo8',
  },
  {
    _id: 'testimonial-yunaev',
    title: 'BREAST AND BODY CLINIC',
    quote: html(
      '<p><em>"Online Marketing For Doctors has made a significant change in my business over the last 12 months. The success didn\'t happen overnight and it required a tremendous effort from the OMD team. We\'ve seen a significant increase in our website traffic by over 200% with an obvious uptake in new patient enquiries and conversions coming through the clinic. We\'ve seen a complete turnaround in our online presence in several that we are advertising in. <strong>We\'ve gone from having 12 enquiries to anywhere from 50 to 100 enquiries in a month while consistently filling our list times at the hospital, which is a huge improvement</strong>. And more so, the leads that are coming in are more serious, with more intention to book in a surgery than previously, which is making it easier for us to convert them into a patient. Overall, I\'ve had a very good experience with OMD and would highly recommend them to you, and I hope that you can succeed like that."</em></p>',
    ),
    credit: 'Dr Michael Yunaev/ Specialist Breast (Oncoplastic)/ Cosmetic Surgeon/\nPrincipal Doctor at the Breast & Body Clinic',
    photo: img('testimonials/dr-michael-yunaev.jpg', 'Dr Michael Yunaev'),
    signature: img('testimonials/michael-yunaev.png', 'Signature of Dr Michael Yunaev'),
    youtubeId: 'fTXMGeNtElQ',
  },
  {
    _id: 'testimonial-nadin',
    title: 'CROWN CLINIC',
    quote: html(
      '<p><em>“We have been using the Online Marketing for Doctors team for almost 6 months now and we are very happy with the results. They put together a comprehensive strategy and plan to improve our digital marketing presence (SEO, PPC ads, Social Media, Website Content and Landing Pages), and so far we can see improved results from the work that they have done. <strong>Enquiries have gone crazy and the number of enquiries has increased three-fold ever since they started</strong>. The team and Huyen have been very responsive to support us along the way with our IT problems, they are very thorough and results-driven with their work. We would highly recommend them.”</em></p>',
    ),
    credit: 'James Nadin/CEO of Crown Clinic',
    photo: img('testimonials/james-nadin.jpg', 'James Nadin'),
    signature: img('testimonials/james-nadin.png', 'Signature of James Nadin'),
  },
].map((t) => ({ _type: 'clientTestimonial', ...t }));

export const testimonialsSection = {
  _type: 'clientTestimonialsSection',
  heading: 'WHAT OTHER SURGEONS\n**SAY ABOUT US**',
  testimonials: clientTestimonials.map((t) => ref(t._id)),
};
