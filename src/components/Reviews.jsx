// ============================================================
//  CUSTOMER REVIEWS का सारा content यहाँ है — बदलने के लिए सिर्फ़ यही फ़ाइल खोलिए
// ============================================================

// Section के text और स्वभाव
export const REVIEWS_SECTION = {
  title: "Our Customers Review", // h1
  subtitle: "jaipur ke customer kya kehte hain", // h4
  hint: "Card par click karein ya drag karke dekhein",
  showControls: true, // ← → बटन और गिनती दिखाएँ (false = छुपाएँ)
  theme: "light", // "light" (सफ़ेद cards) या "dark" (गहरे cards)
};

// हर review के fields:
//   name    : customer का नाम
//   area    : जयपुर का इलाक़ा
//   service : कौन सी service ली (नहीं चाहिए तो "" रखिए)
//   rating  : 1 से 5 तारे
//   text    : review का text
//   avatar  : फ़ोटो का रास्ता, जैसे "/images/customers/aman.jpg"
//             खाली "" रखने पर नाम के पहले अक्षर दिखेंगे
export const REVIEWS = [
  {
    name: "Aman Gupta",
    area: "Malviya Nagar",
    service: "Interior Painting",
    rating: 5,
    text: "Painting ka kaam time par khatam hua aur finish bahut smooth tha. Team ne furniture cover karke rakha, ghar bilkul saaf mila. Highly recommended!",
    avatar: "",
  },
  {
    name: "Rakesh Singh",
    area: "Vaishali Nagar",
    service: "Exterior Painting",
    rating: 5,
    text: "Baarish se pehle poore ghar ka exterior karwaya. Ek saal baad bhi rang bilkul waisa hi hai. Rate vaajib the, koi hidden charge nahi.",
    avatar: "",
  },
  {
    name: "Nidhi Chopra",
    area: "C-Scheme",
    service: "Texture Design",
    rating: 5,
    text: "Drawing room mein texture design karwaya, ab sab mehmaan tareef karte hain. Team ne design samjhakar hi kaam shuru kiya.",
    avatar: "",
  },
  {
    name: "Pinky Yadav",
    area: "Mansarovar",
    service: "Waterproofing",
    rating: 5,
    text: "Terrace ki leakage 3 saal se pareshaan kar rahi thi. Waterproofing ke baad baarish mein ek boond nahi tapki. 5-year guarantee ka bharosa mila.",
    avatar: "",
  },
  {
    name: "Parteek Mishra",
    area: "Jagatpura",
    service: "Wall Putty",
    rating: 4,
    text: "Putty ke baad walls ekdum mirror jaisi ho gayi. Paint bhi kam laga aur kaam sasta pada. Sahi salah di team ne.",
    avatar: "",
  },
  {
    name: "Rohan Sharma",
    area: "Raja Park",
    service: "Interior Painting",
    rating: 5,
    text: "Free inspection ke liye same day team aa gayi. Quotation clear tha aur kaam bhi samay par hua. Ab dukaan ka paint bhi inhi se karwaunga.",
    avatar: "",
  },
  {
    name: "Narendra Singh",
    area: "Sodala",
    service: "Wood Polish & Enamel",
    rating: 5,
    text: "Purane darwaze aur almirah polish karwaye, bilkul naye jaise lag rahe hain. Kaam karne wale log bahut professional the.",
    avatar: "",
  },
  {
    name: "Kalpit Bairva",
    area: "Tonk Road",
    service: "Exterior Painting",
    rating: 5,
    text: "Society ke 12 flats ka kaam ek saath karwaya. Sabhi members khush hain. Quality aur time, dono mein koi shikayat nahi.",
    avatar: "",
  },
];

// CardSwap के आम settings (सब screens पर एक जैसे)
export const SWAP_OPTIONS = {
  autoplay: true, // अपने-आप cards बदलें
  delay: 4500, // कितने millisecond बाद (4500 = 4.5 सेकंड)
  pauseOnHover: true, // माउस card पर हो तो रुक जाए
  draggable: true, // drag करके card हटाया जा सके
  speed: 1, // animation की रफ़्तार (0.5 = धीमा, 2 = तेज़)
  bounce: 0.35,
  parallax: 0.5,
  hoverSpread: 0.12,
  dim: 0.5,
  cardRadius: 18,
  intro: true,
};

// हर screen size के लिए अलग card size — responsive इसी से होता है
//  width/height   : card का साइज़ (px)
//  cardDistance   : हर अगला card कितना दाईं तरफ़
//  verticalDistance: हर अगला card कितना ऊपर
//  depth          : पीछे के cards कितने छोटे दिखें
//  visibleCards   : एक साथ कितने cards दिखें
export const SWAP_LAYOUTS = {
  desktop: {
    width: 440,
    height: 330,
    cardDistance: 54,
    verticalDistance: 52,
    depth: 90,
    skewAmount: 6,
    visibleCards: 4,
  },
  tablet: {
    width: 380,
    height: 320,
    cardDistance: 44,
    verticalDistance: 44,
    depth: 80,
    skewAmount: 5,
    visibleCards: 4,
  },
  mobile: {
    width: 290,
    height: 320,
    cardDistance: 22,
    verticalDistance: 28,
    depth: 60,
    skewAmount: 4,
    visibleCards: 3,
  },
};

export default {
  section: REVIEWS_SECTION,
  reviews: REVIEWS,
  options: SWAP_OPTIONS,
  layouts: SWAP_LAYOUTS,
};