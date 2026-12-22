// The menus, accounts and notifications of the three dashboards.
interface Workspace {
  home: string;
  title: string;
  items: [label: string, icon: string, address: string, shortName?: string][]; // the short name is for the phone bar
  settings: string;
  account: [initials: string, name: string, detail: string];
  topbar: [initials: string, name: string]; // the account shown in the top bar (the business one differs from the sidebar account in the design)
  search: [label: string, address: string]; // where a search goes on pages without a list
  notes: [title: string, detail: string][];
}

export const workspaces = {
  business: {
    home: '/dashboard',
    title: 'Business workspace',
    items: [
      ['Overview', 'grid', '/dashboard'], ['Calendar', 'calendar', '/dashboard/calendar'], ['Bookings', 'bookings', '/dashboard/bookings'], ['Services', 'briefcase', '/dashboard/services'],
      ['Availability', 'clock', '/dashboard/availability'], ['Business Profile', 'building', '/dashboard/profile'], ['Integrations', 'plug', '/dashboard/integrations'], ['Help & Support', 'help', '/dashboard/help'], ['Settings', 'settings', '/dashboard/settings'],
    ],
    settings: '/dashboard/settings',
    account: ['SS', 'The Sunday Studio', 'Business account'],
    topbar: ['JD', 'Business owner'],
    search: ['Search bookings, services...', '/dashboard/bookings'],
    notes: [['New booking', 'Daniel K., Color Refresh at 4:00 PM today'], ['Slot filled', 'Priya N. took your 11:15 AM opening'], ['New review', 'Sarah B. left 5 stars']],
  },
  customer: {
    home: '/customer-dashboard',
    title: 'My account',
    items: [
      ['Overview', 'grid', '/customer-dashboard'], ['My Bookings', 'bookings', '/customer-dashboard/bookings', 'Bookings'], ['Saved Businesses', 'heart', '/customer-dashboard/saved', 'Saved'], ['Payment History', 'card', '/customer-dashboard/payments', 'Payments'],
      ['My Reviews', 'star', '/customer-dashboard/reviews'], ['My Profile', 'user', '/customer-dashboard/profile'], ['Help & Support', 'help', '/customer-dashboard/help'], ['Settings', 'settings', '/customer-dashboard/settings'],
    ],
    settings: '/customer-dashboard/settings',
    account: ['SB', 'Sarah Bennett', 'Customer account'],
    topbar: ['SB', 'Sarah Bennett'],
    search: ['Search bookings, services...', '/customer-dashboard/bookings'],
    notes: [['Booking confirmed', 'Signature Haircut & Styling at The Sunday Studio'], ['How was your visit?', 'Leave a review for Luma Wellness']],
  },
  admin: {
    home: '/admin-dashboard',
    title: 'Admin portal',
    items: [
      ['Overview', 'grid', '/admin-dashboard'], ['Businesses', 'building', '/admin-dashboard/businesses'], ['Customers', 'user', '/admin-dashboard/customers'], ['Bookings', 'calendar', '/admin-dashboard/bookings'], ['Payment', 'card', '/admin-dashboard/payments'],
      ['Categories', 'tag', '/admin-dashboard/categories'], ['Reviews', 'star', '/admin-dashboard/reviews'], ['Reports', 'reports', '/admin-dashboard/reports'], ['Support', 'help', '/admin-dashboard/support'], ['Settings', 'settings', '/admin-dashboard/settings'],
    ],
    settings: '/admin-dashboard/settings',
    account: ['AU', 'Admin User', 'admin@slotitize.com'],
    topbar: ['AU', 'Admin User'],
    search: ['Search marketplace', '/admin-dashboard/businesses'],
    notes: [['New registration', 'Riverside Nail Bar is waiting for approval'], ['Reported review', 'A review was flagged by a customer']],
  },
} satisfies Record<string, Workspace>;

export type WorkspaceName = keyof typeof workspaces;
