/**
 * ============================================================================
 * WEBSITE CONFIGURATION FILE (config.js)
 * ============================================================================
 * Change the details in this single file to rebrand the entire website for a
 * new real estate client. You do NOT need to edit index.html, styles.css, or
 * script.js for standard rebranding.
 *
 * TIPS FOR EDITING:
 * - Keep quotes ("...") around text values.
 * - Keep commas (,) at the end of lines inside lists and sections.
 * - Put your own logo image inside the "assets/" folder and update `logo`.
 * ============================================================================
 */

window.SITE_CONFIG = {
  /* --------------------------------------------------------------------------
   * 1. BRAND IDENTITY & SEO
   * -------------------------------------------------------------------------- */
  businessName: "Sulien Homes",
  tagline: "Curated Luxury Homes & Verified Prime Land Across Lagos and Abuja",
  seoDescription:
    "Discover verified luxury homes, penthouses, and investment properties in Lekki, Victoria Island, Ikoyi, Ajah, and Abuja with Lekki Heights Realty.",
  logo: "assets/logo.svg",
  favicon: "assets/favicon.svg",

  /* --------------------------------------------------------------------------
   * 2. BRAND COLORS
   *    These four colors automatically style the entire website.
   *    - primary:    Deep brand color for headers, dark sections, and buttons
   *    - accent:     Warm highlight color for badges, borders, and highlights
   *    - background: Main page background color
   *    - text:       Main body text color (keep dark for readability)
   * -------------------------------------------------------------------------- */
  colors: {
    primary: "#0B1B32",
    accent: "#43d4c1ff",
    background: "#FAF9F6",
    text: "#182230",
  },

  /* --------------------------------------------------------------------------
   * 3. CONTACT & SOCIAL DETAILS
   *    - whatsapp: Digits only in international format (no "+" or spaces).
   *                Example for Nigeria: "2348012345678"
   *    - instagram: Handle with or without "@".
   * -------------------------------------------------------------------------- */
  whatsapp: "2347012638498",
  whatsappDefaultMessage:
    "Hello! I found your properties online and would like to speak with an advisor.",
  phone: "+234 800 000 0000",
  email: "hello@lekkiheightsrealty.example",
  officeAddress: "Plot 14, Admiralty Way, Lekki Phase 1, Lagos, Nigeria",
  instagram: "lekkiheightsrealty",
  instagramUrl: "https://instagram.com/lekkiheightsrealty",

  /* --------------------------------------------------------------------------
   * 4. HERO SECTION
   * -------------------------------------------------------------------------- */
  hero: {
    eyebrow: "Lagos & Abuja Prime Real Estate",
    headline: "Refined Living in Nigeria's Most Coveted Addresses",
    subheadline:
      "Verified luxury residences, waterfront penthouses, and high-yield investment properties across Lekki, Ikoyi, Victoria Island, and Abuja.",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Modern luxury villa with swimming pool and warm evening architectural lighting",
    primaryCtaText: "Chat on WhatsApp",
    secondaryCtaText: "View Listings",
  },

  /* --------------------------------------------------------------------------
   * 5. TRUST BAR STATS (3 or 4 quick numbers)
   * -------------------------------------------------------------------------- */
  stats: [
    { value: "180+", label: "Verified Homes Sold" },
    { value: "10+ Yrs", label: "Nigerian Market Experience" },
    { value: "98%", label: "Client Satisfaction Rate" },
    { value: "100%", label: "Governor's Consent & C of O" },
  ],

  /* --------------------------------------------------------------------------
   * 6. PROPERTY LISTINGS
   *    - status must be exactly "For Sale" or "For Rent" for the filter tabs.
   *    - price should include the Naira symbol (₦) and period if For Rent.
   *    - Use fast Unsplash URLs with ?auto=format&fit=crop&w=900&q=80 or
   *      local image files placed in the "assets/" folder.
   * -------------------------------------------------------------------------- */
  listings: [
    {
      title: "The Admiralty Waterfront Duplex",
      location: "Lekki Phase 1, Lagos",
      price: "₦380,000,000",
      bedrooms: 5,
      bathrooms: 6,
      size: "650 sqm",
      status: "For Sale",
      image:
        "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=900&q=80",
    },
    {
      title: "Bourdillon Skyview Penthouse",
      location: "Old Ikoyi, Lagos",
      price: "₦45,000,000 / yr",
      bedrooms: 4,
      bathrooms: 5,
      size: "480 sqm",
      status: "For Rent",
      image:
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80",
    },
    {
      title: "Eko Atlantic Oceanfront Residence",
      location: "Victoria Island, Lagos",
      price: "₦620,000,000",
      bedrooms: 4,
      bathrooms: 5,
      size: "520 sqm",
      status: "For Sale",
      image:
        "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=900&q=80",
    },
    {
      title: "Maitama Diplomatic Villa",
      location: "Maitama, Abuja",
      price: "₦540,000,000",
      bedrooms: 6,
      bathrooms: 7,
      size: "900 sqm",
      status: "For Sale",
      image:
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80",
    },
    {
      title: "Chevron Contemporary Terrace",
      location: "Chevron Drive, Lekki, Lagos",
      price: "₦165,000,000",
      bedrooms: 4,
      bathrooms: 4,
      size: "360 sqm",
      status: "For Sale",
      image:
        "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=900&q=80",
    },
    {
      title: "Sangotedo Garden Smart Residence",
      location: "Ajah, Lagos",
      price: "₦8,500,000 / yr",
      bedrooms: 3,
      bathrooms: 4,
      size: "280 sqm",
      status: "For Rent",
      image:
        "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=900&q=80",
    },
  ],

  /* --------------------------------------------------------------------------
   * 7. WHY CHOOSE US (3 or 4 benefit cards)
   *    Available icon options: "shield", "map", "key", "chart"
   * -------------------------------------------------------------------------- */
  benefits: [
    {
      icon: "shield",
      title: "100% Verified Land Titles",
      description:
        "Every property undergoes rigorous legal due diligence—Governor's Consent, C of O, and Lagos/FCDA registry checks before listing.",
    },
    {
      icon: "map",
      title: "Prime Neighborhood Access",
      description:
        "Exclusive off-market and newly completed homes in gated estates across Lekki, Ikoyi, Victoria Island, Ajah, and Maitama.",
    },
    {
      icon: "key",
      title: "Seamless Diaspora Buying",
      description:
        "Live video inspections, transparent escrow milestones, and dedicated legal coordination for Nigerians at home and abroad.",
    },
    {
      icon: "chart",
      title: "Strong Rental & Capital Yield",
      description:
        "We curate high-demand residential assets selected for long-term appreciation and reliable short-let or annual rental income.",
    },
  ],

  /* --------------------------------------------------------------------------
   * 8. HOW IT WORKS (3 simple steps)
   * -------------------------------------------------------------------------- */
  steps: [
    {
      title: "Share Your Brief on WhatsApp",
      description:
        "Tell us your preferred neighborhood, budget, and timeline. Receive a tailored shortlist within hours.",
    },
    {
      title: "Private or Virtual Inspection",
      description:
        "Tour shortlisted homes in person with a senior advisor or join a live high-definition walkthrough from anywhere.",
    },
    {
      title: "Title Verification & Handover",
      description:
        "Our partner property lawyers verify every document, structure safe payment milestones, and hand over your keys.",
    },
  ],

  /* --------------------------------------------------------------------------
   * 9. CLIENT TESTIMONIALS (3 sample reviews)
   * -------------------------------------------------------------------------- */
  testimonials: [
    {
      quote:
        "Buying in Lekki Phase 1 from London felt effortless. Their team handled live video tours and title verification with complete transparency.",
      name: "Tunde & Amaka Adebayo",
      role: "Homeowners, Lekki Phase 1",
    },
    {
      quote:
        "Zero wasted viewings. Within four days of messaging them, I inspected two penthouses in Ikoyi and signed my lease with full peace of mind.",
      name: "Chinedu Okafor",
      role: "Executive Tenant, Old Ikoyi",
    },
    {
      quote:
        "Professional, discreet, and sharp on documentation. We acquired two investment terraces in Chevron that were rented out within three weeks.",
      name: "Hauwa Ibrahim",
      role: "Real Estate Investor, Abuja",
    },
  ],

  /* --------------------------------------------------------------------------
   * 10. INQUIRY FORM ENDPOINT (Web3Forms)
   *     1. Go to https://web3forms.com and enter your client's email to get
   *        a free Access Key.
   *     2. Paste your Access Key below in `web3formsAccessKey`.
   *     3. Keep `formEndpoint` as "https://api.web3forms.com/submit".
   * -------------------------------------------------------------------------- */
  formEndpoint: "https://api.web3forms.com/submit",
  web3formsAccessKey: "YOUR_WEB3FORMS_ACCESS_KEY",
};

