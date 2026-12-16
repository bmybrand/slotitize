export const categories = [
  { name: 'Hair & Styling', slug: 'hair', image: '/images/hero/hair-extensions.jpg', description: 'Cuts, color, styling and treatments', icon: '/icons/scissors.svg' },
  { name: 'Barbers', slug: 'barbers', image: '/images/hero/barbershop.jpg', description: 'Cuts, fades, beard care and grooming', icon: '/icons/scissors.svg' },
  { name: 'Nail Services', slug: 'nails', image: '/images/hero/nails.jpg', description: 'Manicures, pedicures and nail art', icon: '/icons/nails.svg' },
  { name: 'Beauty', slug: 'beauty', image: '/images/hero/beauty.jpg', description: 'Makeup, brows, lashes and more', icon: '/icons/skincare.svg' },
  { name: 'Spa', slug: 'spa', image: '/images/hero/spa.jpg', description: 'Restorative treatments and spa days', icon: '/icons/massage.svg' },
  { name: 'Massage', slug: 'massage', image: '/images/hero/massage.jpg', description: 'Relaxation, deep tissue and sports massage', icon: '/icons/massage.svg' },
  { name: 'Wellness', slug: 'wellness', image: '/images/hero/wellness-studio.jpg', description: 'Holistic care for body and mind', icon: '/icons/skincare.svg' },
  { name: 'Fitness', slug: 'fitness', image: '/images/hero/fitness.jpg', description: 'Personal training and group sessions', icon: '/icons/dumbbell.svg' },
  { name: 'Yoga & Pilates', slug: 'yoga', image: '/images/hero/yoga.jpg', description: 'Classes for strength, balance and calm', icon: '/icons/booking.svg' },
];

export const businesses = [
  { name: 'The Sunday Studio', slug: 'sunday-studio', category: 'Hair Salon', location: 'East Austin, Austin, TX', distance: '1.2 mi', rating: '4.9', reviews: 128, image: '/images/business/sunday-studio.jpg', next: '10:30 AM', price: 'From $45', featured: true },
  { name: 'Luma Wellness', slug: 'luma-wellness', category: 'Massage & Spa', location: 'South Congress, Austin, TX', distance: '2.4 mi', rating: '4.9', reviews: 96, image: '/images/hero/spa.jpg', next: '10:30 AM', price: 'From $70', featured: true },
  { name: 'Eastside Barber Co.', slug: 'eastside-barber', category: 'Barbershop', location: 'East Austin, Austin, TX', distance: '1.8 mi', rating: '4.8', reviews: 214, image: '/images/hero/barbershop.jpg', next: '11:00 AM', price: 'From $32', featured: true },
  { name: 'Polished Studio', slug: 'polished-studio', category: 'Nail Studio', location: 'Downtown Austin, TX', distance: '0.8 mi', rating: '4.8', reviews: 84, image: '/images/hero/nails.jpg', next: '11:30 AM', price: 'From $38', featured: false },
  { name: 'Glow House', slug: 'glow-house', category: 'Facial & Skincare', location: 'Central Austin, TX', distance: '3.1 mi', rating: '4.9', reviews: 73, image: '/images/hero/beauty.jpg', next: '12:00 PM', price: 'From $65', featured: false },
  { name: 'Form & Flow', slug: 'form-and-flow', category: 'Personal Training', location: 'North Austin, TX', distance: '4.2 mi', rating: '4.7', reviews: 61, image: '/images/hero/fitness.jpg', next: '2:30 PM', price: 'From $50', featured: false },
];

export const services = [
  { name: 'Signature Haircut & Styling', duration: '60 min', price: '$65', description: 'Consultation, precision cut, wash and finished style.' },
  { name: 'Color Refresh', duration: '90 min', price: '$95', description: 'Root touch-up or all-over gloss with a smooth blowout.' },
  { name: 'Blowout', duration: '45 min', price: '$45', description: 'Wash, blow-dry and a polished finish for any occasion.' },
  { name: 'Deep Conditioning Treatment', duration: '30 min', price: '$35', description: 'Targeted hydration and repair, finished with a light style.' },
];

export const timeGroups = [
  { label: 'Morning', slots: ['9:00 AM', '9:45 AM', '10:30 AM', '11:15 AM'] },
  { label: 'Afternoon', slots: ['12:00 PM', '1:30 PM', '2:30 PM', '3:15 PM', '4:00 PM'] },
  { label: 'Evening', slots: ['5:00 PM', '5:45 PM', '6:30 PM'] },
];
