export interface HaircutCut {
  id: string;
  photoNumber: number;
  tag: string;
  title: string;
  description: string;
  image: string;
  objectPosition: string; // for perfect object-cover without cropping haircuts
  hairType: string;
  technique: string;
}

export interface ServiceItem {
  id: string;
  name: string;
  duration: string;
  price: string;
  popular?: boolean;
  featured?: boolean;
  badge?: string;
  description: string;
  features: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  location: string;
  rating: number;
  cutType: string;
  text: string;
}

export const NAVBAR_BOOKING_URL = "https://getsquire.com";

export const KAI_SQUIRE_BOOKING_URL =
  "https://l.instagram.com/?u=https%3A%2F%2Fgetsquire.com%2Fbooking%2Fbook%2Fbuffalo-joes-barber-lounge-melissa%2Fbarber%2Fkai-garcia%2Fservices%3Futm_source%3Dig%26utm_medium%3Dsocial%26utm_content%3Dlink_in_bio%26fbclid%3DPAZXh0bgNhZW0CMTEAcGRvZgJzcnRjBmFwcF9pZA85MzY2MTk3NDMzOTI0NTkAAafdXuY1zs9cubJhen0Ls-JO7iZ7CK4RFidqLg4uKkXLFaSEbUFbj-kFKNk7pg_aem_8XhQfPdgb4LMoZKN33MFlg&e=AUAGljvy1qQdN3rvdAKHB9xsjvaf_RrEgmV5g37SsrAJf_JjoSdylFN1faduP1qZXNialSJQ7AAlNI42EEurKRxM3fSAT469L06gT-oSOyZ3GBqQ-wkhVODaIcZ11fG1Lv3V2kY?u=https%3A%2F%2Fgetsquire.com%2Fbooking%2Fbook%2Fbuffalo-joes-barber-lounge-melissa%2Fbarber%2Fkai-garcia%2Fservices%3Futm_source%3Dig%26utm_medium%3Dsocial%26utm_content%3Dlink_in_bio%26fbclid%3DPAZXh0bgNhZW0CMTEAcGRvZgJzcnRjBmFwcF9pZA85MzY2MTk3NDMzOTI0NTkAAafdXuY1zs9cubJhen0Ls-JO7iZ7CK4RFidqLg4uKkXLFaSEbUFbj-kFKNk7pg_aem_8XhQfPdgb4LMoZKN33MFlg&e=AUAGljvy1qQdN3rvdAKHB9xsjvaf_RrEgmV5g37SsrAJf_JjoSdylFN1faduP1qZXNialSJQ7AAlNI42EEurKRxM3fSAT469L06gT-oSOyZ3GBqQ-wkhVODaIcZ11fG1Lv3V2kY";

export const INSTAGRAM_HANDLE = "@lacemeupkai_";
export const INSTAGRAM_URL = "https://instagram.com/lacemeupkai_";
export const LOCATION_NAME = "Buffalo Joe's Barber Lounge";
export const LOCATION_CITY = "Melissa, Texas";
export const LOCATION_FULL = "Melissa, TX • Buffalo Joe's Barber Lounge";

// The exact 4 real haircut photos matching each attached photo in order
export const GALLERY_CUTS: HaircutCut[] = [
  {
    id: "photo-1",
    photoNumber: 1,
    tag: "High Skin Fade & Hard Part",
    title: "High Skin Fade & Hard Part",
    description:
      "Ultra-crisp razor line part with a flawless high skin drop fade. Blended smoothly from bone to styled volume on top with zero line of demarcation.",
    image: "/images/photo-1-high-skin-fade-hard-part.jpg",
    objectPosition: "object-top",
    hairType: "Straight / Fine to Medium texture",
    technique: "Foil shaver skin bald-out + straight razor hard part",
  },
  {
    id: "photo-2",
    photoNumber: 2,
    tag: "Textured Flow & Taper",
    title: "Textured Flow & Taper",
    description:
      "Organic textured flow layered through the crown and nape, framed with a clean low temple taper and natural neckline drape.",
    image: "/images/photo-2-textured-flow-taper.jpg",
    objectPosition: "object-center",
    hairType: "Wavy / Textured hair with natural wave flow",
    technique: "Freehand shear texturizing + low taper transition",
  },
  {
    id: "photo-3",
    photoNumber: 3,
    tag: "Clean Low Taper Fade",
    title: "Clean Low Taper Fade",
    description:
      "Structured French crop with forward-falling textured fringe, accented by an immaculate low taper around the ear and clean neckline taper.",
    image: "/images/photo-3-clean-low-taper-fade.jpg",
    objectPosition: "object-top",
    hairType: "Straight / Thick hair",
    technique: "Point cutting on fringe + 0.5 guard low taper blend",
  },
  {
    id: "photo-4",
    photoNumber: 4,
    tag: "Curly Taper & Sharp Lineup",
    title: "Curly Taper & Sharp Lineup",
    description:
      "Precision razor lineup across the forehead and temples, blending seamlessly into high-definition curls and a shadow low neck taper.",
    image: "/images/photo-4-curly-taper-sharp-lineup.jpg",
    objectPosition: "object-center",
    hairType: "Curly / Coiled hair texture",
    technique: "Detailer razor lineup + low curly taper fade",
  },
];

// 5 clean dark cards with exact durations and prices
export const SERVICES: ServiceItem[] = [
  {
    id: "haircut",
    name: "Haircut",
    duration: "30 min",
    price: "$48",
    popular: true,
    badge: "Most Popular",
    description:
      "Full custom precision cut tailored to your head shape, hair texture, and style. Includes detailed consultation, taper or fade of choice, and razor neck finish.",
    features: [
      "Custom scissor & clipper work",
      "Skin fade, taper, or shear style",
      "Razor-clean neck and hairline perimeter",
      "Blow-dry & matte product finish",
    ],
  },
  {
    id: "beard-trim",
    name: "Beard Trim",
    duration: "15 min",
    price: "$35",
    popular: false,
    badge: "Sharp Edges",
    description:
      "Complete facial hair shaping, bulk reduction, razor-sharp cheek lines, and neck cleanup conditioned with premium beard oils.",
    features: [
      "Beard sculpting & length reduction",
      "Straight razor cheek & neck lines",
      "Mustache detailing & trim",
      "Hot towel & nourishing beard oil finish",
    ],
  },
  {
    id: "kids-cut",
    name: "Kids Cut",
    duration: "30 min",
    price: "$39",
    popular: false,
    badge: "12 & Under",
    description:
      "Patient, detail-oriented haircut for young gentlemen. Looking clean, sharp, and confident for school, team sports, and family photos.",
    features: [
      "Patient & comfortable chair experience",
      "Modern tapers, fades, or classic trims",
      "Gentle lineup without irritation",
      "Matte styling product finish",
    ],
  },
  {
    id: "luxury-hot-towel-shave",
    name: "Luxury Hot-Towel Shave",
    duration: "45 min",
    price: "$55",
    popular: false,
    badge: "Executive Ritual",
    description:
      "Traditional barbershop pampering with steaming essential oil hot towels, rich warm lather, and an ultra-smooth straight razor shave.",
    features: [
      "Pre-shave essential oil application",
      "Multiple steaming hot towels",
      "Warm badger-brush lather application",
      "Smooth double-pass straight razor finish & cold towel mist",
    ],
  },
  {
    id: "haircut-hot-shave",
    name: "Haircut/Hot Shave",
    duration: "1h",
    price: "$75",
    popular: false,
    featured: true,
    badge: "VIP Combo",
    description:
      "The complete master transformation. Full custom haircut paired with the ultimate relaxing luxury hot-towel straight razor shave.",
    features: [
      "Full custom precision haircut of choice",
      "Seamless skin fade, taper, or shear style",
      "Complete luxury hot towel lather & razor shave",
      "Cooling aftershave treatment & premium styling",
    ],
  },
];

// 3 clean 5-star client testimonials
export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Jordan Martinez",
    role: "Regular Client",
    location: "Melissa, TX",
    rating: 5,
    cutType: "High Skin Fade & Hard Part",
    text: "Malachi never misses. Best fade in Melissa—clean line, crisp taper, and always on time at Buffalo Joe's. Booking takes 10 seconds on Squire and you know you're getting a master cut.",
  },
  {
    id: "t2",
    name: "Marcus Thornton",
    role: "Weekly Client",
    location: "Melissa / Anna Area",
    rating: 5,
    cutType: "Textured Flow & Taper",
    text: "Found Kai through Squire when I moved to Melissa. The attention to detail on textured flow and tapers is unmatched in North Texas. Wouldn't let anyone else touch my hair.",
  },
  {
    id: "t3",
    name: "David Reynolds",
    role: "Father & Son Cuts",
    location: "Melissa, TX",
    rating: 5,
    cutType: "Clean Low Taper Fade",
    text: "Took my son for a clean low taper fade and booked my own hot towel shave. Malachi is a master at his craft with serious precision. 10/10 chair experience every visit.",
  },
];

export const SHOP_HOURS = [
  { day: "Tuesday – Friday", hours: "9:00 AM – 6:30 PM", status: "Open" },
  { day: "Saturday", hours: "8:30 AM – 5:00 PM", status: "High Demand" },
  { day: "Sunday – Monday", hours: "Reserved / VIP by Request", status: "By Request" },
];
