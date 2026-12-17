// Sample visits of the customer account, counted from today. Bookings, payments and reviews all read them from here.
import { findBusiness, findService } from './marketplace';

const list = [
  { slug: 'sunday-studio', service: 'Signature Haircut & Styling', from: 2, time: '2:30 PM' },
  { slug: 'polished-studio', service: 'Gel Manicure', from: 5, time: '1:30 PM' },
  { slug: 'luma-wellness', service: 'Relaxation Massage', from: -6, time: '4:00 PM' },
  { slug: 'common-ground-yoga', service: 'Morning Flow Class', from: -11, time: '9:00 AM' },
  { slug: 'glow-house', service: 'Signature Facial', from: -24, time: '2:30 PM' },
  { slug: 'marlow-hair', service: 'Gloss Treatment', from: -38, time: '1:30 PM' },
  { slug: 'polished-studio', service: 'Classic Manicure', from: -52, time: '11:15 AM' },
  { slug: 'form-and-flow', service: 'First Session & Plan', from: -67, time: '5:45 PM' },
  { slug: 'sunday-studio', service: 'Blowout', from: -85, time: '10:30 AM' },
  { slug: 'luma-wellness', service: 'Deep Tissue Massage', from: -103, time: '1:30 PM' },
];

export const visits = list.map((visit, index) => ({ ...visit, id: `SLT-${204816 - index * 37}` }));
export type Visit = (typeof visits)[number];
export const upcoming = visits.filter((visit) => visit.from >= 0);
export const past = visits.filter((visit) => visit.from < 0);

// The last visit to each business, the newest first.
export const lastVisits = past.filter((visit, index) => past.findIndex((other) => other.slug === visit.slug) === index);

export interface Review { slug: string; stars: number; text: string }
export const sampleReviews: Review[] = [{ slug: 'common-ground-yoga', stars: 4, text: 'Good class and a kind teacher. The room gets full, so come early.' }];
export const waitingFor = (reviews: Review[]) => lastVisits.filter((visit) => !reviews.some((review) => review.slug === visit.slug)).slice(0, 3);

export const payments = past.map((visit, index) => {
  const business = findBusiness(visit.slug);
  return { ...visit, business, price: findService(business, visit.service).price, method: index % 3 === 1 ? 'Paid at the appointment' : 'Visa ending 4242' };
});

export const visitStatus = {
  confirmed: { label: 'Confirmed' },
  completed: { label: 'Completed', tone: 'ok' },
  cancelled: { label: 'Cancelled', tone: 'off' },
  moved: { label: 'Rescheduled', tone: 'off' },
};
