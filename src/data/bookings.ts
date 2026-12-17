// Sample bookings of The Sunday Studio, counted from today. Overview, Bookings and Calendar all read them from here.
import { findBusiness } from './marketplace';

export const studio = findBusiness('sunday-studio');
const [cut, color, blowout, treatment] = studio.services.map((service) => service.name);

export const today = [
  { time: '9:00 AM', status: 'confirmed', title: 'Jessica M.', service: cut, duration: '60 min' },
  { time: '10:30 AM', status: 'available', title: 'Available slot', service: 'Open for booking', duration: '45 min' },
  { time: '11:15 AM', status: 'confirmed', title: 'Priya N.', service: blowout, duration: '45 min' },
  { time: '12:00 PM', status: 'available', title: 'Available slot', service: 'Open for booking', duration: '60 min' },
  { time: '1:00 PM', status: 'blocked', title: 'Lunch break', service: 'Blocked time', duration: '60 min' },
  { time: '2:00 PM', status: 'confirmed', title: 'Amanda R.', service: treatment, duration: '30 min' },
  { time: '2:30 PM', status: 'available', title: 'Available slot', service: 'Open for booking', duration: '45 min' },
  { time: '3:15 PM', status: 'confirmed', title: 'Sarah L.', service: blowout, duration: '45 min' },
  { time: '4:00 PM', status: 'confirmed', title: 'Daniel K.', service: color, duration: '90 min' },
] as const;

export type BookingStatus = 'confirmed' | 'completed' | 'cancelled';
export interface Booking { id: string; customer: string; visits: number; service: string; from: number; time: string; status: BookingStatus }

const customers = ['Maya T.', 'Olivia P.', 'Chloe W.', 'Nina S.', 'Grace H.', 'Hannah F.', 'Ruth A.', 'Isabel C.', 'Leah B.', 'Tara V.', 'Zoe K.', 'Megan D.', 'Ella J.', 'Carmen O.', 'Noah R.', 'Lucy G.', 'Amy Z.', 'Diana M.', 'Kate E.', 'Paula N.', 'Wendy L.', 'Jade Y.', 'Rosa I.'];
const morning = [['9:00 AM', cut], ['10:30 AM', color], ['1:30 PM', blowout], ['2:30 PM', cut], ['4:00 PM', treatment]];
const midday = [['9:45 AM', blowout], ['11:15 AM', cut], ['1:30 PM', color], ['3:15 PM', cut]];
const late = [['10:30 AM', cut], ['12:00 PM', treatment], ['1:30 PM', blowout], ['2:30 PM', color], ['4:00 PM', cut]];
const withSarah = [['9:45 AM', blowout], ['11:15 AM', cut], ['2:30 PM', cut], ['4:00 PM', treatment]];
const days: [from: number, plan: string[][]][] = [
  [-7, morning], [-6, midday], [-5, late], [-4, morning], [-3, midday], [-2, late], [-1, morning],
  [1, morning], [2, withSarah], [3, midday], [4, morning.slice(0, 3)], [5, late.slice(0, 2)], [7, midday.slice(1, 2)],
];

const others = days.flatMap(([from, plan]) => plan.map(([time, service]) => ({ from, time, service })))
  .map((booking, index): Booking => ({
    ...booking,
    id: `SLT-${204700 + index}`,
    customer: booking.from === 2 && booking.time === '2:30 PM' ? 'Sarah B.' : customers[index % customers.length],
    visits: 1 + ((index * 5) % 8),
    status: booking.from > 0 ? 'confirmed' : index === 12 ? 'cancelled' : 'completed',
  }));
const booked = today.filter((item) => item.status === 'confirmed').map((item, index): Booking => (
  { id: `SLT-${204760 + index}`, customer: item.title, visits: 2 + index, service: item.service, from: 0, time: item.time, status: 'confirmed' }
));

// The next one first, then the past ones from the newest to the oldest.
export const bookings = [...booked, ...others.filter((item) => item.from > 0), ...others.filter((item) => item.from < 0).reverse()];
export const bookingCount = (status: BookingStatus) => bookings.filter((booking) => booking.status === status).length;
