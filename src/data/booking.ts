// What is being booked, kept for this visit while the customer moves through the booking pages.
import { dayFromNow } from './dates';
import { findBusiness, findService, pageUrl } from './marketplace';
import { changeStatus, load, save } from './store';

const KEY = 'slotitize-booking';
interface Choice { business: string; service: string; date: string; time: string; moves?: string }
export interface Booked { id: string; business: string; service: string; date: string; time: string }

const saved = (): Partial<Choice> => {
  try { return JSON.parse(sessionStorage.getItem(KEY) ?? '{}'); } catch { return {}; }
};

export const saveBooking = (choice: Choice) => {
  try { sessionStorage.setItem(KEY, JSON.stringify(choice)); } catch { /* Storage is blocked: the next pages show the sample booking. */ }
};

export const bookedVisits = () => load<Booked[]>('booked', []);

/** Adds the booking to the customer's dashboard. When it moves an earlier booking, that one is marked as rescheduled. */
export const confirmBooking = (choice: Partial<Choice>) => {
  const business = findBusiness(choice.business);
  const booking = { business: business.slug, service: findService(business, choice.service).name, date: choice.date ?? new Date().toISOString(), time: choice.time ?? business.next };
  save('booked', [...bookedVisits(), { ...booking, id: `new-${Date.now()}` }]);
  if (choice.moves) changeStatus('visits', choice.moves, 'moved');
  saveBooking(booking);
};

/** The choice in the address (?business=&service=&time=&day=) on top of the saved one. Another business starts a new booking. */
export const currentChoice = (): Partial<Choice> => {
  const params = new URLSearchParams(window.location.search);
  const asked: Partial<Choice> = {};
  for (const key of ['business', 'service', 'time', 'moves'] as const) {
    const value = params.get(key);
    if (value) asked[key] = value;
  }
  const day = params.get('day') ?? '';
  if (/^-?\d{1,3}$/.test(day)) asked.date = dayFromNow(Number(day)).toISOString();
  const before = saved();
  if (asked.business) delete before.moves;
  return asked.business && asked.business !== before.business ? asked : { ...before, ...asked };
};

const longDay = (date: Date) => date.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });

/** Write the choice into the elements marked data-booking="business", "service" and so on. They stay hidden until then, see pages.css. */
export const showBooking = (choice: Partial<Choice>) => {
  const business = findBusiness(choice.business);
  const service = findService(business, choice.service);
  const fields: Record<string, string> = {
    business: business.name,
    location: business.location,
    service: service.name,
    duration: service.duration,
    price: service.price,
    date: longDay(choice.date ? new Date(choice.date) : new Date()),
    time: choice.time ?? business.next,
  };
  document.querySelectorAll<HTMLElement>('[data-booking]').forEach((element) => {
    const field = element.dataset.booking ?? '';
    if (field === 'photo') {
      element.style.backgroundImage = `url("${business.image}")`;
      element.style.backgroundPosition = business.focus;
    } else if (field === 'page') {
      element.setAttribute('href', pageUrl(business));
    } else if (field in fields) {
      element.textContent = fields[field];
    }
  });
  document.documentElement.classList.add('booking-ready');
};
