// Every photo of a business, in order: the three at the top of its page, then the rest of its gallery.
// The first three are public/images/business/<slug>-1.webp to -3.webp, the others public/images/gallery/<slug>-4.webp and on.
// Each one also has a small copy in public/images/gallery/small, for the row of thumbnails and the dashboard.
import { profiles } from './profiles';

export interface Photo { src: string; thumb: string; alt: string; width: number; height: number }

// Sizes of the three photos at the top of each page.
const firstSizes: Record<string, [number, number][]> = {
  'sunday-studio': [[1254, 836], [720, 480], [627, 388]],
  'luma-wellness': [[1412, 941], [720, 480], [720, 480]],
  'eastside-barber': [[1412, 941], [720, 480], [820, 547]],
  'polished-studio': [[1500, 1000], [720, 480], [820, 547]],
  'glow-house': [[1500, 1000], [720, 480], [820, 547]],
  'form-and-flow': [[1086, 724], [820, 547], [720, 480]],
  'marlow-hair': [[1500, 1000], [820, 547], [820, 547]],
  'cedar-street-barbers': [[1500, 1000], [820, 547], [820, 547]],
  'common-ground-yoga': [[1500, 1000], [720, 480], [720, 480]],
};

// Free stand-ins until the businesses send their own photos. All are CC0 (free to use, no credit needed);
// `from` is the page each one came from, so they are easy to find and replace.
const gallery: Record<string, { alt: string; width: number; height: number; from: string }[]> = {
  'sunday-studio': [
    { alt: "Stylist cutting a client's hair with scissors and a comb", width: 1024, height: 683, from: 'https://www.rawpixel.com/image/5924894/photo-image-public-domain-person-woman' },
  ],
  'luma-wellness': [
    { alt: "Wooden sauna with a stone heater and benches", width: 1280, height: 963, from: 'https://wordpress.org/photos/photo/2826540ee8/' },
    { alt: "Stone reception desk in a calm lobby", width: 1280, height: 960, from: 'https://wordpress.org/photos/photo/8276af48d0/' },
    { alt: "Quiet lounge with soft chairs", width: 1280, height: 960, from: 'https://wordpress.org/photos/photo/5976af49ca/' },
    { alt: "Two candles glowing in glass holders", width: 1280, height: 853, from: 'https://wordpress.org/photos/photo/718636f685/' },
  ],
  'eastside-barber': [
    { alt: "Barbers cutting hair at a row of busy chairs", width: 1024, height: 681, from: 'https://www.rawpixel.com/image/9658306/image-people-public-domain-kids' },
    { alt: "Barber shaping a beard line with a straight razor", width: 960, height: 640, from: 'https://stocksnap.io/photo/barber-razor-06HGN8LMUX' },
    { alt: "Shaving brush in a bowl beside razors and clipper guards", width: 960, height: 640, from: 'https://stocksnap.io/photo/barbershop-brush-GZP9ZEQPFL' },
    { alt: "Scissors and combs hanging on a wooden wall", width: 960, height: 640, from: 'https://stocksnap.io/photo/barbershop-scissors-R9YRHH2JQY' },
    { alt: "Barber pole on a teal wall", width: 1024, height: 576, from: 'https://www.rawpixel.com/image/3285700/free-photo-image-barber-barbershop-wall-building-background' },
    { alt: "Scissors, combs, clippers and brushes laid out on the counter", width: 1280, height: 853, from: 'https://wordpress.org/photos/photo/27966437d7/' },
  ],
  'polished-studio': [
    { alt: "Nail tech in pink gloves painting a nail design", width: 1024, height: 683, from: 'https://www.rawpixel.com/image/5926347/photo-image-public-domain-hand-pink' },
    { alt: "Painting nails with dark polish", width: 1024, height: 681, from: 'https://www.rawpixel.com/image/6036048/photo-image-public-domain-hand-person' },
    { alt: "Manicure table with a red towel, polish and files", width: 1024, height: 683, from: 'https://www.rawpixel.com/image/5920430/photo-image-background-design-public-domain' },
    { alt: "Row of nail polish bottles in reds, pinks and nudes", width: 1024, height: 683, from: 'https://www.rawpixel.com/image/5906601/photo-image-public-domain-art-pink' },
    { alt: "Fresh red nails drying beside a nail lamp", width: 1024, height: 683, from: 'https://www.rawpixel.com/image/5920395/photo-image-background-public-domain-woman' },
  ],
  'glow-house': [
    { alt: "Makeup and skincare brushes in a holder", width: 1280, height: 936, from: 'https://wordpress.org/photos/photo/3865bfd4dd/' },
  ],
  'form-and-flow': [
    { alt: "Weight machine and treadmill by tall windows", width: 1280, height: 960, from: 'https://wordpress.org/photos/photo/274649227f/' },
    { alt: "Row of cross trainers and treadmills", width: 1280, height: 960, from: 'https://wordpress.org/photos/photo/21764768aa/' },
    { alt: "Dumbbell rack, benches and a cable machine", width: 1280, height: 960, from: 'https://wordpress.org/photos/photo/79649227c6/' },
  ],
  'marlow-hair': [
  ],
  'cedar-street-barbers': [
    { alt: "Barber cutting a client's hair in front of the mirror", width: 1280, height: 853, from: 'https://commons.wikimedia.org/w/index.php?curid=116532149' },
    { alt: "Barber trimming a fade with clippers", width: 1280, height: 853, from: 'https://commons.wikimedia.org/w/index.php?curid=115925841' },
    { alt: "Barber cutting hair with scissors and a comb", width: 1280, height: 853, from: 'https://commons.wikimedia.org/w/index.php?curid=114584667' },
    { alt: "Client watching a beard trim in the mirror", width: 1280, height: 853, from: 'https://commons.wikimedia.org/w/index.php?curid=116532150' },
    { alt: "Barber combing a client's hair before the cut", width: 1280, height: 853, from: 'https://commons.wikimedia.org/w/index.php?curid=114584678' },
    { alt: "Tray of scissors and thinning shears", width: 1280, height: 853, from: 'https://commons.wikimedia.org/w/index.php?curid=114584659' },
  ],
  'common-ground-yoga': [
    { alt: "Student resting in child's pose on a pink mat", width: 1024, height: 683, from: 'https://www.rawpixel.com/image/5928379/photo-image-public-domain-pink-black' },
    { alt: "Student holding a pigeon pose stretch", width: 1024, height: 683, from: 'https://www.rawpixel.com/image/5928390/photo-image-public-domain-pink-black' },
    { alt: "Seated forward fold on a wooden floor", width: 1024, height: 684, from: 'https://www.rawpixel.com/image/5921904/photo-image-public-domain-shape-hand' },
    { alt: "Student moving through a low lunge on a pink mat", width: 1024, height: 683, from: 'https://www.rawpixel.com/image/5928384/photo-image-public-domain-pink-black' },
    { alt: "Seated meditation outdoors at sunrise", width: 1024, height: 683, from: 'https://www.rawpixel.com/image/5912948/photo-image-light-public-domain-nature' },
    { alt: "Reverse prayer pose on a rooftop", width: 1024, height: 683, from: 'https://www.rawpixel.com/image/5928380/photo-image-public-domain-pink-person' },
  ],
};

export const photosOf = (slug: string): Photo[] => [
  ...profiles[slug].photos.map((alt, index) => {
    const [width, height] = firstSizes[slug][index];
    return { src: `/images/business/${slug}-${index + 1}.webp`, thumb: `/images/gallery/small/${slug}-${index + 1}.webp`, alt, width, height };
  }),
  ...gallery[slug].map(({ alt, width, height }, index) => ({ src: `/images/gallery/${slug}-${index + 4}.webp`, thumb: `/images/gallery/small/${slug}-${index + 4}.webp`, alt, width, height })),
];
