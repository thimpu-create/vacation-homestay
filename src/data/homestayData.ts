export interface ContactLine {
  id: string;
  label: string;
  display: string;
  telHref: string;
  waDigits: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  width: number;
  height: number;
  category: 'bedrooms' | 'bathrooms' | 'exterior';
  title: string;
  caption: string;
  featured?: boolean;
}

export interface RoomHighlight {
  id: string;
  name: string;
  tag: string;
  image: string;
  width: number;
  height: number;
  summary: string;
  amenities: string[];
}

export interface Attraction {
  id: string;
  name: string;
  subtitle: string;
  distance: string;
  driveTime: string;
  bestWindow: string;
  description: string;
  tip: string;
  badge: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  imageAlt: string;
  imageCredit: string;
}

export const HOMESTAY_INFO = {
  name: 'Vacation Homestay',
  tagline: 'Your Quiet Highland Base on NH 627',
  addressLine1: 'Dimahading, Umrangso',
  addressLine2: 'Dima Hasao, Assam — PIN 788931',
  highway: 'Right along National Highway 627',
  landmark: 'Near Brothers Carwash & Presbyterian Church, Dimahading',
  checkIn: '12:00 PM onwards',
  checkOut: '11:00 AM',
  peakSeason: 'October – April',
  festivalNote: 'Amur Falcons (Oct–Nov) & Falcon Festival (Dec)',
  logoSrc: '/images/logo-vacation-homestay.jpeg',
  coordinates: '25.499158, 92.728017',
  mapsSearchUrl: 'https://www.google.com/maps/search/?api=1&query=25.499158,92.728017',
  whatsappBookingUrl:
    'https://wa.me/918638226952?text=Hello%20Vacation%20Homestay%20(Dimahading%2C%20Umrangso)!%20I%27d%20like%20to%20inquire%20about%20room%20availability.',
};

export const CONTACTS: ContactLine[] = [
  {
    id: 'primary',
    label: 'Primary Booking & WhatsApp',
    display: '+91 86382 26952',
    telHref: 'tel:+918638226952',
    waDigits: '918638226952',
  },
  {
    id: 'secondary',
    label: 'Host Desk & Directions',
    display: '+91 84720 91446',
    telHref: 'tel:+918472091446',
    waDigits: '918472091446',
  },
];

export const ROOMS: RoomHighlight[] = [
  {
    id: 'sunlit-arch-room',
    name: 'The Sunlit Arch Room',
    tag: 'Spacious Double · Natural Daylight',
    image: '/images/room-sunlit-arch.jpeg',
    width: 4032,
    height: 2268,
    summary:
      'High ceilings, veined dark marble-finish floors, and wide arched timber windows opening onto Umrangso’s green trees. Includes a solid-wood lounge bench and dressing unit.',
    amenities: [
      'Double bed with warm winter blankets',
      'Classic carved wooden sitting bench',
      'Tall dressing mirror & storage cabinet',
      'Ceiling fan & bright cross-ventilation',
    ],
  },
  {
    id: 'timber-platform-room',
    name: 'The Timber Platform Room',
    tag: 'Cozy Double · Private Entry',
    image: '/images/room-platform-bed.jpeg',
    width: 2268,
    height: 4032,
    summary:
      'A calm, well-lit bedroom with a low dark-wood platform double bed, traditional patterned throw, carved geometric wooden door, and full-length vanity mirror.',
    amenities: [
      'Low dark-wood platform double bed',
      'Handcrafted chevron timber door',
      'Separate dressing vanity & shelving',
      'Ideal for couples or solo road-trippers',
    ],
  },
  {
    id: 'modern-attached-baths',
    name: 'Clean Attached Western Baths',
    tag: 'Tiled & Ventilated · Hot Water Ready',
    image: '/images/bath-slate-shower.jpeg',
    width: 720,
    height: 1280,
    summary:
      'Step straight from your room into clean, spacious tiled bathrooms fitted with western commodes, overhead showers, ceramic basins, and high louvered ventilation windows.',
    amenities: [
      'Western WC with health faucet',
      'Overhead shower & ceramic washbasin',
      'Slate-blue & warm stone anti-skid tiles',
      'Bucket, mug & crisp natural light',
    ],
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'sunlit-arch',
    src: '/images/room-sunlit-arch.jpeg',
    width: 4032,
    height: 2268,
    category: 'bedrooms',
    title: 'Sunlit Arch Bedroom',
    caption: 'Wide timber-arched window, wooden settee, and double bed bathed in morning light.',
    featured: true,
  },
  {
    id: 'platform-bed',
    src: '/images/room-platform-bed.jpeg',
    width: 4032,
    height: 2268,
    category: 'bedrooms',
    title: 'Timber Platform Room',
    caption: 'Dark-wood platform bed with patterned throw, floral drapes, and carved wooden door.',
  },
  {
    id: 'bench-mirror',
    src: '/images/room-bench-mirror.jpeg',
    width: 4032,
    height: 2268,
    category: 'bedrooms',
    title: 'Lounge Bench & Vanity Corner',
    caption: 'Generous floor space with polished dark stone tiles and wooden seating.',
  },
  {
    id: 'vanity-entry',
    src: '/images/room-vanity-entry.jpeg',
    width: 2268,
    height: 4032,
    category: 'bedrooms',
    title: 'Room Entrance & Dressing Mirror',
    caption: 'Private room entry featuring a wooden dressing console and tall mirror.',
  },
  {
    id: 'bath-slate',
    src: '/images/bath-slate-shower.jpeg',
    width: 720,
    height: 1280,
    category: 'bathrooms',
    title: 'Slate-Blue Attached Bath',
    caption: 'Overhead rain shower, ceramic basin, western commode, and louvered skylight window.',
  },
  {
    id: 'bath-warm',
    src: '/images/bath-warm-stone.jpeg',
    width: 2268,
    height: 4032,
    category: 'bathrooms',
    title: 'Warm Stone Tile Bathroom',
    caption: 'Spacious attached western bathroom with patterned wall tiles and dark flooring.',
  },
  {
    id: 'exterior-roadside',
    src: '/images/exterior-roadside.jpeg',
    width: 4032,
    height: 2268,
    category: 'exterior',
    title: 'NH 627 Roadside Frontage',
    caption: 'Direct paved highway access in Dimahading surrounded by trees and bamboo fencing.',
  },
  {
    id: 'exterior-facade',
    src: '/images/exterior-facade.jpeg',
    width: 4032,
    height: 2268,
    category: 'exterior',
    title: 'Two-Storey Highland Home',
    caption: 'Whitewashed facade with classic arched wooden windows and rooftop shaded terrace.',
  },
];

export const ATTRACTIONS: Attraction[] = [
  {
    id: 'umrangso-lake',
    name: 'Umrangso Lake & Kopili Reservoir',
    subtitle: 'Turquoise waters & hillock islets',
    distance: 'In Umrangso Town',
    driveTime: '~10–15 min drive',
    bestWindow: 'Sunrise & Golden Hour',
    badge: 'Lakeside Escape',
    image: '/images/explore/umrangso-lake.jpg',
    imageWidth: 1280,
    imageHeight: 960,
    imageAlt: 'Golden sunlight reflecting over Umrangso Lake and surrounding Dima Hasao hills',
    imageCredit: 'Wikimedia Commons · CC BY-SA 4.0',
    description:
      'Created by the Kopili Hydro Electric Project, this vast blue-green reservoir turns submerged hilltops into quiet emerald islands. Ideal for slow drives, photography, and lakeside breezes.',
    tip: 'Ask your hosts about morning viewpoints along the reservoir edge when mist hangs low over the water.',
  },
  {
    id: 'golf-falcon',
    name: 'Umrangso Golf Field & Falcon Grounds',
    subtitle: 'New Tumbung plateau & Amur Falcon roost',
    distance: '~5–8 km',
    driveTime: '~15 min drive',
    bestWindow: 'Oct–Nov (Birds) · Dec (Festival)',
    badge: 'Signature Event',
    image: '/images/explore/amur-falcon.jpg',
    imageWidth: 1280,
    imageHeight: 836,
    imageAlt: 'Migratory Amur Falcon with wings outstretched on a forest branch',
    imageCredit: 'Wikimedia Commons · CC BY-SA 4.0',
    description:
      'An expansive, naturally manicured plateau rimmed by rolling Dima Hasao ridges. Each autumn thousands of migratory Amur Falcons pass through from Siberia to Africa, culminating in December’s Falcon Festival.',
    tip: 'Book early if you are visiting in December for live music, camping, and Dimasa cultural showcases at the Falcon Festival.',
  },
  {
    id: 'panimur',
    name: 'Panimur Waterfall',
    subtitle: 'The "Mini Niagara of Assam"',
    distance: '~35–40 km',
    driveTime: '~1 hr 15 min via Lanka road',
    bestWindow: 'Oct – Mar (Clear flow)',
    badge: 'Day Trip Icon',
    image: '/images/explore/panimur-waterfall.jpg',
    imageWidth: 1280,
    imageHeight: 837,
    imageAlt: 'Kopili River cascading over stepped rocks at Panimur Waterfall in Dima Hasao',
    imageCredit: 'Wikimedia Commons · CC BY 4.0',
    description:
      'The Kopili River drops dramatically across a broad shelf of sculpted rock, sending up mist and thunderous spray. One of Assam’s most photogenic natural wonders.',
    tip: 'Pair Panimur with a half-day road trip — the drive along NH 627 from Dimahading makes it an effortless morning-to-afternoon circuit.',
  },
  {
    id: 'miyungma',
    name: 'Miyungma Daogah & Forest Trails',
    subtitle: 'Hidden jungle cascades & caves',
    distance: 'Surrounding Hill Belt',
    driveTime: 'Local guided excursion',
    bestWindow: 'Post-Monsoon (Oct–Feb)',
    badge: 'Offbeat Trail',
    image: '/images/explore/forest-trail-bridge.jpg',
    imageWidth: 1280,
    imageHeight: 719,
    imageAlt: 'Lush green rainforest canopy and suspension trail bridge in the Assam hills',
    imageCredit: 'Wikimedia Commons · CC BY-SA 3.0',
    description:
      'Beyond the well-known lake lie rocky forest trails, small cascading falls like Miyungma Daogah and Hmaram, and serene bamboo valleys.',
    tip: 'Check road conditions and local guides with your homestay hosts before heading into deeper forest trails.',
  },
];
