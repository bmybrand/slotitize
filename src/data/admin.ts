// Sample figures for the admin dashboard: one number per day, the last one is today.
export const daily = {
  bookings: [41, 47, 50, 45, 41, 38, 38, 45, 51, 53, 46, 43, 39, 45, 50, 49, 58, 55, 49, 46, 45, 49, 58, 56, 54, 50, 46, 50, 56, 63],
  value: [1075, 1258, 1307, 1209, 1064, 955, 1078, 1276, 1411, 1435, 1164, 1072, 980, 1090, 1367, 1259, 1606, 1410, 1381, 1274, 1075, 1217, 1623, 1456, 1528, 1284, 1114, 1336, 1534, 1582],
};
export type Series = keyof typeof daily;

// Totals of the 30 days before those above, and how the two running totals grew.
const before = { bookings: 1264, value: 32313 };
const growth = { businesses: { 7: 1.6, 30: 8.5 }, customers: { 7: 2.9, 30: 12.6 } };

export type Period = 7 | 30;
const sum = (values: number[]) => values.reduce((total, value) => total + value, 0);
const percent = (value: number) => `${value < 0 ? '-' : '+'}${Math.abs(value).toFixed(1)}%`;

export const format = {
  bookings: (value: number) => value.toLocaleString('en-US'),
  value: (value: number) => `$${value.toLocaleString('en-US')}`,
};

export const metrics = (period: Period) => {
  const change = (series: Series) => {
    const total = sum(daily[series].slice(-period));
    const previous = period === 30 ? before[series] : sum(daily[series].slice(-2 * period, -period));
    return { value: format[series](total), growth: percent((total / previous - 1) * 100) };
  };
  return {
    businesses: { value: '128', growth: percent(growth.businesses[period]) },
    customers: { value: '2,840', growth: percent(growth.customers[period]) },
    bookings: change('bookings'),
    value: change('value'),
  };
};

export const onboarding = [
  { label: 'Active', count: 98 },
  { label: 'Pending approval', count: 18 },
  { label: 'Requires action', count: 12 },
];

// A business gets its page, and a slug, once it is approved.
export const registrations = [
  { name: 'Riverside Nail Bar', category: 'Nail Services', location: 'Riverside', from: -1, status: 'Pending approval', action: 'Review' },
  { name: 'Glow House', slug: 'glow-house', category: 'Beauty', location: 'Central Austin', from: -2, status: 'Active', action: 'View' },
  { name: 'Cedar Street Barbers', slug: 'cedar-street-barbers', category: 'Barbers', location: 'Zilker', from: -3, status: 'Active', action: 'View' },
  { name: 'Still Water Massage', category: 'Massage', location: 'Clarksville', from: -4, status: 'Pending approval', action: 'Review' },
  { name: 'Fresh Start Pilates', category: 'Yoga & Pilates', location: 'The Domain', from: -5, status: 'Requires action', action: 'Resolve' },
];
