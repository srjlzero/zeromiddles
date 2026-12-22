/*
  ZERO MIDDLES — EASY CONTENT EDITING
  ----------------------------------
  Change the text, links, property cards, testimonials and contact details here.
  You do not need to edit App.jsx for normal content updates.
*/

export const site = {
  brandName: "Zero Middles",
  hero: {
    firstLine: "One Platform ",
    secondLine: "for simplified living.",
    button: "EXPLORE OUR SERVICES",
  },
  navigationButton: "GET STARTED",
  navigation: [
    { label: "Home", href: "#hero" },
    { label: "Services", href: "#projects" },
    { label: "About", href: "#about" },
    // { label: "Testimonials", href: "#testimonials" },
    { label: "Contact", href: "#contact-form" },
    { label: "Socials", href: "#stay-in-touch" },
  ],
  contact: {
    email: "hello@zeromiddles.com",
    gmail: "hello@zeromiddles.com",
    phone: "+919816667699",
    website: "https://zeromiddles.com",
    whatsapp: "https://wa.me/919816667699",
    formEndpoint: "https://formsubmit.co/hello@zeromiddles.com",
  },
  about: {
    eyebrow: "About Zero Middles",
    paragraphs: [
      "Zero Middles is building a connected ecosystem that brings essential services together under one platform. Our vision is to simplify the way people discover, access and experience everyday services. By combining technology, convenience and managed service experiences, we aim to create a more transparent, efficient and connected way of living. From finding the right home to managing everyday needs, Zero Middles is designed to bring more of life together in one place.",
    ],
    linkText: "EXPLORE OUR SERVICES",
  },
  founder: {
    // eyebrow: "Meet the Founder",
    name: "Kartik  Yadav",
    summary: "Zero Middles was founded on the belief that accessing everyday services should be simpler, more efficient and more connected. Driven by a vision to bring multiple essential services under one unified ecosystem, we combine technology, operational excellence and customer focused experiences to create a platform that connects people with the solutions they need, making everyday living more convenient and seamless.",
    role: "Founder, Zero Middles",
    button: "LET'S CONNECT",
    // Replace this URL with your own portrait when you are ready.
    image: "/founder1.png",
  },
  testimonials: [
    {
      name: "Buyer Name",
      quote: "Every conversation felt thoughtful, clear, and genuinely personal. The team listened closely and understood our priorities. Their guidance made each decision feel simple. We always felt supported throughout the journey.",
      // detail: "Property client · Sample testimonial",
    },
    {
      name: "Client Name",
      quote: "Every detail received thoughtful care and attention. We felt informed, supported, and confident throughout. Their advice made complex choices feel much simpler. The entire process felt calm and reassuring.",
      // detail: "Property client · Sample testimonial",
    },
    {
      name: "Homeowner Name",
      quote: "Their approach felt thoughtful, warm, and refreshingly clear. They understood what truly makes somewhere special. We found a place that feels right.",
      // detail: "Property client · Sample testimonial",
    },
  ],
  properties: [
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
  socials: [
    { label: "Instagram", network: "instagram", href: "https://www.instagram.com/zeromiddles/" },
    { label: "Facebook", network: "facebook", href: "https://www.facebook.com/zeromiddles" },
    { label: "Threads", network: "threads", href: "https://www.threads.net/@zeromiddles" },
    { label: "YouTube", network: "youtube", href: "https://www.youtube.com/@zeromiddles" },
    { label: "LinkedIn", network: "linkedin", href: "https://www.linkedin.com/company/zeromiddles/" },
    { label: "X", network: "x", href: "https://x.com/zeromiddles" },
    { label: "Email", network: "mail", href: "mailto:hello@zeromiddles.com" },
    { label: "WhatsApp", network: "whatsapp", href: "https://wa.me/919816667699" },
  ],
  footer: {
    // tagline: "Curated homes & exceptional places",
    joinLinkText: "GET STARTED",
    copyrightName: "Zero Middles",
    websiteLabel: "zeromiddles.com",
    whatsappLabel: "WhatsApp Business",
    // getInTouchLabel: "Get in touch",
    contactLabel: "CONTACT",
    backToTopLabel: "BACK TO TOP",
  },
};

export const enquiryOptions = [
  "Property & Real Estate",
  "Mobility & Transportation",
  "Food & Daily Essentials",
  "Home & Personal Services",
  "Travel, Hotels & Stays",
  "Emergency & Healthcare",
];
