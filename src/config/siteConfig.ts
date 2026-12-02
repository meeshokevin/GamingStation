/**
 * Central brand + business configuration.
 * Everything client-facing lives here so pricing, numbers, links and the
 * games library can be updated in seconds without touching components.
 */

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://gamingstation.vercel.app";

export const siteConfig = {
  brand: {
    name: "Gaming Station",
    legalName: "Gaming Station — PS5 Game Zone & Rentals",
    tagline: "Play • Chill • Repeat",
    rentalTagline: "Play • Rent • Enjoy",
    description:
      "V.V. Nagar's premier PS5 game zone on ISKCON Road. PS5 gaming from ₹49/hour on 55-inch 4K screens, a Logitech G29 racing simulator, couch multiplayer and PS5 home rentals in Anand, Gujarat.",
    foundingLocation: "Vallabh Vidyanagar, Anand, Gujarat",
  },

  contact: {
    primaryPhone: "+91 9099298708",
    primaryPhoneRaw: "919099298708",
    primaryTel: "+919099298708",
    secondaryPhone: "+91 8141063363",
    secondaryPhoneRaw: "918141063363",
    secondaryTel: "+918141063363",
    whatsappDisplay: "+91 90992 98708",
  },

  location: {
    label: "ISKCON Road, V.V. Nagar, Anand",
    street: "ISKCON Road",
    locality: "Vallabh Vidyanagar (V.V. Nagar)",
    region: "Anand",
    state: "Gujarat",
    postalCode: "388120",
    country: "IN",
    /** Address-derived query — replace with the exact maps.app.goo.gl link from the IG bio when available. */
    mapsQuery:
      "Gaming Station, ISKCON Road, Vallabh Vidyanagar, Anand, Gujarat 388120",
    get embedUrl() {
      return `https://www.google.com/maps?q=${encodeURIComponent(
        this.mapsQuery,
      )}&output=embed`;
    },
    get directionsUrl() {
      return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
        this.mapsQuery,
      )}`;
    },
  },

  social: {
    instagramHandle: "@gamingstation50",
    instagramUrl: "https://www.instagram.com/gamingstation50",
  },

  offers: {
    hourlyPrice: 49,
    hourlyPriceLabel: "₹49",
    hourlyUnit: "/hour",
    gta6Title: "GTA 6 Pre-Booking Open Now",
  },

  nav: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Games", href: "#games" },
    { label: "Pricing", href: "#pricing" },
    { label: "GTA 6", href: "#gta6" },
    { label: "Gallery", href: "#gallery" },
    { label: "Location", href: "#location" },
  ],

  trustStrip: [
    { value: "₹49/hr", label: "PS5 Gaming" },
    { value: "55-inch", label: "4K Wall-Mounted TVs" },
    { value: "Logitech G29", label: "Force-Feedback Racing Sim" },
    { value: "Home Rentals", label: "PS5 On Demand" },
  ],

  zones: [
    {
      id: "ps5",
      name: "PS5 Console & Multiplayer Zone",
      kicker: "The main arena",
      description:
        "Wall-mounted 55-inch 4K screens, ambient neon lighting and deep-cushion lounge seating. Go solo on a DualSense, or bring the squad for couch co-op nights.",
      points: [
        "PlayStation 5 + DualSense controllers",
        "55-inch 4K wall-mounted displays",
        "Couch multiplayer — play together",
      ],
      cta: "Book PS5 Slot (₹49/Hr)",
      template: "ps5Slot" as const,
      accent: "from-violet-600/30 via-purple-700/10 to-transparent",
      icon: "gamepad" as const,
    },
    {
      id: "racing",
      name: "Logitech G29 Racing Simulator",
      kicker: "Hands on the wheel",
      description:
        "Force feedback, real pedals and a 55-inch screen. Feel every kerb in Forza Horizon 5 and racing titles — the closest thing to a track day in Anand.",
      points: [
        "Logitech G29 wheel + pedals",
        "Force-feedback steering",
        "Forza Horizon 5 and racing library",
      ],
      cta: "Book Racing Wheel Slot",
      template: "racing" as const,
      accent: "from-sky-500/30 via-blue-700/10 to-transparent",
      icon: "steering" as const,
    },
    {
      id: "rental",
      name: "PS5 Home Rentals",
      kicker: "Play • Rent • Enjoy",
      description:
        "Hostel night, house party or a lazy weekend? Rent a PS5 with controllers and pre-loaded games, and turn your living room into the game zone.",
      points: [
        "Console + DualSense controllers",
        "Cables and top pre-loaded games",
        "Daily and weekend rental plans",
      ],
      cta: "Inquire for PS5 Rental",
      template: "rental" as const,
      accent: "from-fuchsia-600/30 via-pink-700/10 to-transparent",
      icon: "home" as const,
    },
  ],

  games: [
    {
      title: "Grand Theft Auto VI",
      short: "GTA 6",
      category: "Action/Open-World",
      badge: "Pre-Booking Open",
      note: "Lock your priority slot before launch.",
      gradient: "from-fuchsia-600/50 via-purple-700/25 to-transparent",
      featured: true,
    },
    {
      title: "Forza Horizon 5",
      short: "Forza 5",
      category: "Racing",
      badge: "G29 Ready",
      note: "Best with the Logitech G29 wheel.",
      gradient: "from-sky-500/50 via-blue-700/25 to-transparent",
      featured: false,
    },
    {
      title: "EA Sports FC 25",
      short: "FC 25",
      category: "Sports",
      badge: "Squad Favourite",
      note: "4-player couch matches on request.",
      gradient: "from-emerald-500/40 via-teal-700/20 to-transparent",
      featured: false,
    },
    {
      title: "WWE 2K25",
      short: "WWE 2K25",
      category: "Sports",
      badge: "Couch Co-op",
      note: "Royal Rumble nights with the squad.",
      gradient: "from-amber-500/40 via-orange-700/20 to-transparent",
      featured: false,
    },
    {
      title: "Mortal Kombat 1",
      short: "MK1",
      category: "Fighting",
      badge: "1v1",
      note: "Settle it on the big screen.",
      gradient: "from-red-500/40 via-rose-700/20 to-transparent",
      featured: false,
    },
    {
      title: "Gran Turismo 7",
      short: "GT7",
      category: "Racing",
      badge: "Wheel Support",
      note: "Precision racing on the rig.",
      gradient: "from-indigo-500/40 via-blue-700/20 to-transparent",
      featured: false,
    },
    {
      title: "Call of Duty: Black Ops 6",
      short: "BO6",
      category: "Action/Open-World",
      badge: "Multiplayer",
      note: "Split-screen sessions available.",
      gradient: "from-slate-400/30 via-zinc-700/20 to-transparent",
      featured: false,
    },
    {
      title: "Marvel's Spider-Man 2",
      short: "Spider-Man 2",
      category: "Action/Open-World",
      badge: "Single Player",
      note: "A visual showcase on the 55-inch.",
      gradient: "from-rose-500/40 via-red-700/20 to-transparent",
      featured: false,
    },
  ],

  gameCategories: ["All", "Action/Open-World", "Racing", "Sports", "Fighting"],

  pricing: [
    {
      id: "hourly",
      name: "Hourly PS5 Session",
      price: "₹49",
      unit: "/ hour",
      tagline: "The viral walk-in offer",
      badge: "Most Popular",
      highlight: true,
      features: [
        "PlayStation 5 console",
        "Massive 55-inch 4K TV",
        "DualSense controller",
        "Full games library access",
      ],
      cta: "Book ₹49/Hr Slot",
      template: "ps5Slot" as const,
    },
    {
      id: "racing",
      name: "Racing Simulator Session",
      price: "Custom",
      unit: "ask on WhatsApp",
      tagline: "Logitech G29 rig",
      badge: "Sim Racing",
      highlight: false,
      features: [
        "Logitech G29 wheel + pedals",
        "Force-feedback driving",
        "55-inch race screen",
        "Forza Horizon 5 & racing titles",
      ],
      cta: "Book Racing Slot",
      template: "racing" as const,
    },
    {
      id: "squad",
      name: "Squad & Group Booking",
      price: "Group rates",
      unit: "special pricing",
      tagline: "Bring the whole squad",
      badge: "2–4+ Players",
      highlight: false,
      features: [
        "Multi-controller couch co-op",
        "FC 25, WWE 2K25, MK1 nights",
        "Extra controllers on request",
        "Flexible group time slots",
      ],
      cta: "Get Squad Rates",
      template: "squad" as const,
    },
    {
      id: "rental",
      name: "PS5 Home Rental",
      price: "Daily",
      unit: "& weekend plans",
      tagline: "Play • Rent • Enjoy",
      badge: "Take It Home",
      highlight: false,
      features: [
        "PS5 console + controllers",
        "Cables and setup guidance",
        "Top games pre-loaded",
        "ID & deposit terms on WhatsApp",
      ],
      cta: "Check Rental Plans",
      template: "rental" as const,
    },
  ],

  bookingTypes: [
    "PS5 ₹49/Hr Slot",
    "Logitech G29 Racing Wheel",
    "Multiplayer Squad",
    "PS5 Home Rental",
    "GTA 6 Pre-Booking",
  ],

  faqs: [
    {
      q: "Is PS5 gaming really ₹49 per hour?",
      a: "Yes. Our headline hourly rate starts at ₹49 per hour for a PS5 session including a 55-inch 4K screen, a DualSense controller and access to our games library. Racing wheel, squad and rental plans are priced separately — message us on WhatsApp for the exact rate for your slot.",
    },
    {
      q: "How do PS5 home rentals work and what ID or deposit is needed?",
      a: "Message us on WhatsApp with your dates and location in or around Anand. We confirm availability, rental duration and the refundable security deposit, and share the exact ID requirements (usually a government photo ID) before pickup. The console, controllers, cables and pre-loaded games are included.",
    },
    {
      q: "Can I walk in directly or do I need to pre-book?",
      a: "Walk-ins are welcome on ISKCON Road, but evenings and weekends fill up fast. Pre-booking on WhatsApp is the safest way to lock your preferred screen and time slot — especially for groups of three or more.",
    },
    {
      q: "How do I pre-book GTA 6?",
      a: "Tap any GTA 6 pre-booking button and send us the pre-filled WhatsApp message with your name and preferred time. We will register your priority slot and confirm the details on launch.",
    },
    {
      q: "Where exactly on ISKCON Road, V.V. Nagar are you located?",
      a: "Gaming Station is on ISKCON Road in Vallabh Vidyanagar (V.V. Nagar), Anand, Gujarat — a short ride from the colleges and the ISKCON temple. Use the Get Directions button for turn-by-turn navigation.",
    },
    {
      q: "Do you support multiplayer gaming with friends?",
      a: "Absolutely. Couch multiplayer is our speciality — FC 25, WWE 2K25, Mortal Kombat 1 and more. Tell us your group size on WhatsApp and we will arrange extra controllers and a slot that fits everyone.",
    },
  ],

  /**
   * Real, consented customer reviews go here (name + area + quote).
   * Leave empty until you have permission to publish them — the gallery
   * section renders honest "what to expect" cards when this is empty.
   */
  testimonials: [] as {
    quote: string;
    author: string;
    detail: string;
  }[],

  policies: {
    privacy: {
      title: "Privacy Policy",
      updated: "Last updated: December 2026",
      sections: [
        {
          heading: "What we collect",
          body: "This website does not use accounts, tracking pixels or advertising cookies. The booking form runs entirely in your browser — your name, phone number, date and game preference are never sent to or stored on our servers. They are only placed into a WhatsApp message that you choose to send.",
        },
        {
          heading: "How your details are used",
          body: "If you contact us on WhatsApp or by phone, we use your name and number only to confirm and manage your booking, and to respond to your enquiry. We do not sell or share your details with third parties.",
        },
        {
          heading: "Third-party services",
          body: "WhatsApp (Meta) processes messages you send us under its own privacy policy. The embedded map is served by Google Maps and may set its own cookies when loaded. Instagram content is linked, not embedded.",
        },
        {
          heading: "Your choices",
          body: "You can ask us to delete your booking conversation at any time by messaging either of our phone numbers. Since we do not store form data on this site, there is no account to delete.",
        },
      ],
    },
    terms: {
      title: "Terms & Rental Policy",
      updated: "Last updated: December 2026",
      sections: [
        {
          heading: "Bookings & slots",
          body: "Slots are confirmed on WhatsApp on a first-come basis. Please arrive on time; sessions are counted from your booked start time. Group and racing-wheel bookings depend on availability and are confirmed in chat.",
        },
        {
          heading: "Pricing",
          body: "The ₹49/hour rate applies to standard PS5 sessions. Racing simulator, squad packages and PS5 home rentals are quoted separately on WhatsApp. Prices may change for peak hours, holidays and special events, and the rate confirmed in chat is final.",
        },
        {
          heading: "PS5 home rentals",
          body: "Rentals require a government photo ID and a refundable security deposit. The console, controllers and cables must be returned in the same condition. Late returns, missing accessories or damage may be charged against the deposit. Exact rental terms are shared before pickup.",
        },
        {
          heading: "Care of equipment",
          body: "Please handle consoles, controllers and the racing wheel with care. Food and drinks are not allowed near the equipment. Any deliberate damage may be charged at replacement cost.",
        },
        {
          heading: "Liability",
          body: "Gaming Station is not responsible for personal belongings left on the premises. GTA 6 pre-booking registers interest and priority; launch dates and availability follow the publisher's schedule.",
        },
      ],
    },
  },
} as const;

export type GameCategory = (typeof siteConfig.gameCategories)[number];
export type SiteConfig = typeof siteConfig;
