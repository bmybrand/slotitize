// What only the page of a business shows. The photos are public/images/business/<slug>-1.webp to -3.webp, the first one is the large one.
// All of it is sample content: replace the texts, people, reviews and photos with those of the real businesses.
interface Profile {
  about: string;
  amenities: string[];
  team: { name: string; role: string; rating: string }[];
  review: { text: string; name: string };
  photos: string[]; // what each photo shows, for people who can't see it
}

export const profiles: Record<string, Profile> = {
  'sunday-studio': {
    about: 'A welcoming East Austin studio known for thoughtful consultations, modern cuts and effortless styling. Every appointment is tailored to your hair, routine and personal style.',
    amenities: ['Free parking', 'Wheelchair accessible', 'Instant confirmation', 'Women-owned'],
    team: [{ name: 'Jessica M.', role: 'Senior stylist', rating: '4.9' }, { name: 'Amanda R.', role: 'Color specialist', rating: '4.8' }],
    review: { text: 'The consultation was thoughtful, the studio was beautiful and my cut was exactly what I wanted.', name: 'Sarah B.' },
    photos: ['The Sunday Studio, a bright salon with plants and tan leather chairs', 'A stylist working on a customer’s hair', 'Shelves of hair products and fresh flowers by the mirror'],
  },
  'luma-wellness': {
    about: 'Quiet rooms and unhurried sessions just off South Congress. Tell your therapist what hurts or what you need, and they plan the whole hour around it.',
    amenities: ['Private treatment rooms', 'Showers and lockers', 'Instant confirmation', 'Evening appointments'],
    team: [{ name: 'Elena V.', role: 'Massage therapist', rating: '4.9' }, { name: 'Grace T.', role: 'Deep tissue specialist', rating: '4.9' }],
    review: { text: 'I walked in with a stiff neck and left feeling like I had slept for a week. The room, the music, all of it was calm.', name: 'Daniel K.' },
    photos: ['A therapist giving a back massage in a candlelit room', 'A shoulder massage with a therapist', 'Towels, stones and an orchid by a candle'],
  },
  'eastside-barber': {
    about: 'A neighborhood barbershop for classic cuts, sharp fades and careful beard work. Appointments run on time, so you are in the chair when you booked to be.',
    amenities: ['Walk-ins welcome', 'Free Wi-Fi', 'Instant confirmation', 'Card and cash accepted'],
    team: [{ name: 'Marco D.', role: 'Owner and barber', rating: '4.9' }, { name: 'Theo S.', role: 'Fade specialist', rating: '4.8' }],
    review: { text: 'Best fade I have had in Austin, and I was out in exactly forty-five minutes. Booking took less than a minute.', name: 'Chris W.' },
    photos: ['A barber trimming a customer’s beard', 'Leather barber chairs in a sunlit shop', 'A barber cutting hair with clippers'],
  },
  'polished-studio': {
    about: 'Careful manicures and pedicures in the heart of Downtown. Every set of tools is cleaned and sealed between customers, and nobody rushes you out of the chair.',
    amenities: ['Sterilized tools', 'Wheelchair accessible', 'Instant confirmation', 'Vegan polish available'],
    team: [{ name: 'Nina P.', role: 'Nail artist', rating: '4.9' }, { name: 'Lucy H.', role: 'Manicurist', rating: '4.8' }],
    review: { text: 'My gel set still looked new after two weeks. Nina took her time and the studio is spotless.', name: 'Olivia M.' },
    photos: ['A manicure in progress at a nail desk', 'A nail artist painting a customer’s nails', 'Dark red polish being applied'],
  },
  'glow-house': {
    about: 'Facials and skincare chosen after a short look at your skin, never from a script. You leave with simple advice on what to do at home, and what to skip.',
    amenities: ['Skin check included', 'Fragrance-free products', 'Instant confirmation', 'Free parking'],
    team: [{ name: 'Maya L.', role: 'Skincare specialist', rating: '4.9' }, { name: 'Rosa C.', role: 'Makeup and lashes', rating: '4.9' }],
    review: { text: 'They explained every step and did not try to sell me ten products. My skin has not looked this good in years.', name: 'Hannah J.' },
    photos: ['A face mask being brushed on during a facial', 'A makeup artist finishing a customer’s look', 'A hydrating face mask treatment'],
  },
  'form-and-flow': {
    about: 'Private coaching in a calm, uncrowded gym. Whether it is your first time lifting or you are training for a race, sessions are planned for you and adjusted every week.',
    amenities: ['Private gym floor', 'Showers and lockers', 'Instant confirmation', 'All fitness levels'],
    team: [{ name: 'Andre B.', role: 'Head coach', rating: '4.8' }, { name: 'Kim N.', role: 'Mobility coach', rating: '4.7' }],
    review: { text: 'Andre fixed my form in the first session. No shouting, no pressure, just a clear plan that works.', name: 'Priya S.' },
    photos: ['A man training on a rowing machine', 'A row of dumbbells on the gym floor', 'A woman running on a treadmill by tall windows'],
  },
  'marlow-hair': {
    about: 'A light-filled salon on South Lamar for cuts and color that grow out well. New to color? Start with a free consultation before you book the full appointment.',
    amenities: ['Free color consultation', 'Wheelchair accessible', 'Instant confirmation', 'Free Wi-Fi'],
    team: [{ name: 'Paige M.', role: 'Owner and stylist', rating: '4.9' }, { name: 'Holly R.', role: 'Color specialist', rating: '4.8' }, { name: 'Tess A.', role: 'Stylist', rating: '4.8' }],
    review: { text: 'The whole team is so much fun. My balayage is the best I have had, and it still looks great months later.', name: 'Megan F.' },
    photos: ['A stylist blow-drying a customer’s hair by a bright window', 'A stylist washing a customer’s hair', 'The three stylists of Marlow Hair'],
  },
  'cedar-street-barbers': {
    about: 'Brick walls, three old chairs and barbers who like to take their time. Come for a scissor cut or a hot towel shave, and stay for the conversation.',
    amenities: ['Free parking', 'Open late', 'Instant confirmation', 'Kids welcome'],
    team: [{ name: 'Walt G.', role: 'Master barber', rating: '4.9' }, { name: 'Jonah E.', role: 'Barber', rating: '4.9' }],
    review: { text: 'A proper barbershop. The hot towel shave is worth the trip on its own, and my son finally enjoys getting a haircut.', name: 'Luis A.' },
    photos: ['Three barber chairs in front of brick walls and mirrors', 'A barber cutting a customer’s hair', 'A barber finishing a textured cut'],
  },
  'common-ground-yoga': {
    about: 'Small classes for every level in a warm, quiet studio. Mats and blocks are here for you, so all you need to bring is a bottle of water.',
    amenities: ['Mats and blocks provided', 'Beginners welcome', 'Instant confirmation', 'Showers available'],
    team: [{ name: 'Leah W.', role: 'Yoga teacher', rating: '4.9' }, { name: 'Omar F.', role: 'Pilates teacher', rating: '4.8' }],
    review: { text: 'I was nervous as a complete beginner, but the class was small and friendly. Now I go twice a week.', name: 'Emily R.' },
    photos: ['A teacher holding a backbend in the studio', 'The sunlit yoga studio with mats laid out', 'A morning class stretching together'],
  },
};
