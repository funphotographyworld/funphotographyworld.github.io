/* ==========================================================================
   SITE CONTENT: edit this file to change contact details, services, prices
   and reviews. Every page reads from it, so one change updates the whole site.
   ========================================================================== */

window.SITE = {
  name: "Fun Photography World",
  photographer: "Ishola Taiwo",
  nickname: "Funex",
  tagline: "Capture • Create • Preserve",

  phone: "0903 707 6305",              // how the number is shown on the site
  phoneIntl: "+2349037076305",         // same number for the "tap to call" link
  whatsapp: "2349037076305",           // digits only, country code first, no +
  email: "itaiwo707@gmail.com",
  location: "Ibadan, Nigeria",
  serviceArea: "Based in Ibadan. Shoots across most states in Nigeria, especially Lagos.",

  // Social profiles. "name" is shown on the site; paste the profile link into "url".
  // While "url" is empty the name shows as plain text (not clickable).
  instagram: { name: "@fun_photography_world",  url: "https://www.instagram.com/fun_photography_world/" },
  tiktok:    { name: "@fun_photography_world1", url: "https://www.tiktok.com/@fun_photography_world1" },
  facebook:  { name: "Funex Photographic World", url: "https://www.facebook.com/share/1cY8NzZstA/" },

  // Message that pre-fills when someone taps a WhatsApp button
  whatsappMessage: "Hello Fun Photography World, I'd like to ask about a photoshoot."
};

/* Services. "price" is free text: leave as "Packages on request" or write e.g.
   "From ₦85,000". "image" is any photo path from the assets folder.
   "samples" is the portfolio category opened by the "See samples" button;
   leave it out and the button is hidden. */
window.SERVICES = [
  {
    id: "babies-birthdays",
    samples: "babies-birthdays",
    name: "Babies & Birthdays",
    image: "assets/img/portfolio/babies-birthdays/half-hey-01-thumb.webp",
    text: "Newborn, half-birthday and birthday shoots on themed sets, styled around your little one.",
    price: "Packages on request"
  },
  {
    id: "milestones",
    samples: "milestones",
    name: "Graduation & Milestones",
    image: "assets/img/portfolio/milestones/convocation-01-thumb.webp",
    text: "Convocation, NYSC, call to bar and career portraits that mark the work it took to get there.",
    price: "Packages on request"
  },
  {
    id: "portraits",
    samples: "portraits",
    name: "Portraits",
    image: "assets/img/portfolio/portraits/red-lace-01-thumb.webp",
    text: "Studio and outdoor portraits, from gele and agbada to quiet everyday elegance.",
    price: "Packages on request"
  },
  {
    id: "fashion-beauty",
    samples: "fashion-beauty",
    name: "Fashion & Beauty",
    image: "assets/img/portfolio/fashion-beauty/bantu-denim-02-thumb.webp",
    text: "Styled looks, hair and makeup showcases, and content for brands and creators.",
    price: "Packages on request"
  },
  {
    id: "couples-weddings",
    samples: "couples-weddings",
    name: "Couples & Weddings",
    image: "assets/img/portfolio/couples-weddings/blue-wedding-01-thumb.webp",
    text: "Pre-wedding, engagement and wedding-day portraits of the two of you.",
    price: "Packages on request"
  },
  {
    id: "prints-photobooks",
    name: "Prints & Photobooks",
    image: "assets/img/services/prints-photobooks.webp",
    text: "Framed prints and printed photobooks of your favourite pictures from any shoot.",
    price: "Priced by size and finish"
  }
];

/* Client reviews shown on the site. Clients send reviews through the Reviews page
   (they arrive on WhatsApp). Add the ones she approves here, newest first:

  {
    rating: 5,                         // 1 to 5 stars
    quote: "What the client wrote.",
    name: "Client's name",
    occasion: "Half-birthday shoot",   // optional
    date: "2026-11"                    // optional, year-month
  },

   The average rating is worked out automatically. While the list is empty,
   the site invites visitors to leave the first review. */
window.TESTIMONIALS = [
];

/* Portfolio categories (photos themselves live in portfolio-data.js).
   "intro" is the line shown above each gallery on the Portfolio page. */
window.CATEGORIES = [
  { id: "babies-birthdays", name: "Babies & Birthdays",
    intro: "Newborns, half-birthdays, first birthdays and grown-up birthday glam, on sets styled for the occasion." },
  { id: "milestones", name: "Graduation & Milestones",
    intro: "Convocation, NYSC, call to bar and career portraits that mark the work it took to get there." },
  { id: "portraits", name: "Portraits",
    intro: "Studio and outdoor portraits, from gele and agbada to quiet everyday elegance." },
  { id: "fashion-beauty", name: "Fashion & Beauty",
    intro: "Styled looks, hair and makeup showcases, and content for brands and creators." },
  { id: "couples-weddings", name: "Couples & Weddings",
    intro: "Pre-wedding, engagement and wedding-day portraits of the two of you." }
];
