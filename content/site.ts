// All copy and image references, ported from the live thedukuh.com WordPress site.

export const img = (name: string) => `/images/${name}`;

export const site = {
  name: "The Dukuh Retreat",
  tagline: "Authentic Balinese Wellness Retreat, Sustainable Luxury, & Cultural Immersion",
  url: "https://thedukuh.com",
  bookingUrl: "https://thedukuh.reserveonline.id/book/257",
  address: {
    line1: "Jalan Raya Pantai Pasut, Kerambitan",
    line2: "Kabupaten Tabanan, Bali, Indonesia 82161",
  },
  email: "reservation@thedukuh.com",
  phone: "+62 878-6680-2220",
  phoneHref: "tel:+6287866802220",
  whatsapp: "https://wa.me/6287866802220",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=The+Dukuh+Retreat+Kerambitan+Tabanan+Bali",
  social: {
    facebook: "https://www.facebook.com/thedukuh/",
    instagram: "https://www.instagram.com/thedukuhretreat/",
    tiktok: "https://vt.tiktok.com/ZSeSuscQN/",
    youtube: "https://www.youtube.com/@thedukuhretreat",
  },
  award: {
    image: img("2023-06-Digital-Award-TRA-2023.jpg"),
    href: "https://www.booking.com/hotel/id/the-dukuh-tabanan.html",
    alt: "Booking.com Traveller Review Award 2023",
  },
  logoLight: img("2023-06-logo.png"),
  logoDark: img("2023-05-logo-thedukuh-retreat-bali.png"),
};

export const nav = [
  { label: "Home", href: "/" },
  {
    label: "Rooms",
    href: "/rooms",
    children: [
      { label: "Deluxe Room", href: "/rooms/deluxe-room" },
      { label: "Premiere Deluxe", href: "/rooms/premiere-deluxe" },
      { label: "Suite Room", href: "/rooms/suite-room" },
    ],
  },
  {
    label: "Packages",
    href: "/packages",
    children: [
      { label: "Sound Healing, Yoga & Tradition", href: "/packages/6-day-sound-healing-balinese-culture-yoga-retreat-bali" },
      { label: "Digital Detox Journey", href: "/packages/6-day-digital-detox-yoga-wellness-retreat-in-bali" },
      { label: "Volcano Sunrise & Ubud Escape", href: "/packages/6-day-volcano-sunrise-ubud-tour-yoga-spa-retreat-bali" },
    ],
  },
  { label: "Facilities", href: "/facilities" },
  { label: "Dining", href: "/dining" },
  {
    label: "Experiences",
    href: "/experiences",
    children: [
      { label: "All Experiences", href: "/experiences" },
      { label: "Wellness & Yoga", href: "/experiences/wellness-yoga" },
      { label: "Balinese Culture & Living", href: "/experiences/balinese-culture-and-living" },
      { label: "Cooking Class", href: "/experiences/cooking-class" },
    ],
  },
  {
    label: "Gallery",
    href: "/gallery/photo",
    children: [
      { label: "Photo", href: "/gallery/photo" },
      { label: "Video", href: "/gallery/video" },
    ],
  },
  { label: "Contact", href: "/contact" },
] as const;

export const home = {
  seoTitle: "The Dukuh Retreat - A Sanctuary of Wellness Retreat in Bali",
  seoDescription:
    "The Dukuh Retreat offers an escape from the hustle and bustle of modern every day life, we are only 15 minutes walk away from the beach",
  heroImages: [
    img("2023-05-thedukuh-retreat-1.jpg"),
    img("2023-06-footer-back.jpg"),
    img("2024-11-thedukuh-retreat2.jpg"),
  ],
  welcome: {
    title: "Welcome to The Dukuh Retreat Bali",
    lead: "Escape the noise of modern life and rediscover yourself at The Dukuh Retreat, a locally founded wellness retreat nestled in the tranquil countryside of Tabanan, Bali.",
    body: [
      "Inspired by the Balinese philosophy of Tri Hita Karana, we embrace harmony between people, nature, and spirit through sustainable living, cultural preservation, and community empowerment. Every stay supports local livelihoods while helping protect Bali's rich natural and cultural heritage.",
      "Surrounded by lush rice fields and tropical landscapes, our retreat offers meaningful rest, authentic Balinese hospitality, yoga, wellness experiences, and genuine cultural immersion. Whether you are traveling solo, as a couple, or seeking a transformative retreat, you will be welcomed like family in a peaceful sanctuary where authenticity always comes first.",
    ],
    location:
      "Just 33 km west of I Gusti Ngurah Rai International Airport, and within easy reach of:",
    nearby: [
      "Tanah Lot", "Ubud", "Nuanu", "Canggu", "Jatiluwih Rice Terraces", "Bedugul",
      "Batukaru Temple", "Belimbing Rice Terraces", "Puri Agung Kerambitan", "West coast beaches",
    ],
    motto: ["Reconnect with Nature.", "Discover Balinese Culture.", "Restore Your Body, Mind & Soul."],
    images: [img("2024-11-thedukuh-gallery19.jpg"), img("2023-07-thedukuh-drone1.jpg")],
  },
  accommodation: {
    title: "Our Accommodation",
    body: "Stay in an individual unique wooden house with stage structure so-called Indonesian Rumah Panggung where we sleep tight with the sounds of tropical nature and breathe in clean greenery-ocean breeze air.",
  },
  wellness: {
    eyebrow: "Yoga Retreats in Bali",
    title: "Health and Wellness Retreats",
    image: img("2024-11-thedukuh-retreat1.jpg"),
    body: [
      "Immerse yourself in the unique hospitality of The Dukuh Retreat in Tabanan, Bali.",
      "The destination is warm with the kindest of local Balinese people. Here, the retreat resort offers more than learning and exercising different practices of Yoga for health and wellness retreats.",
      "Take this much-needed time in Bali to deeply relax, de-stress, recharge and spend time reconnecting with your good-and-loving self. The Dukuh is a boutique wellness retreat that offers an escape from the hustle and bustle of modern everyday life.",
    ],
  },
  amenities: [
    { icon: "home", title: "Wooden Bungalow", body: "An individual unique wooden house with stage structure" },
    { icon: "cup", title: "Choice of Beverages", body: "Choice of healthy drinks, Fresh Juices, Soft Drink, Beer, Wine and Mineral Water" },
    { icon: "utensils", title: "Quality Breakfast", body: "Authentic food and American breakfast are available on our menu" },
    { icon: "wifi", title: "Free WiFi", body: "Free WiFi around the hotel" },
  ],
  amenitiesImage: img("2023-06-lampu-thedukuh.jpg"),
  gallery: [
    "2024-11-thedukuh-gallery20.jpg",
    "2023-05-thedukuh-retreat-1.jpg",
    "2024-11-thedukuh-gallery22.jpg",
    "2025-04-thedukuh-yoga-retreat.jpg",
    "2024-11-thedukuh-gallery3.jpg",
  ].map(img),
};

const roomAmenities = (view: string) => [
  "Air conditioning", "Private Bathroom", "Terrace/Balcony", "Free WiFi", view,
  "Towel", "Safety Box", "Mini Bar", "Coffee & Tea Making Facilities", "Shower",
];

export type Room = {
  slug: string;
  name: string;
  size: string;
  bed: string;
  teaser: string;
  description: string;
  header: string;
  cover: string;
  images: string[];
  amenities: string[];
};

export const rooms: Room[] = [
  {
    slug: "deluxe-room",
    name: "Deluxe Room",
    size: "32 sqm",
    bed: "Double or Twin Bed",
    teaser: "A garden-view wooden house with a private terrace, double or twin beds",
    description:
      "Indulge in unparalleled comfort and sophistication with our Deluxe Room, where luxury meets nature's splendor. Immerse yourself in the serene ambiance of our authentic garden view, offering a picturesque escape from the hustle and bustle of everyday life. With elegant furnishings and modern amenities, your stay promises relaxation and rejuvenation amidst lush greenery and blooming flora. Experience a harmonious blend of tranquility and refinement in our Deluxe Room, where every moment is a delight for the senses.",
    header: img("2023-07-deluxe1.jpg"),
    cover: img("2023-07-deluxe4.jpg"),
    images: ["2023-07-deluxe4.jpg", "2023-07-deluxe2.jpg", "2023-07-deluxe1.jpg", "2023-07-deluxe3.jpg"].map(img),
    amenities: roomAmenities("Garden View"),
  },
  {
    slug: "premiere-deluxe",
    name: "Premiere Deluxe",
    size: "35 sqm",
    bed: "King Bed",
    teaser: "A king bed and a balcony over the garden, pool and rice fields",
    description:
      "Experience unparalleled luxury in our Premiere Deluxe Room. This elegant retreat features a private balcony with stunning views of the garden, swimming pool, and lush rice fields. The room is thoughtfully designed with functional furnishings and a plush bed for ultimate comfort. Additionally, you'll enjoy a spacious, well-appointed en-suite bathroom. Perfect for relaxation and rejuvenation, the Premiere Deluxe Room offers a tranquil escape in a beautiful setting.",
    header: img("2024-09-WhatsApp-Image-2024-09-02-at-15.33.03-scaled.jpeg"),
    cover: img("2024-09-WhatsApp-Image-2024-09-02-at-15.33.03-scaled.jpeg"),
    images: [img("2024-09-WhatsApp-Image-2024-09-02-at-15.33.03-scaled.jpeg")],
    amenities: roomAmenities("Garden/Pool View"),
  },
  {
    slug: "suite-room",
    name: "Suite Room",
    size: "40 sqm",
    bed: "Double Bed (200×200)",
    teaser: "Our largest room, with a private veranda facing the rice paddies",
    description:
      "Indulge in unparalleled luxury with our Suite room, boasting a private veranda overlooking lush rice paddy fields. Immerse yourself in the serene beauty of nature while enjoying the ultimate comfort and elegance. Whether savoring a morning coffee or witnessing a breathtaking sunset, this idyllic setting offers a truly unforgettable experience for discerning travelers seeking tranquility and sophistication.",
    header: img("2023-07-suite-header-thedukuh.jpg"),
    cover: img("2023-07-suite5.jpg"),
    images: ["2023-07-suite1.jpg", "2023-07-suite6.jpg", "2023-07-suite2.jpg", "2023-07-suite3.jpg", "2023-07-suite5.jpg", "2023-07-suite7.jpg", "2023-07-suite4.jpg"].map(img),
    amenities: roomAmenities("Garden/Pool View"),
  },
];

export const excursions = [
  "Immersive Culture Event — Balinese Traditional Hindu Ceremony",
  "Explorative Village Trekking Tour",
  "Visit to the Shaman",
  "“Lazy River” — River Tubing!",
  "Gamelan — Balinese Traditional Music Workshop",
  "Let's Hit the Beach!",
  "Super Fun River Fishing Excursion",
  "Delightful Balinese Cooking Class",
  "Tamas & Klangsah — Coconut Leaf Weaving Workshop",
  "Yoga on the Beach!",
  "Organic Coconut Oil Making Workshop",
  "Rice Paddies Sightseeing & Trekking",
  "Deeply Relaxing Sunrise/Sunset Cycling",
  "Camping by the River",
];

const standardBenefits = [
  "Treat yourself to the most relaxing retreat of a lifetime!",
  "Deeply cultural and authentically Balinese experience awaits you!",
  "Fully release negativity, stress and pain, and feel more relaxed and refreshed than you've ever been",
  "Peace and quiet for the mind, refreshing energy for the body",
  "Drop out of “normal life” for a period and reconnect with yourself and inner voice",
  "The ideal place to unplug, slow down that fast pace, and get back in touch with nature",
  "A chance to get away and step aside from all the hustle and bustle of city life",
  "Unwind and recharge in your very own Balinese cultural getaway",
];

type Day = { day: string; items: string[] };

export type Package = {
  slug: string;
  short: string;
  title: string;
  tagline: string;
  cover: string;
  header: string;
  prices: { label: string; amount: string }[];
  description: string[];
  benefits: string[];
  schedule: Day[];
  scheduleNote?: string;
  included: string[];
  notIncluded: string[];
  bookUrl: string;
};

export const packages: Package[] = [
  {
    slug: "6-day-sound-healing-balinese-culture-yoga-retreat-bali",
    short: "Sound Healing, Yoga & Tradition",
    title: "6-Day Immersive Wellness Experience: Sound Healing, Yoga & Tradition – Tabanan Bali",
    tagline: "Breathe, Heal, Reconnect",
    cover: img("2025-04-thedukuh-yoga-retreat.jpg"),
    header: img("2024-11-thedukuh-retreat1.jpg"),
    prices: [
      { label: "1 Person", amount: "IDR 13.770.000" },
      { label: "2 Persons", amount: "IDR 22.050.000" },
    ],
    description: [
      "Through our Sound Healing Yoga Retreat, the vibrational energy of sacred instruments harmonizes your body, calms the mind, and awakens the soul. As your inner frequency aligns with the natural flow of the universe, a deep sense of balance emerges restoring clarity, peace, and purpose.",
    ],
    benefits: [...standardBenefits, "Daily Spa Treatment at 5:00 PM"],
    schedule: [
      { day: "Day 1", items: ["13:00 Arrival and Welcome Lunch & Juice", "16:00 Afternoon Immersive Balinese Cultural Excursion", "17:30 – 18:30 Pampering Spa Treatment", "19:00 Heavenly Balinese Welcome Dinner"] },
      { day: "Day 2 – 5", items: ["07:30 – 09:00 Sound Healing Yoga & Meditation (90 minutes)", "09:00 – 10:00 Wholesome Breakfast", "13:00 Asian Style Lunch", "16:00 Afternoon Immersive Balinese Cultural Excursion", "17:30 – 18:30 Pampering Spa Treatment", "19:00 Dinner"] },
      { day: "Day 6", items: ["07:30 – 09:00 Sound Healing Yoga & Meditation (90 minutes)", "09:00 – 10:00 Wholesome Breakfast", "10:30 – 11:30 Pampering Spa Treatment", "13:00 Asian Style Lunch", "14:00 Checkout & Departure"] },
    ],
    included: [
      "5 Nights stay in our eco-friendly & close-to-nature Balinese traditional style villas surrounded by stunning greenery and beauty!",
      "3 delicious Vegan / Vegetarian / Nutritious meals together with all-natural juices/smoothies every day!",
      "Welcome drink",
      "Water, Coffee and tea served all day long",
      "Daily Sound healing, Yoga and Meditation classes led by our experienced instructors",
      "Deeply Relaxing Sunrise/Sunset Cycling",
      "Tamas & Klangsah — Coconut Leaf Weaving Workshop",
      "Delightful Balinese Cooking Class",
      "Immersive Culture Event — Balinese Traditional Hindu Ceremony (depending on availability)",
      "Super Fun River Fishing Excursions",
      "“Lazy River” — River Tubing!",
      "Deeply relaxing 1-hour Balinese Spa treatment",
      "Rice Paddies Sightseeing & Trekking",
      "Purification Ceremony in The Natural Spring",
      "Wellness Session with The Shaman",
      "Airport Pick-up (limited time only!)",
      "WiFi Connection",
    ],
    notIncluded: ["Flights costs", "Travel insurance", "Visa fee", "Airport drop-off ($35)", "Additional activities not included in the itinerary", "Additional treatments"],
    bookUrl: "https://rb.gy/vh5iao",
  },
  {
    slug: "6-day-digital-detox-yoga-wellness-retreat-in-bali",
    short: "Digital Detox Journey",
    title: "6-Day Digital Detox Journey: Healing, Yoga & Mindful Living in Tabanan Bali",
    tagline: "Disconnect to Reconnect",
    cover: img("2024-11-thedukuh-gallery21.jpg"),
    header: img("2024-11-thedukuh-gallery22.jpg"),
    prices: [
      { label: "1 Person", amount: "IDR 12.250.000" },
      { label: "2 Persons", amount: "IDR 19.600.000" },
    ],
    description: [
      "In a world of constant notifications and digital overload, The Dukuh Retreat offers a rare invitation: to slow down, tune in, and truly reconnect.",
      "Nestled in the heart of Bali's lush countryside, our Digital Detox Retreat is designed for those seeking clarity, rest, and renewal. Surrounded by rice fields, tropical gardens, and sacred springs, you'll step into a sanctuary where silence speaks, and nature nurtures.",
      "Here, wellness is personal — guided meditation, grounding movement, nourishing meals, and moments of stillness that restore your inner rhythm.",
      "We offer a 90-min morning yoga session every single day. Yoga styles taught at our resort are General Yoga, Hatha Yoga, Power Vinyasa, Ashtanga, Prenatal, and Yin Yoga.",
      "This is a digital detox program, so please try not to use your phone or other digital devices during the retreat — our team will take photos of you if need be.",
    ],
    benefits: standardBenefits,
    schedule: [
      { day: "Day 1", items: ["14:00 Arrival and Welcome Lunch & Juice", "15:30 Afternoon Immersive Balinese Cultural Excursion", "17:30 – 18:30 Pampering Spa Treatment", "19:00 Heavenly Balinese Welcome Dinner"] },
      { day: "Day 2 – 5", items: ["08:00 Wholesome Breakfast", "10:00 Morning Yoga & Meditation Practice (90 mins)", "13:00 Asian Style Lunch", "15:30 Afternoon Immersive Balinese Cultural Excursion", "17:30 – 18:30 Pampering Spa Treatment", "19:00 Dinner"] },
      { day: "Day 6", items: ["08:00 Wholesome Breakfast", "10:00 Morning Yoga & Meditation Practice (90 mins)", "10:30 – 11:30 Pampering Spa Treatment", "13:00 Asian Style Lunch", "14:00 Checkout & Departure"] },
    ],
    included: [
      "5 Nights stay in our eco-friendly & close-to-nature Balinese traditional style villas surrounded by stunning greenery and beauty!",
      "3 delicious vegetarian meals together with all-natural juices/smoothies every day!",
      "Daily Morning Vinyasa/Hatha/Ashtanga/Yin Yoga & meditation classes led by our experienced instructors every single day!",
      "Deeply relaxing 1-hour Balinese Spa treatment every single day!",
      "Tamas & Klangsah — Coconut Leaf Weaving Workshop",
      "Delightful Balinese Cooking Class",
      "Immersive Culture Event — Balinese Traditional Hindu Ceremony (depending on availability)",
      "Super Fun River Fishing Excursion",
      "“Lazy River” — River Tubing!",
      "Deeply Relaxing Sunrise/Sunset Cycling",
      "Rice Paddies Sightseeing & Trekking",
      "Airport Pickup (limited time only!)",
      "WiFi Connection",
      "Water, Coffee and tea served all day long",
      "Pre and post retreat support from our team",
      "Free excursions to sites of interest",
      "Luggage storage",
    ],
    notIncluded: ["Travel insurance", "Flights costs", "Additional activities not included in the itinerary", "Additional treatments", "Visa fee", "Airport drop-off ($35)"],
    bookUrl: "https://rb.gy/ovbjbc",
  },
  {
    slug: "6-day-volcano-sunrise-ubud-tour-yoga-spa-retreat-bali",
    short: "Volcano Sunrise & Ubud Escape",
    title: "6-Day Bali Escape: Volcano Batur Sunrise Trek, Ubud Tour & Wellness Retreat in Tabanan Bali",
    tagline: "Sunrise summits, sacred Ubud & slow countryside days",
    cover: img("2025-07-elise-zimmerman-YxcwVJQaL48-unsplash-scaled.jpg"),
    header: img("2024-08-gunung-batur.jpg"),
    prices: [
      { label: "1 Person", amount: "IDR 16.150.000" },
      { label: "2 Persons", amount: "IDR 24.225.000" },
    ],
    description: [
      "Here at Dukuh, there are no crowded touristy scenes or busy commercial streets filled with polluted air, you'll enjoy fresh tropical beauty, authentic Balinese village scenery, and architecture, and take part in Hindu spiritual ceremonies that are omnipresent in local Balinese life since thousands of years ago.",
      "Daily Yoga — We offer a 90-min morning yoga session every single day. Yoga styles taught at our resort are General Yoga, Hatha Yoga, Power Vinyasa, Ashtanga, Prenatal, Yin & Restorative Yoga. Our yoga sessions are especially effective for connecting our body and mind; boosting the immune system; and achieving holistic wellbeing and optimal mental health.",
      "We invite all of our guests to practice not just the physical exercise of Yoga, but also “Inner Yoga” — to live Yoga in our everyday life with the “flow” mindset and inner peace & balance that Yoga brings to all of us. Yoga, after all, isn't about competition with others or ourselves, it's a way of life, a balanced & connected outlook, and a universal way of sharing love, kindness, and human goodness.",
      "Cultural Experiences — Deeply immersive cultural experiences offer wonderful opportunities for learning about local culture and making beautiful connections with Balinese people and their community.",
    ],
    benefits: standardBenefits,
    schedule: [
      { day: "Day 1", items: ["13:00 Arrival and Welcome Lunch & Juice & Spa Treatment", "16:00 Afternoon Immersive Balinese Cultural Excursion", "17:30 – 18:30 Pampering Spa Treatment", "19:00 Heavenly Balinese Welcome Dinner"] },
      { day: "Day 2 – 5", items: ["08:00 Wholesome Breakfast", "10:00 Morning Yoga & Meditation Practice (90 mins)", "13:00 Asian Style Lunch", "15:00 Spa Treatment", "16:00 Afternoon Immersive Balinese Cultural Excursion", "17:30 – 18:30 Pampering Spa Treatment", "19:00 Dinner"] },
      { day: "Day 6", items: ["08:00 Wholesome Breakfast", "10:00 Morning Yoga & Meditation Practice (90 mins)", "10:30 – 11:30 Pampering Spa Treatment", "13:00 Asian Style Lunch", "14:00 Checkout & Departure"] },
    ],
    scheduleNote: "You can choose which day to have the Volcano Batur and Ubud tour!",
    included: [
      "5 Nights stay in our eco-friendly & close-to-nature Balinese traditional style villas surrounded by stunning greenery and beauty!",
      "3 delicious meals together with all-natural juices/smoothies every day!",
      "Daily Morning Vinyasa/Hatha/Ashtanga/Yin/Power Yoga & meditation classes led by our experienced instructors every single day!",
      "Volcano Batur Sunrise Trekking & Ubud Tour",
      "Tamas & Klangsah — Coconut Leaf Weaving Workshop",
      "Delightful Balinese Cooking Class",
      "Immersive Culture Event — Balinese Traditional Hindu Ceremony (depending on availability)",
      "Super Fun River Fishing Excursion",
      "“Lazy River” — River Tubing!",
      "Deeply relaxing 1-hour Balinese Spa treatment every single day!",
      "Rice Paddies Sightseeing & Trekking",
      "Airport Pickup (limited time only!)",
      "WiFi Connection",
      "Water, Coffee and tea served all day long",
    ],
    notIncluded: ["Flights costs", "Travel insurance", "Visa fee", "Airport drop-off ($35)", "Additional activities not included in the itinerary", "Additional treatments"],
    bookUrl: "https://rb.gy/onfls4",
  },
];

export const facilities = {
  header: img("2024-11-thedukuh-gallery1.jpg"),
  list: [
    "Spa", "Outdoor Swimming Pool", "Free WiFi", "Airport shuttle", "Non-smoking rooms", "Yoga",
    "Tour Services", "Bike Rental", "Room service", "Restaurant", "Cooking Class", "Free parking",
    "Tea/Coffee Maker in All Rooms", "Bar", "Breakfast",
  ],
  images: ["2023-07-pool.jpg", "2023-07-pool2.jpg", "2023-07-spa.jpg", "2023-07-yoga.jpg", "2023-07-room-service.jpg"].map(img),
};

export const dining = {
  header: img("2023-07-food.jpg"),
  images: [
    "2023-07-food2.jpg",
    "2023-07-food3.jpg",
    "2023-07-room-service.jpg",
    "2026-05-WhatsApp-Image-2026-05-08-at-11.20.37.jpeg",
  ].map(img),
};

const wa = (t: string) => img(`2026-05-WhatsApp-Image-2026-05-${t}.jpeg`);

export const experiences = {
  header: img("2023-07-experiences-header.jpg"),
  intro:
    "Here at The Dukuh, there are no crowded touristy scenes or busy commercial streets filled with polluted air, you'll enjoy fresh tropical beauty, authentic Balinese village scenery and architecture and take part in Hindu spiritual ceremonies that have been omnipresent in local Balinese life for thousands of years. It is our goal to nurture deeply relaxing, fun, wholesome and culturally conscious experiences that our guests will cherish for years to come.",
  groups: [
    { title: "Tours, Motor and Bike Rental", images: ["08-at-11.11.45", "08-at-10.44.22-2", "08-at-10.51.14", "08-at-10.44.21", "08-at-10.44.22", "08-at-10.44.22-1", "08-at-10.44.20"].map(wa) },
    { title: "Yoga", images: ["08-at-11.47.38", "08-at-11.00.48-1", "08-at-11.13.50", "08-at-11.00.46", "08-at-11.05.35", "08-at-11.00.48", "08-at-11.00.49"].map(wa) },
    { title: "Cultural", images: ["09-at-07.16.17", "08-at-11.10.11", "08-at-11.41.56", "08-at-11.46.39", "08-at-11.53.47", "08-at-11.34.53", "08-at-11.36.10", "08-at-11.49.05"].map(wa) },
    { title: "Fun and Sports", images: ["08-at-11.16.53", "08-at-10.51.15-1", "08-at-10.51.15"].map(wa) },
    { title: "Spa", images: ["08-at-11.25.07"].map(wa) },
  ],
};

export type Experience = {
  slug: string;
  title: string;
  header: string;
  cover: string;
  body: string[];
  images: string[];
};

export const experiencePages: Experience[] = [
  {
    slug: "wellness-yoga",
    title: "Wellness & Yoga",
    header: img("2023-12-yoga-thedukuh.jpg"),
    cover: img("2023-12-yoga-2.jpg"),
    body: [
      "Experience tranquility and rejuvenation in the heart of nature by enjoying a Rural Health Tour. Immerse yourself in the tranquil rural landscape, where wellness is seamlessly integrated into the local culture. Escape from the hustle and bustle, live an organic life, and enjoy holistic practices that improve physical, mental, and spiritual well-being.",
      "Discover the charm of rural communities as they offer a unique blend of traditional healing therapies, simple cuisine, and immersive nature experiences. Embark on a journey that not only revitalizes your body but also nourishes your soul, leaving you refreshed and connected to the rhythm of authentic rural life.",
    ],
    images: ["2023-12-yoga.jpg", "2023-12-yoga-1.jpg", "2023-12-yoga-2.jpg", "2023-12-yoga-3.jpg", "2023-12-yoga-4.jpg", "2023-12-yoga-thedukuh-1.jpg"].map(img),
  },
  {
    slug: "balinese-culture-and-living",
    title: "Balinese Culture and Living",
    header: img("2024-01-bali-culture-thedukuh.jpg"),
    cover: img("2024-01-bali-culture-thedukuh.jpg"),
    body: [
      "Immerse yourself in the enchanting world of Balinese culture and living at our Resort. Experience the vibrant colors, traditional way of life and rich traditions that make Bali truly unique. Join us for a celebration of authentic Balinese lifestyle, where every moment is a journey into the heart of this captivating island paradise.",
      "Through all of the wonderful cultural activities we offer, we hope to invite all of our lovely guests into the very heart of local Balinese life, bathe in the unique hospitality and friendliness of our Balinese folks, and experience quintessentially Balinese cultural events and excursions, such as river fishing excursion, making Balinese offering workshop, Shaman Wellness, Temple Festival, Purifications, river tubing, and beach fun!",
    ],
    images: ["08-at-11.10.11", "08-at-11.34.53", "08-at-11.36.10", "08-at-11.41.56", "08-at-11.46.39", "08-at-11.49.05"].map(wa),
  },
  {
    slug: "cooking-class",
    title: "Cooking Class",
    header: img("2024-01-cooking-class.jpg"),
    cover: img("2024-01-cooking-class-1.jpg"),
    body: [
      "Indulge in an unforgettable Authentic Cooking Lesson, straight from the heart of Bali, where culinary tradition meets a mother's warmth. Join our passionate Balinese matriarch as she shares her cherished recipes, passed down through generations.",
      "Immerse yourself in the vibrant colors and aromatic spices of Balinese cuisine, all while learning the sacred art of preparing meals that truly capture the spirit of this enchanting island. From the bustling markets to the serene kitchen setting, let the essence of Bali's culinary heritage unfold in a heartfelt journey of flavors and cultural connection.",
    ],
    images: ["2024-01-cooking-class-1.jpg", "2024-01-cooking-class-2.jpg", "2024-01-cooking-class-3.jpg", "2024-01-cooking-class-4.jpg", "2024-01-cooking-class-5.jpg"].map(img),
  },
];

// From youtube.com/@thedukuhretreat (newest first, with yoga and culture represented).
export const videos = [
  { id: "thA06PCuVNU", title: "Tropical gardens, organic living and serene surroundings" },
  { id: "00Zl2sRLl94", title: "Yoga Retreats in Bali" },
  { id: "wDX62EXzRBg", title: "Surf, Cultural Activities and Yoga in Bali" },
  { id: "iBG5vRApOxY", title: "Purification Healing Ritual" },
  { id: "Z2fzgjFRGnI", title: "Balinese Cultural Event" },
  { id: "yphgJ5vTj_c", title: "Belumbang Village Temple Festival" },
];

export const gallery = {
  header: img("2024-11-thedukuh-retreat2.jpg"),
  videoHeader: img("2024-11-thedukuh-gallery23.jpg"),
  photos: [
    "2025-04-thedukuh-yoga-retreat.jpg", "2024-11-thedukuh-gallery20.jpg", "2024-11-thedukuh-gallery18.jpg",
    "2024-11-thedukuh-gallery19.jpg", "2024-11-thedukuh-gallery1.jpg", "2024-11-thedukuh-gallery3.jpg",
    "2024-11-thedukuh-gallery4.jpg", "2024-11-thedukuh-gallery5.jpg", "2024-11-thedukuh-gallery6.jpg",
    "2025-04-WhatsApp-Image-2025-04-12-at-08.07.53.jpeg", "2025-04-WhatsApp-Image-2025-04-12-at-07.56.32-1.jpeg",
    "2024-11-thedukuh-gallery7.jpg", "2024-11-thedukuh-gallery8.jpg", "2024-11-thedukuh-gallery9.jpg",
    "2024-11-thedukuh-gallery10.jpg", "2024-11-thedukuh-gallery11.jpg", "2024-11-thedukuh-gallery12.jpg",
    "2024-11-thedukuh-gallery13.jpg", "2024-11-thedukuh-gallery14.jpg", "2024-11-thedukuh-gallery15.jpg",
    "2024-11-thedukuh-gallery16.jpg", "2024-11-thedukuh-gallery17.jpg", "2024-11-thedukuh-gallery2.jpg",
    "2024-11-thedukuh-gallery21.jpg", "2024-11-thedukuh-gallery22.jpg", "2024-11-thedukuh-gallery23.jpg",
    "2024-11-thedukuh-gallery24.jpg",
  ].map(img),
};

export const contact = {
  header: img("2023-07-header-thedukuh-1.jpg"),
  title: "Get in touch",
  body: "We are only 15 minutes walk away from the beach, surrounded by breathtakingly beautiful rice paddies and lively tropical trees and greenery.",
};
