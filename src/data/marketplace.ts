export const categories = [
  { name: 'Hair & Styling', slug: 'hair', image: '/images/home/category-hair.svg', focus: '50% 50%', description: 'Cuts, color, styling and treatments', icon: 'scissors', count: 24 },
  { name: 'Barbers', slug: 'barbers', image: '/images/home/category-barbers.svg', focus: '50% 50%', description: 'Cuts, fades, beard care and grooming', icon: 'chair', count: 16 },
  { name: 'Nail Services', slug: 'nails', image: '/images/home/category-nails.svg', focus: '50% 50%', description: 'Manicures, pedicures and nail art', icon: 'brush', count: 15 },
  { name: 'Beauty', slug: 'beauty', image: '/images/home/category-beauty.svg', focus: '50% 50%', description: 'Makeup, brows, lashes and more', icon: 'drop', count: 14 },
  { name: 'Spa', slug: 'spa', image: '/images/home/category-spa.svg', focus: '50% 50%', description: 'Restorative treatments and spa days', icon: 'flower', count: 10 },
  { name: 'Massage', slug: 'massage', image: '/images/home/category-massage.svg', focus: '50% 50%', description: 'Relaxation, deep tissue and sports massage', icon: 'hand', count: 13 },
  { name: 'Wellness', slug: 'wellness', image: '/images/home/category-wellness.svg', focus: '50% 50%', description: 'Holistic care for body and mind', icon: 'leaf', count: 11 },
  { name: 'Fitness', slug: 'fitness', image: '/images/home/category-fitness.svg', focus: '50% 50%', description: 'Personal training and group sessions', icon: 'dumbbell', count: 14 },
  { name: 'Yoga & Pilates', slug: 'yoga', image: '/images/home/category-yoga.svg', focus: '50% 50%', description: 'Classes for strength, balance and calm', icon: 'lotus', count: 11 },
] as const;

export interface Service { name: string; duration: string; price: string; description: string }

// `group` is the category a business is listed under, `slots` are its open times today. The photos and texts of its page are in profiles.ts.
const listings = [
  {
    name: 'The Sunday Studio', slug: 'sunday-studio', group: 'Hair & Styling', category: 'Hair Salon', location: 'East Austin, Austin, TX', distance: '1.2 mi', rating: '4.9', reviews: 128,
    image: '/images/home/sunday.webp', focus: '62% 50%', tags: 'hair haircut styling color blowout salon', slots: ['10:30 AM', '12:00 PM', '2:30 PM'],
    services: [
      { name: 'Signature Haircut & Styling', duration: '60 min', price: '$65', description: 'Consultation, precision cut, wash and finished style.' },
      { name: 'Color Refresh', duration: '90 min', price: '$95', description: 'Root touch-up or all-over gloss with a smooth blowout.' },
      { name: 'Blowout', duration: '45 min', price: '$45', description: 'Wash, blow-dry and a polished finish for any occasion.' },
      { name: 'Deep Conditioning Treatment', duration: '30 min', price: '$35', description: 'Targeted hydration and repair, finished with a light style.' },
    ],
  },
  {
    name: 'Luma Wellness', slug: 'luma-wellness', group: 'Massage', category: 'Massage & Spa', location: 'South Congress, Austin, TX', distance: '2.4 mi', rating: '4.9', reviews: 96,
    image: '/images/home/luma.webp', focus: '40% 50%', tags: 'massage spa wellness relaxation deep tissue', slots: ['10:30 AM', '1:30 PM', '4:00 PM'],
    services: [
      { name: 'Relaxation Massage', duration: '60 min', price: '$70', description: 'Slow, full-body massage with warm oil and light to medium pressure.' },
      { name: 'Deep Tissue Massage', duration: '60 min', price: '$85', description: 'Firm, focused work on tight muscles in the back, neck and legs.' },
      { name: 'Hot Stone Massage', duration: '75 min', price: '$105', description: 'Heated stones and long strokes to loosen deep tension.' },
      { name: 'Couples Massage', duration: '60 min', price: '$140', description: 'Two therapists and two tables, side by side in one room.' },
    ],
  },
  {
    name: 'Eastside Barber Co.', slug: 'eastside-barber', group: 'Barbers', category: 'Barbershop', location: 'East Austin, Austin, TX', distance: '1.8 mi', rating: '4.8', reviews: 214,
    image: '/images/home/eastside.webp', focus: '78% 50%', tags: 'barber barbers haircut fade beard grooming hair', slots: ['11:15 AM', '12:00 PM', '3:15 PM'],
    services: [
      { name: 'Classic Haircut', duration: '45 min', price: '$40', description: 'Clipper or scissor cut, neck shave and style.' },
      { name: 'Skin Fade', duration: '45 min', price: '$45', description: 'A clean blend down to the skin, finished with a razor line.' },
      { name: 'Haircut & Beard', duration: '60 min', price: '$62', description: 'Full haircut with a beard trim, shape and hot towel.' },
      { name: 'Beard Trim', duration: '30 min', price: '$32', description: 'Trim, line-up and beard oil.' },
    ],
  },
  {
    name: 'Polished Studio', slug: 'polished-studio', group: 'Nail Services', category: 'Nail Studio', location: 'Downtown Austin, TX', distance: '0.8 mi', rating: '4.8', reviews: 84,
    image: '/images/home/polished.webp', focus: '50% 40%', tags: 'nail nails manicure pedicure gel beauty', slots: ['11:15 AM', '1:30 PM', '5:00 PM'],
    services: [
      { name: 'Classic Manicure', duration: '40 min', price: '$38', description: 'Shape, cuticle care, hand massage and polish.' },
      { name: 'Gel Manicure', duration: '60 min', price: '$52', description: 'Long-lasting gel color with a high-shine finish.' },
      { name: 'Pedicure', duration: '60 min', price: '$60', description: 'Warm soak, scrub, foot massage and polish.' },
      { name: 'Nail Art', duration: '75 min', price: '$70', description: 'Gel manicure with a hand-painted design on every nail.' },
    ],
  },
  {
    name: 'Glow House', slug: 'glow-house', group: 'Beauty', category: 'Facial & Skincare', location: 'Central Austin, TX', distance: '3.1 mi', rating: '4.9', reviews: 73,
    image: '/images/home/glow.webp', focus: '42% 50%', tags: 'facial skincare beauty spa makeup brows lashes', slots: ['12:00 PM', '2:30 PM', '4:00 PM'],
    services: [
      { name: 'Signature Facial', duration: '60 min', price: '$90', description: 'Cleanse, exfoliation, mask and massage chosen for your skin.' },
      { name: 'Express Facial', duration: '30 min', price: '$65', description: 'A quick cleanse, mask and hydration for a busy day.' },
      { name: 'Lash Lift & Tint', duration: '60 min', price: '$85', description: 'Lifted, darker lashes that last six to eight weeks.' },
      { name: 'Event Makeup', duration: '60 min', price: '$95', description: 'Full makeup for photos, weddings and evenings out.' },
    ],
  },
  {
    name: 'Form & Flow', slug: 'form-and-flow', group: 'Fitness', category: 'Personal Training', location: 'North Austin, TX', distance: '4.2 mi', rating: '4.7', reviews: 61,
    image: '/images/home/form.webp', focus: '50% 20%', tags: 'fitness personal training gym workout', slots: ['2:30 PM', '4:00 PM', '5:45 PM'],
    services: [
      { name: 'Personal Training', duration: '60 min', price: '$75', description: 'One-to-one coaching built around your goals and level.' },
      { name: 'Partner Training', duration: '60 min', price: '$50', description: 'Train with a friend and share a coach. Price per person.' },
      { name: 'Mobility Session', duration: '45 min', price: '$55', description: 'Guided stretching and joint work to move with less stiffness.' },
      { name: 'First Session & Plan', duration: '60 min', price: '$60', description: 'Movement check, goals and a four-week plan to take home.' },
    ],
  },
  {
    name: 'Marlow Hair', slug: 'marlow-hair', group: 'Hair & Styling', category: 'Hair Salon', location: 'South Lamar, Austin, TX', distance: '2.1 mi', rating: '4.8', reviews: 152,
    image: '/images/home/marlow.webp', focus: '50% 40%', tags: 'hair haircut styling color blowout salon', slots: ['9:45 AM', '1:30 PM', '3:15 PM'],
    services: [
      { name: 'Cut & Finish', duration: '60 min', price: '$60', description: 'Haircut, wash and blow-dry with styling tips for home.' },
      { name: 'Full Color', duration: '120 min', price: '$140', description: 'All-over color matched to your skin tone, with a blow-dry.' },
      { name: 'Balayage', duration: '150 min', price: '$195', description: 'Hand-painted highlights, toner and a finished style.' },
      { name: 'Gloss Treatment', duration: '45 min', price: '$65', description: 'Adds shine and evens out faded color between visits.' },
    ],
  },
  {
    name: 'Cedar Street Barbers', slug: 'cedar-street-barbers', group: 'Barbers', category: 'Barbershop', location: 'Zilker, Austin, TX', distance: '2.9 mi', rating: '4.9', reviews: 67,
    image: '/images/home/cedar.webp', focus: '50% 50%', tags: 'barber barbers haircut fade beard grooming hair', slots: ['12:00 PM', '4:00 PM', '6:30 PM'],
    services: [
      { name: 'Scissor Cut', duration: '45 min', price: '$42', description: 'Cut entirely by scissors, with a wash and natural finish.' },
      { name: 'Cut & Beard', duration: '60 min', price: '$58', description: 'Haircut and beard shape with a hot towel finish.' },
      { name: 'Hot Towel Shave', duration: '45 min', price: '$48', description: 'Traditional straight-razor shave with warm lather.' },
      { name: 'Kids’ Cut', duration: '30 min', price: '$35', description: 'A patient, easy haircut for children under 12.' },
    ],
  },
  {
    name: 'Common Ground Yoga', slug: 'common-ground-yoga', group: 'Yoga & Pilates', category: 'Yoga & Pilates', location: 'Hyde Park, Austin, TX', distance: '3.4 mi', rating: '4.8', reviews: 109,
    image: '/images/home/common-ground.webp', focus: '50% 50%', tags: 'yoga pilates wellness class fitness', slots: ['9:00 AM', '12:00 PM', '5:45 PM'],
    services: [
      { name: 'Morning Flow Class', duration: '60 min', price: '$22', description: 'A steady, open-level class to wake up the whole body.' },
      { name: 'Mat Pilates', duration: '50 min', price: '$26', description: 'Core strength and control in a class of up to ten.' },
      { name: 'Restorative Yoga', duration: '75 min', price: '$28', description: 'Long, supported poses and quiet breathing.' },
      { name: 'Private Session', duration: '60 min', price: '$85', description: 'One-to-one teaching at your own pace.' },
    ],
  },
];

export const businesses = listings.map((business) => ({
  ...business,
  next: business.slots[0],
  price: `From $${Math.min(...business.services.map((service) => Number(service.price.slice(1))))}`,
}));

export type Business = (typeof businesses)[number];

export const findBusiness = (slug?: string | null) => businesses.find((business) => business.slug === slug) ?? businesses[0];
export const findService = (business: Business, name?: string | null): Service => business.services.find((service) => service.name === name) ?? business.services[0];

export const pageUrl = (business: Business) => `/business/${business.slug}`;
export const bookUrl = (business: Business, options: { service?: string; time?: string } = {}) => `/slot-selection?${new URLSearchParams({ business: business.slug, ...options })}`;

// "East Austin, Austin, TX" -> "East Austin"
export const area = (business: { location: string }) => business.location.split(',')[0];

// "2:30 PM" -> 870
export const minutes = (time: string) => {
  const [, hour, minute, half] = time.match(/(\d+):(\d+) ([AP]M)/) ?? [];
  return (Number(hour) % 12 + (half === 'PM' ? 12 : 0)) * 60 + Number(minute);
};

// The business with the earliest open time today.
export const earliest = businesses.reduce((first, business) => (minutes(business.next) < minutes(first.next) ? business : first));

export const timeGroups = [
  { label: 'Morning', slots: ['9:00 AM', '9:45 AM', '10:30 AM', '11:15 AM'] },
  { label: 'Afternoon', slots: ['12:00 PM', '1:30 PM', '2:30 PM', '3:15 PM', '4:00 PM'] },
  { label: 'Evening', slots: ['5:00 PM', '5:45 PM', '6:30 PM'] },
];
