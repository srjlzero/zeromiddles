import brandLogo from "./assets/blk.svg";
import heroImage from "./assets/heroPng.png";
import founderDesktopImage from "./assets/founder1.png";
import founderMobileImage from "./assets/founder1.jpeg";

/*
  ============================================================
  ZERO MIDDLES — EDIT ALL WEBSITE CONTENT HERE
  ------------------------------------------------------------
  Change any text, image, link, service card, testimonial, or
  contact setting below. No need to touch App.jsx for normal edits.
  ============================================================
*/

export const site = {
  brandName: "Zero Middles",
  logo: brandLogo,

  /* ---- HEADER NAVIGATION ---- */
  navCta: "GET STARTED",
  navigation: [
    { label: "Home", href: "#hero" },
    { label: "Services", href: "#projects" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact-form" },
  ],
  mobileMenuNote: "Thoughtful living, made simpler.",

  /* ---- 1. HERO ---- */
  hero: {
    firstLine: "One Platform",
    secondLine: "for simplified living.",
    description:
      "Discover a smarter way to access everyday services. From real estate and mobility to food, travel, shopping and home services, Zero Middles brings everything together through one connected platform.",
    buttonText: "EXPLORE OUR SERVICES",
    buttonHref: "#projects",
    image: heroImage,
    imageAlt: "Zero Middles services illustration",
  },

  /* ---- 2. SERVICES ---- */
  servicesSection: {
    eyebrow: "EVERYDAY NEEDS, THOUGHTFULLY CONNECTED",
    headingStart: "Services for a",
    headingAccent: "Better Everyday",
    description: "Explore the services that bring more ease to everyday life.",
  },
  services: [
    {
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1100&q=90",
      title: "Property & Real Estate",
      subtitle: "Sales, Rentals, Leasing, Management",
    },
    {
      image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1100&q=90",
      title: "Mobility & Transportation",
      subtitle: "Cab Booking, Self-Drive, Car Rentals, Airport Transfers",
    },
    {
      image: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1100&q=90",
      title: "Food & Daily Essentials",
      subtitle: "Food Delivery, Quick Commerce, Groceries, E-Commerce",
    },
    {
      image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1100&q=90",
      title: "Home & Personal Services",
      subtitle: "Cleaning, Maintenance, Maid Services, Cook Services, Beauty Care",
    },
    {
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1100&q=90",
      title: "Travel, Hotels & Stays",
      subtitle: "Flights, Hotels, Homestays, Vacation Rentals, Trip Packages",
    },
    {
      image: "https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=1100&q=90",
      title: "Emergency & Healthcare",
      subtitle: "Ambulance, Medical Transport, Emergency Assistance, Hospital Transfers",
    },
  ],

  /* ---- 3. ABOUT ---- */
  about: {
    title: "About Zero Middles",
    paragraphs: [
      "Zero Middles is building a connected ecosystem that brings essential services together under one platform. Our vision is to simplify the way people discover, access and experience everyday services. By combining technology, convenience and managed service experiences, we aim to create a more transparent, efficient and connected way of living. From finding the right home to managing everyday needs, Zero Middles is designed to bring more of life together in one place.",
    ],
    linkText: "EXPLORE OUR SERVICES",
    linkHref: "#projects",
  },

  /* ---- 4. FOUNDER ---- */
  founder: {
    name: "Kartik Yadav",
    summary:
      "Zero Middles was founded on the belief that accessing everyday services should be simpler, more efficient and more connected. Driven by a vision to bring multiple essential services under one unified ecosystem, we combine technology, operational excellence and customer focused experiences to create a platform that connects people with the solutions they need, making everyday living more convenient and seamless.",
    role: "Founder, Zero Middles",
    buttonText: "LET'S BUILD TOGETHER",
    buttonHref: "https://kartikyadav.me/",
    desktopImage: founderDesktopImage,
    mobileImage: founderMobileImage,
    imageAlt: "Kartik Yadav, founder of Zero Middles",
  },

  /* ---- 5. TESTIMONIALS ---- */
  testimonialsSection: {
    headingStart: "Experiences That Speak",
    headingAccent: "for Themselves",
  },
  testimonials: [
    {
      name: "Buyer Name",
      quote:
        "Every conversation felt thoughtful, clear, and genuinely personal. The team listened closely and understood our priorities. Their guidance made each decision feel simple. We always felt supported throughout the journey.",
    },
    {
      name: "Client Name",
      quote:
        "Every detail received thoughtful care and attention. We felt informed, supported, and confident throughout. Their advice made complex choices feel much simpler. The entire process felt calm and reassuring.",
    },
    {
      name: "Homeowner Name",
      quote:
        "Their approach felt thoughtful, warm, and refreshingly clear. They understood what truly makes somewhere special. We found a place that feels right.",
    },
  ],

  /* ---- 6. CONTACT FORM ---- */
  contact: {
    eyebrow: "LET'S BEGIN",
    titleFirstLine: "Start a",
    titleAccent: "conversation",
    formHeading: "YOUR DETAILS",
    requiredNote: "* REQUIRED",
    formEndpointBase: "https://formsubmit.co/",
    formEndpoint: "https://formsubmit.co/business@zeromiddles.com",
    formSubject: "New website enquiry — Zero Middles",
    submitText: "SEND ENQUIRY",
    submitNote: "We’ll be in touch soon.",
    interestOptions: ["Business", "Careers", "Help & Support"],
    interestEmails: {
      Business: "business@zeromiddles.com",
      Careers: "careers@zeromiddles.com",
      "Help & Support": "help@zeromiddles.com",
    },
  },

  /* ---- 7. SOCIAL LINKS ---- */
  socials: [
    { label: "Instagram", network: "instagram", href: "https://www.instagram.com/zeromiddles/" },
    { label: "Facebook", network: "facebook", href: "https://www.facebook.com/zeromiddles" },
    { label: "Threads", network: "threads", href: "https://www.threads.net/@zeromiddles" },
    { label: "YouTube", network: "youtube", href: "https://www.youtube.com/@zeromiddles" },
    { label: "LinkedIn", network: "linkedin", href: "https://www.linkedin.com/company/zeromiddles/" },
    { label: "X", network: "x", href: "https://x.com/zeromiddles" },
    { label: "WhatsApp", network: "whatsapp", href: "https://wa.me/919816667699" },
  ],

  /* ---- 8. FOOTER ---- */
  footer: {
    copyrightName: "Zero Middles",
    ctaLabel: "GET STARTED",
    contactLabel: "CONTACT",
    backToTopLabel: "BACK TO TOP",
  },
};
