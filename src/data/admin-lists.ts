// Sample rows for the admin lists, counted from today. The totals match the admin overview.
import { businesses as listed, categories } from './marketplace';
import { metrics, registrations } from './admin';

const firstNames = ['Maya', 'Daniel', 'Olivia', 'Marcus', 'Chloe', 'Ethan', 'Nina', 'Samuel', 'Grace', 'Omar', 'Hannah', 'Victor', 'Isabel', 'Noah', 'Leah', 'Andre', 'Tara', 'Julian', 'Megan', 'Carlos'];
const lastNames = ['Turner', 'Kim', 'Parker', 'Reyes', 'Walsh', 'Brooks', 'Shah', 'Ortiz', 'Hughes', 'Farouk', 'Lindgren', 'Moss', 'Chen', 'Bailey', 'Novak', 'Price', 'Vargas', 'Ellis', 'Dunn', 'Ibarra'];
const person = (index: number) => `${firstNames[index % 20]} ${lastNames[(index * 3 + Math.floor(index / 20) * 7) % 20]}`;

const areas = ['Riverside', 'Clarksville', 'The Domain', 'Mueller', 'Barton Hills', 'Travis Heights', 'Crestview', 'Tarrytown', 'Bouldin Creek', 'Rosedale', 'Windsor Park', 'Cherrywood', 'Allandale', 'Holly', 'Montopolis', 'Zilker', 'Hyde Park', 'East Austin', 'South Lamar', 'North Loop', 'Brentwood', 'Old Enfield', 'Dawson', 'Galindo'];
const nouns: Record<string, [string, string]> = {
  hair: ['Hair Studio', 'Salon'], barbers: ['Barbershop', 'Barbers'], nails: ['Nails', 'Nail Studio'], beauty: ['Beauty Room', 'Skin & Brows'], spa: ['Day Spa', 'Spa'],
  massage: ['Massage', 'Bodywork'], wellness: ['Wellness', 'Wellness Studio'], fitness: ['Training Club', 'Fitness'], yoga: ['Yoga', 'Pilates'],
};

export interface AdminBusiness { id: string; name: string; slug?: string; area: string; category: string; from: number; status: 'active' | 'pending' | 'action' }

const statusOf = { Active: 'active', 'Pending approval': 'pending', 'Requires action': 'action' } as const;
const newest = registrations.map((row): AdminBusiness => ({ id: row.name, name: row.name, slug: row.slug, area: row.location, category: row.category, from: row.from, status: statusOf[row.status as keyof typeof statusOf] }));
const known = [
  ...newest,
  ...listed.filter(({ slug }) => !newest.some((row) => row.slug === slug)).map((row, index): AdminBusiness => ({ id: row.name, name: row.name, slug: row.slug, area: row.location.split(',')[0], category: row.group, from: -62 - index * 31, status: 'active' })),
];
// Each category is filled up to the number of businesses shown on the public site.
const others = categories
  .flatMap((category, group) => Array.from({ length: category.count - known.filter((row) => row.category === category.name).length }, (_, index) => ({ category, group, index })))
  .sort((one, two) => one.index - two.index || one.group - two.group)
  .map(({ category, group, index }, order): AdminBusiness => {
    const area = areas[(index * 5 + group * 7) % areas.length];
    const name = `${area} ${nouns[category.slug][index % 2]}`;
    const status = order < 32 && order % 2 === 0 ? 'pending' : order < 22 ? 'action' : 'active';
    return { id: name, name, area, category: category.name, from: -6 - order * 3, status };
  });
export const businesses = [...known, ...others].sort((one, two) => two.from - one.from);

export const customers = Array.from({ length: 40 }, (_, index) => {
  const name = person(index);
  const visits = (index * 7) % 6 + (index > 12 ? 1 : 0);
  // The businesses this customer has booked with: up to three, never more than their bookings.
  const places = Array.from({ length: Math.min(visits, 1 + (index % 3)) }, (_, step) => listed[(index * 5 + step * 4) % listed.length]);
  return { id: `C-${2840 - index}`, name, email: `${name.toLowerCase().replace(' ', '.')}@example.com`, from: -Math.floor(index * .9), visits, spent: visits * (45 + (index * 11) % 40), places, status: index === 17 || index === 31 ? 'blocked' : 'active' };
});

// The part of town a business is in, like "East Austin" from "East Austin, Austin, TX".
export const areaOf = (business: (typeof listed)[number]) => business.location.split(',')[0];

export const bookings = Array.from({ length: 40 }, (_, index) => {
  const business = listed[(index * 4) % listed.length];
  const service = business.services[(index * 3) % 4];
  const from = 3 - Math.floor(index / 4);
  return { id: `SLT-${204860 - index}`, customer: person(index * 3 + 1), business, service, from, time: business.slots[index % 3], status: index % 11 === 5 ? 'cancelled' : from < 0 ? 'completed' : 'confirmed' };
});

const methods = ['Visa 4242', 'Mastercard 5100', 'Apple Pay', 'Visa 1881'];
export const payments = Array.from({ length: 40 }, (_, index) => {
  const business = listed[(index * 5 + 2) % listed.length];
  const service = business.services[(index * 3 + 1) % 4];
  const status = [2, 9].includes(index) ? 'failed' : [5, 14].includes(index) ? 'disputed' : [11, 20].includes(index) ? 'refunded' : 'paid';
  return { id: `P-${91840 - index}`, customer: person(index * 7 + 3), business, service, method: methods[index % 4], from: -Math.floor(index / 5), status };
});

const said: [business: string, stars: number, text: string, reason?: string][] = [
  ['eastside-barber', 1, 'Never showed up for my slot. Call me on my other number instead.', 'Shares contact details'],
  ['polished-studio', 5, 'Use my code for 20% off at another salon down the street.', 'Advertising'],
  ['glow-house', 1, 'This is not a real business, do not book here.', 'Business says it is false'],
  ['form-and-flow', 2, 'A waste of an hour, and the trainer is an idiot.', 'Insulting'],
  ['marlow-hair', 1, 'I have not been yet but I do not like the photos.', 'Not a real visit'],
  ['luma-wellness', 3, 'Same text posted on three other pages.', 'Posted several times'],
  ['sunday-studio', 5, 'The consultation was thoughtful and my cut was exactly what I wanted.'],
  ['luma-wellness', 5, 'I walked in with a stiff neck and left feeling like I had slept for a week.'],
  ['eastside-barber', 5, 'Best fade I have had in Austin. Booking took less than a minute.'],
  ['common-ground-yoga', 4, 'Good class and a kind teacher. The room gets full, so come early.'],
  ['marlow-hair', 5, 'My balayage still looks great months later.'],
  ['cedar-street-barbers', 5, 'The hot towel shave is worth the trip on its own.'],
  ['polished-studio', 4, 'Neat work and a very clean studio. Parking took a while.'],
  ['form-and-flow', 5, 'Clear plan, patient coach, and I could feel the difference in a week.'],
];
export const reviews = said.map(([slug, stars, text, reason], index) => ({ id: `R-${index + 1}`, business: listed.find((item) => item.slug === slug)!, stars, text, reason, author: person(index * 5 + 2), from: -Math.floor(index / 2) - 1, status: reason ? 'reported' : 'published' }));

export const tickets = [
  ['My refund has not arrived', 'The salon cancelled on Monday and I paid by card.', 'Customer', 'Payments', 0, 'open'],
  ['Cannot change my opening hours', 'The page saves, but the old hours come back.', 'Business', 'Account', 0, 'open'],
  ['Booked the wrong day', 'Can I move it without paying the cancellation fee?', 'Customer', 'Bookings', -1, 'open'],
  ['How do I add a second location?', 'We are opening in Mueller next month.', 'Business', 'Account', -1, 'waiting'],
  ['Double booking at 2:30 PM', 'Two customers came for the same time.', 'Business', 'Bookings', -2, 'open'],
  ['Remove my old phone number', 'It still shows on my booking confirmations.', 'Customer', 'Account', -3, 'solved'],
  ['Charged twice for one visit', 'Both charges have the same date.', 'Customer', 'Payments', -4, 'waiting'],
  ['Photos look blurry', 'They are sharp on my computer.', 'Business', 'Profile', -6, 'solved'],
].map(([subject, message, who, topic, from, status], index) => ({ id: `T-${1208 - index}`, subject: String(subject), message: String(message), author: person(index * 9 + 4), who: String(who), topic: String(topic), from: Number(from), status: String(status) }));

// Reports: bookings of the last 30 days, split by category and by business.
export const totalBookings = Number(metrics(30).bookings.value.replace(/\D/g, ''));
const shares = [21, 19, 14, 9, 6, 12, 5, 8, 6];
const split = categories.map(({ name }, index) => ({ name, count: Math.round((totalBookings * shares[index]) / 100) }));
split[0].count += totalBookings - split.reduce((sum, { count }) => sum + count, 0);
export const byCategory = split.sort((one, two) => two.count - one.count);

const booked = [64, 58, 51, 47, 40, 33, 44, 37, 29];
export const topBusinesses = listed
  .map((business, index) => ({ business, bookings: booked[index] }))
  .sort((one, two) => two.bookings - one.bookings);
