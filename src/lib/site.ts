// Every client fact lives here. Source: spasantangelo.com (home, about, awards, spa information,
// services, events and overnight pages, read 11 Dec 2026) and their Google Business Profile link.
// Anything still to confirm is listed in the README.

export const site = {
  name: "Spa Santangelo",
  shortName: "Spa Santangelo",
  tagline: "Breathe, relax, enjoy",
  url: "https://spasantangelo.com",
  description:
    "Award-winning day spa in Felton, CA. Bodywork, energy work, sound baths, infrared sauna, salt therapy and spa parties with Melissa Santangelo in the Santa Cruz Mountains. Text to book.",
  phone: { display: "(831) 335-8335", e164: "+18313358335" },
  email: "melissa@spasantangelo.com",
  address: { street: "912 Lakeside Drive", city: "Felton", region: "CA", zip: "95018" },
  geo: { lat: 37.0330973, lng: -122.0766975 },
  founded: 2003,
  google:
    "https://www.google.com/maps/place/Spa+Santangelo/@37.0330973,-122.0766975,17z/data=!4m6!3m5!1s0x808e46acc83df7ff:0x4abf4667309fce66!8m2!3d37.0330973!4d-122.0766975!16s%2Fg%2F1th7n3p9",
  directions: "https://www.google.com/maps/dir/?api=1&destination=Spa+Santangelo+912+Lakeside+Dr+Felton+CA+95018",
  shop: "https://spasantangelo.com/spa-shop/",
  giftCard: "https://spasantangelo.com/product/gift-card/",
  events: "https://spasantangelo.com/events/",
  social: {
    facebook: "https://www.facebook.com/SpaSantangelo",
    instagram: "https://www.instagram.com/thegroovygoddess/",
    youtube: "https://www.youtube.com/c/MelissaStoneSantangelo",
    yelp: "https://www.yelp.com/biz/spa-santangelo-felton-3",
    tiktok: "https://www.tiktok.com/@thegroovygoddess",
  },
  airbnb: {
    massage: "https://www.airbnb.com/services/6450400",
    wraps: "https://www.airbnb.com/services/6672612",
    stay: "https://www.airbnb.com/rooms/1382612407081152385",
  },
} as const;

export const tel = `tel:${site.phone.e164}`;
export const sms = (body?: string) => `sms:${site.phone.e164}${body ? `?&body=${encodeURIComponent(body)}` : ""}`;
export const fullAddress = `${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.zip}`;

/** Monday first. Minutes past midnight, Pacific time. Every visit is by appointment. */
export const hours: { day: string; short: string; open?: number; close?: number; label: string }[] = [
  { day: "Monday", short: "Mon", label: "Closed" },
  { day: "Tuesday", short: "Tue", open: 18 * 60, close: 21 * 60, label: "6 – 9 PM" },
  { day: "Wednesday", short: "Wed", label: "Closed" },
  { day: "Thursday", short: "Thu", open: 18 * 60, close: 21 * 60, label: "6 – 9 PM" },
  { day: "Friday", short: "Fri", open: 18 * 60, close: 21 * 60, label: "6 – 9 PM" },
  { day: "Saturday", short: "Sat", open: 14 * 60, close: 17 * 60, label: "2 – 5 PM" },
  { day: "Sunday", short: "Sun", open: 11 * 60, close: 17 * 60, label: "11 AM – 5 PM" },
];

export const awards = [
  { title: "Best Day Spa", detail: "Santa Cruz Sentinel Readers' Choice 2022" },
  { title: "Best of San Lorenzo Valley", detail: "Press Banner, 2022 and 2023" },
];

export type GroupId = "bodywork" | "facials" | "energy" | "heat" | "celebrate";

/** The week in one line, for the compact visit block. Keep in step with `hours`. */
export const hoursSummary = "Tue, Thu, Fri 6–9 PM · Sat 2–5 PM · Sun 11 AM–5 PM · by appointment";

export const groups: { id: GroupId; label: string; title: string; intro: string }[] = [
  {
    id: "bodywork",
    label: "Bodywork",
    title: "Therapeutic bodywork",
    intro: "Hands-on sessions from licensed bodywork therapists, finished with sound and energy work.",
  },
  {
    id: "facials",
    label: "Facials",
    title: "Smoothie 4 Your Face",
    intro: "Fresh, food-based masks and lymph work for skin that looks rested, not treated.",
  },
  {
    id: "energy",
    label: "Energy & sound",
    title: "Energy work and sound healing",
    intro: "Reiki, chakra balancing, aura cleansing and singing bowls for a quiet mind.",
  },
  {
    id: "heat",
    label: "Sauna, salt & light",
    title: "Heat, salt and red light",
    intro: "Infrared sauna, HALO salt therapy and the Red Light Lounge, alone or as add-ons.",
  },
  {
    id: "celebrate",
    label: "Sparties & events",
    title: "Celebrate together",
    intro: "Spa parties, birthdays and garden ceremonies in a private spa under the redwoods.",
  },
];

export type ServiceId =
  | "bodywork-energy-sound"
  | "bodywork-sound-foot"
  | "mind-body-tune-up"
  | "salt-sauna-sound-bodywork"
  | "smoothie-facial"
  | "bodywork-facial"
  | "anti-aging"
  | "aura-cleanse"
  | "chakra-oracle"
  | "intuitive-reading"
  | "distant-healing"
  | "reset-circuit"
  | "red-light"
  | "sound-bath"
  | "spartie-sound"
  | "spartie-spa"
  | "birthday"
  | "wedding";

export type Service = {
  id: ServiceId;
  group: GroupId;
  name: string;
  price: number;
  minutes?: number;
  blurb: string;
  slug: string;
  tag?: string;
  /** Can be the main session in the ritual builder. */
  base?: boolean;
};

const product = (slug: string) => `https://spasantangelo.com/product/${slug}/`;

export const services: Service[] = [
  {
    id: "bodywork-energy-sound",
    group: "bodywork",
    name: "Intuitive Healing Body Work",
    price: 125,
    minutes: 60,
    blurb: "Not deep tissue, but it can feel like it. Swedish, Shiatsu, polarity and Reiki, with cupping, tuning forks and stretching as your body needs.",
    slug: "60-minute-healing-body-work",
    tag: "Most booked",
    base: true,
  },
  {
    id: "bodywork-sound-foot",
    group: "bodywork",
    name: "Sound Bath & Body Work with Foot Scrub",
    price: 150,
    minutes: 60,
    blurb: "Starts with a 15-minute sound bath on a heated table, then intuitive bodywork and a foot scrub.",
    slug: "60-minute-body-work-with-sound-bath-foot-scrub",
    base: true,
  },
  {
    id: "mind-body-tune-up",
    group: "bodywork",
    name: "Mind & Body Tune-Up",
    price: 145,
    minutes: 75,
    blurb: "A signature reset: Reiki and polarity, a C# sound bath and energy balancing in one immersive session.",
    slug: "mind-and-body-tune-up",
    tag: "Signature",
    base: true,
  },
  {
    id: "salt-sauna-sound-bodywork",
    group: "bodywork",
    name: "Salt, Sauna, Sound & Body Work",
    price: 270,
    blurb: "Salt therapy and a full-body salt scrub, 40 minutes of infrared sauna, then sound and somatic bodywork.",
    slug: "salt-sauna-sound-and-somatic-body-work",
    tag: "Ultimate",
    base: true,
  },
  {
    id: "smoothie-facial",
    group: "facials",
    name: "Smoothie 4 Your Face Facial",
    price: 135,
    blurb: "Aloe enzyme cleanse, clay detox, sugar scrub and three fresh masks, finished under red light.",
    slug: "3-mask-facial",
    tag: "Signature",
    base: true,
  },
  {
    id: "bodywork-facial",
    group: "facials",
    name: "Body Work + Smoothie 4 Your Face Mask",
    price: 155,
    minutes: 60,
    blurb: "An hour of intuitive bodywork with Reiki and sound, then a nourishing food mask while you rest.",
    slug: "bodywork-and-facial-combo",
    base: true,
  },
  {
    id: "anti-aging",
    group: "facials",
    name: "Age-Defy Clay Facial & Lymphatic Lift",
    price: 105,
    minutes: 65,
    blurb: "Lymphatic face and neck work, clay mask, steam, a papaya seed eye treatment and a collagen mask.",
    slug: "anti-aging-facial-and-bodywork",
    base: true,
  },
  {
    id: "aura-cleanse",
    group: "energy",
    name: "Aura and Energy Cleanse",
    price: 115,
    minutes: 60,
    blurb: "A full body salt scrub, 30 minutes of Reiki and a guided meditation. Garden sage cleanse on request.",
    slug: "aura-and-energy-cleanse",
    base: true,
  },
  {
    id: "chakra-oracle",
    group: "energy",
    name: "Chakra Balance & Oracle Reading",
    price: 95,
    minutes: 40,
    blurb: "Energy work, sound bowls and chakra tuning forks to clear and recharge, with an oracle reading.",
    slug: "chakra-balance-and-oracle",
    base: true,
  },
  {
    id: "intuitive-reading",
    group: "energy",
    name: "Intuitive Reading with the Groovy Goddess",
    price: 55,
    minutes: 30,
    blurb: "Up to 30 minutes with Melissa and her angel, crystal, tarot and oracle decks.",
    slug: "oracle-reading",
    base: true,
  },
  {
    id: "sound-bath",
    group: "energy",
    name: "Sound Bath & Chakra Balance Meditation",
    price: 75,
    minutes: 80,
    blurb: "A live sound bath with guided meditation, gentle yoga and Reiki. Weekend mornings, or private for up to six.",
    slug: "sound-bath-and-chakra-balance-meditation",
    tag: "Weekends",
  },
  {
    id: "distant-healing",
    group: "energy",
    name: "Distant Healing on Zoom",
    price: 75,
    minutes: 40,
    blurb: "Card reading, light yoga, Reiki and sound healing over Zoom or FaceTime, from your own space.",
    slug: "distant-healing-zoom",
  },
  {
    id: "reset-circuit",
    group: "heat",
    name: "The Reset Circuit",
    price: 135,
    minutes: 120,
    blurb: "Red Light Lounge, infrared sauna with HALO salt, a cold rain shower and a foot soak.",
    slug: "spacircuit",
    tag: "2 hours",
    base: true,
  },
  {
    id: "red-light",
    group: "heat",
    name: "Red Light Lounge",
    price: 45,
    minutes: 30,
    blurb: "Recline on a massage mat between red light panels. On its own, or added to any treatment.",
    slug: "red-light-lounge",
    base: true,
  },
  {
    id: "spartie-sound",
    group: "celebrate",
    name: "Spartie: Sound Bath & Sauna",
    price: 100,
    minutes: 120,
    blurb: "Infrared sauna, an outdoor shower, 30 minutes of bodywork, red light, a sound bath and the fire pit.",
    slug: "spartie-with-sound-bath-and-sauna",
    tag: "2 hours",
  },
  {
    id: "spartie-spa",
    group: "celebrate",
    name: "Spartie: Spa Treatment",
    price: 135,
    minutes: 90,
    blurb: "Bodywork, a mini facial mask, red light, infrared sauna and fireside lounging with your friends.",
    slug: "spartie-with-spa-treatment",
    tag: "90 min",
  },
  {
    id: "birthday",
    group: "celebrate",
    name: "Birthday Special",
    price: 155,
    blurb: "Bodywork with Reiki, a Smoothie 4 Your Face mask and a full back scrub. Crown optional.",
    slug: "birthday-special",
    base: true,
  },
  {
    id: "wedding",
    group: "celebrate",
    name: "Wedding Ceremony Package",
    price: 555,
    blurb: "Melissa, ordained since 2013, officiates custom ceremonies and handfastings in the spa garden.",
    slug: "wedding-ceremony-package",
  },
];

export const serviceUrl = (s: Service) => product(s.slug);

export type AddOnId = "sauna" | "halo" | "sauna-salt" | "red-light" | "mask" | "biowell";

export const addOns: { id: AddOnId; name: string; price: number; was?: number; minutes?: number; note: string }[] = [
  { id: "biowell", name: "Bio-Well scan", price: 0, was: 75, note: "Before and after scans, report by email" },
  { id: "sauna", name: "Infrared sauna", price: 35, minutes: 45, note: "45 minutes" },
  { id: "halo", name: "HALO salt therapy", price: 20, note: "Dry salt for lungs and skin" },
  { id: "sauna-salt", name: "Infrared sauna with salt", price: 65, note: "Sauna and HALO together" },
  { id: "red-light", name: "Red Light Lounge", price: 45, minutes: 30, note: "30 minutes" },
  { id: "mask", name: "Smoothie 4 Your Face mask", price: 45, note: "Added to any bodywork" },
];

export const bioWell = { price: 0, was: 75 };

/** Weekend sound baths plus the special dates on their events page. Past dates hide themselves. */
export const events = [
  { id: "solstice", name: "Winter Solstice Ceremony & Meditation", date: "2026-12-20", start: "18:00", end: "20:30", price: 55, note: "Sound bath, guided meditation, journaling and a fire release." },
  { id: "full-moon", name: "Full Moon Meditation", date: "2026-12-20", start: "15:00", end: "16:30", price: 55, note: "Celebrate, give thanks and set intentions for the new year." },
];

export const weeklySoundBath = { days: "Saturday & Sunday", time: "9:00 – 10:30 AM", price: 75 };

export const team = [
  { name: "Melissa Santangelo", role: "Founder, bodywork & energy work", note: "Cypress Health Institute, 2003. Certified yoga and Pilates teacher." },
  { name: "Shannon Cummings", role: "Licensed bodywork therapist", note: "Cypress Health Institute graduate" },
  { name: "Toku Kawai Beccio", role: "Licensed bodywork therapist", note: "Cypress Health Institute graduate" },
];

export const quotes = [
  {
    text: "When you step onto her property you feel a sense of peace, tranquility, and awareness, like a quiet Om.",
    name: "Pam M.",
    note: "Quoted in the Santa Cruz Sentinel",
  },
  {
    text: "Melissa's healing touch has helped me to feel more embodied in general and more grounded and centered when I leave.",
    name: "Anji Rose",
    note: "Monthly guest since 2016",
  },
  {
    text: "We treat ourselves to Spa Santangelo's services and always have a great time. Spa Santangelo is one of our favorite getaways.",
    name: "Alicia Blanco",
    note: "Visits with friends two to three times a year",
  },
];

export const faqs = [
  {
    q: "How do I book a treatment at Spa Santangelo?",
    a: `Text ${site.phone.display} or email ${site.email} with the treatment and a day that suits you. Every visit is by appointment, and a card holds your time. You can also prepay any treatment online and book the date later.`,
  },
  {
    q: "Where is the spa?",
    a: "912 Lakeside Drive in Felton, CA, in the redwoods of the San Lorenzo Valley. It is about 15 minutes from Santa Cruz and Scotts Valley, and an easy drive from Silicon Valley and San Francisco.",
  },
  {
    q: "What is the cancellation policy?",
    a: "Please give 48 hours' notice to change or cancel. Cancellations inside 48 hours are charged in full, and late arrivals keep the full fee even if the session is shorter. If you feel unwell, let us know and we will find you a new date.",
  },
  {
    q: "What is a Bio-Well scan?",
    a: "A Bio-Well scan is a short, non-invasive energy scan taken through your fingertips. Melissa scans you before and after an energy or bodywork session, uses the results to guide the session, and emails you a report of both scans. It is free with a session right now (normally $75).",
  },
  {
    q: "Can I bring a partner or a group?",
    a: "Yes. Sound baths can be booked for a couple or a private group of up to six, and Sparties (spa parties) are made for birthdays, showers and friends' days out. Text us your date and group size.",
  },
  {
    q: "Can I stay overnight?",
    a: "Yes. The Buddha Room is a hosted overnight stay on the spa grounds, so you can book an evening treatment and wake up in the redwoods.",
  },
  {
    q: "Is there anything I should know before my first visit?",
    a: "First-time guests fill in a short waiver. Sauna and amenities are for guests 18 and over, and treatments are open from age 9 with a parent. Bodywork is not offered during pregnancy. Well-behaved dogs are welcome.",
  },
];

export const stay = {
  name: "The Buddha Room",
  price: 175,
  guests: 2,
  checkIn: "3 – 6 PM",
  checkOut: "11 AM",
  url: "https://spasantangelo.com/product/buddha-room-and-bed-rv-hosted-short-term-rental/",
  features: [
    "A cozy bed in the Buddha Room RV, for up to two guests",
    "Outdoor kitchen and a covered outdoor living room and bar",
    "An outdoor shower under the redwoods",
    "Private entrance, covered porch and half bath",
  ],
};
