// Case studies for the client sites. Only process and decisions are told here: no results figures, and only
// features that can be seen on the live sites. Add numbers later only if they can be backed up.

export type Node = { label: string; kids?: Node[] };

export type Case = {
  slug: string;
  /** False when there is no case study page for this project. */
  study?: false;
  name: string;
  year: string;
  kind: string;
  tint: string;
  url: string;
  w: number;
  h: number;
  alt: string;
  /** One sentence, used on the home page and as the case study's standfirst. */
  text: string;
  meta: [string, string][];
  challenge?: { intro: string; needs: string[] };
  audience?: { intro: string; groups: [string, string][] };
  research?: { title: string; points: string[] };
  strategy?: { title: string; text: string }[];
  structure?: { intro: string; tree: Node[] };
  design?: { title: string; points: string[] }[];
  build?: string[];
  decisions?: { problem: string; answer: string }[];
  lessons?: string[];
};

export const CASES: Case[] = [
  {
    slug: "primolegno",
    name: "Primolegno",
    year: "2024",
    kind: "Showcase site",
    tint: "#8a5a35",
    url: "https://primolegno.ma/",
    w: 1200,
    h: 750,
    alt: "Primolegno collections page: a black lacquered door, an oak door and walnut wall panels",
    text: "A showcase for a luxury joinery brand: doors, wall panels and hotel projects, written for architects.",
    meta: [
      ["Client", "Primo Legno"],
      ["Industry", "Luxury interiors and architectural woodwork"],
      ["Type", "Brand website and project portfolio"],
      ["Timeline", "4 months"],
      ["My role", "Senior Product Designer"],
      ["Company", "Evermore Digital"],
    ],
    challenge: {
      intro: "Primo Legno makes high-end architectural woodwork. The site had to look and read like the product: considered, unhurried and precise.",
      needs: [
        "Carry the brand’s premium position and show the quality of the craft.",
        "Present several collections (doors, kitchens, wardrobes, woodwork) without turning them into a catalogue.",
        "Speak to architects, interior designers and luxury homeowners, who each look for different things.",
        "Give the flagship store and showroom a place online.",
        "Stand next to international luxury brands without copying them.",
      ],
    },
    audience: {
      intro: "Three groups use the site for different jobs, so every page had to work for a quick look and for careful study.",
      groups: [
        ["Architects and interior designers", "Look for materials, finishes and technical detail they can specify, and for finished projects to judge the work by."],
        ["Luxury homeowners", "Look for inspiration and for proof of craftsmanship before they visit the showroom."],
        ["Contractors and project managers", "Need to find a collection and its specifications quickly."],
      ],
    },
    research: {
      title: "What I looked at",
      points: [
        "Luxury furniture and interior design sites from around the world, including Poliform and Boffi, and the local Moroccan competition.",
        "The gap I found: most sites list products. Few tell a story about the work, so storytelling and pace became the way to stand out.",
        "The brand’s values, which the design had to carry: authenticity, refinement, craftsmanship and innovation.",
      ],
    },
    strategy: [
      { title: "Images lead", text: "Large, high-quality photography and video show the product in real rooms. Text supports the image, not the other way round." },
      { title: "Every page tells the story", text: "Craft and quality are part of each collection page, not a single page about the company." },
      { title: "A short path to the product", text: "From inspiration to a collection and its details in a few clicks, with no dead ends." },
      { title: "Feeling before specification", text: "The first screens create the feeling of the brand. The technical detail comes after." },
    ],
    structure: {
      intro: "One flat menu, with the collections as the only branch. The site map follows how visitors think: who they are, what is made, what has been built, where to see it.",
      tree: [
        { label: "Accueil" },
        { label: "À propos" },
        {
          label: "Collections",
          kids: [{ label: "Portes résidentielles" }, { label: "Portes techniques" }, { label: "Boiserie" }, { label: "Cuisines" }, { label: "Placards et dressings" }],
        },
        { label: "Projets" },
        { label: "Flagship store" },
        { label: "Inspirations" },
        { label: "Contact" },
      ],
    },
    design: [
      { title: "Visual language", points: ["Minimal and quiet, with rich wood tones against neutral grounds.", "A modern serif paired with a clean sans-serif, which also suits the French copy.", "Photography that shows texture, detail and context."] },
      { title: "Home page", points: ["A full-screen image and a short brand message open the page.", "A grid of collections follows, so the range is visible straight away.", "A section on the craft explains how the work is made."] },
      { title: "Collection pages", points: ["An overview with large images and a short description of the collection.", "Galleries with large images, and the technical specifications for people who need them."] },
      { title: "Projects", points: ["Finished work grouped by type: residential, commercial and hospitality."] },
      { title: "Phones", points: ["The same layouts, rebuilt for touch and for the weight of the images, with images loading progressively."] },
    ],
    build: [
      "Built on WordPress with custom development.",
      "Designed and prototyped in Figma, with a shared component library so new pages stay consistent.",
      "Design reviews with the client during the work, not only at the end.",
      "Search optimisation and analytics set up for the launch.",
    ],
    decisions: [
      { problem: "Feeling premium without being hard to use", answer: "A restrained interface where the image is the star, with the same simple navigation on every page." },
      { problem: "Showing craftsmanship on a screen", answer: "High-resolution photography and close-ups of materials and finishes." },
      { problem: "Heavy images on phones", answer: "Progressive loading and lighter interactions, so the site stays fast without losing the images." },
    ],
    lessons: [
      "Premium experiences are made of details. Spacing, image quality and speed matter more than extra features.",
      "For a luxury brand, photography is the content. The design’s job is to give it room.",
      "Rich media and speed are a constant trade-off, and speed should win when they conflict.",
    ],
  },
  {
    slug: "medicpro",
    name: "MedicPro",
    year: "2024",
    kind: "Accessible site",
    tint: "#7b2d8e",
    url: "https://www.medicpro.ma/",
    w: 1200,
    h: 750,
    alt: "MedicPro page on upper-limb prosthetics with a photo of a smiling patient",
    text: "An accessible site for a prosthetics and orthotics provider, written for patients and their families.",
    meta: [
      ["Client", "MedicPro"],
      ["Industry", "Healthcare: prosthetics and orthotics"],
      ["Type", "Patient education website"],
      ["Timeline", "4 months"],
      ["My role", "Senior Product Designer"],
      ["Company", "Evermore Digital"],
    ],
    challenge: {
      intro: "MedicPro fits prosthetics, orthoses and orthopedic insoles. Most visitors arrive at a hard moment in their lives, and the site has to be calm, clear and honest.",
      needs: [
        "Explain prosthetic and orthotic solutions to patients and their families in plain language.",
        "Build trust in a sensitive field.",
        "Show what the treatment process looks like, step by step.",
        "Show before-and-after stories while protecting patients’ privacy.",
        "Give healthcare professionals the technical information they need.",
        "Be accessible to people with disabilities, who are the core audience.",
      ],
    },
    audience: {
      intro: "The decision is rarely made by one person, and each person reads the site in a different state of mind.",
      groups: [
        ["Patients", "Need clear, hopeful information about options and outcomes, often while adjusting to a life change."],
        ["Families", "Need support information and realistic expectations, so they can help with the decision."],
        ["Healthcare professionals", "Need technical specifications and resources they can refer patients to."],
        ["Insurance providers", "Need clear documentation of what a treatment involves."],
      ],
    },
    research: {
      title: "What I looked at",
      points: [
        "International prosthetics companies, including Ottobock, Össur and Proteor, and healthcare sites known for good patient communication.",
        "Accessibility standards for medical websites, which became requirements for the design: keyboard use, screen readers, contrast, scalable text and large click targets.",
        "The gap: most competitors speak to professionals first. A patient-centred, empathetic voice was the opening.",
      ],
    },
    strategy: [
      { title: "Empathy first", text: "Every screen was designed with the visitor’s emotional state in mind." },
      { title: "Hope, with honesty", text: "Focus on what people can do, and be straight about timelines and expectations." },
      { title: "Accessible by default", text: "Universal design from the first wireframe, not a layer added at the end." },
      { title: "Credibility through clarity", text: "Trust comes from plain explanation and a professional presentation, not from claims." },
    ],
    structure: {
      intro: "The menu is organised by body area, which is how patients describe their need. Resources sit in their own branch, so education never competes with the product pages.",
      tree: [
        { label: "Accueil" },
        { label: "Solutions prothèses", kids: [{ label: "Membres supérieurs" }, { label: "Membres inférieurs" }] },
        { label: "Solutions orthèses", kids: [{ label: "Tronc" }, { label: "Membres supérieurs" }, { label: "Membres inférieurs" }] },
        { label: "Semelles orthopédiques" },
        { label: "À propos" },
        { label: "Ressources", kids: [{ label: "Cheminement du patient" }, { label: "Blogs" }, { label: "Vidéos" }, { label: "Avant et après" }] },
        { label: "Contact" },
      ],
    },
    design: [
      { title: "Visual approach", points: ["Clean, uncluttered layouts that reduce the effort of reading for someone who may be stressed.", "Clear, readable type at comfortable sizes.", "Photography of active, smiling people, showing life with a prosthesis rather than the device alone."] },
      { title: "Home page", points: ["A welcoming opening that puts reassurance before product.", "Clear routes into each treatment area.", "Patient stories and professional credentials where visitors look for proof."] },
      { title: "Solution pages", points: ["Each page explains the need first, then the options.", "A simple timeline from consultation to fitting.", "Relevant patient stories next to the option they relate to."] },
      { title: "Patient journey", points: ["The treatment process in clear steps, with realistic timeframes.", "Where to get help at each stage.", "Common questions answered inline, where they come up."] },
      { title: "Accessibility", points: ["Everything reachable and usable with a keyboard.", "A proper heading structure and descriptive alt text for screen readers.", "High-contrast colour pairings and text that scales.", "Large click and tap targets."] },
    ],
    build: [
      "Responsive layouts designed to work with assistive technologies.",
      "Fast loading, because visitors may not have the energy to wait for a slow page.",
      "Search optimisation, so patients can find the information they need.",
    ],
    decisions: [
      { problem: "Balancing hope and realism", answer: "Encouraging copy that still sets honest expectations about time and outcomes." },
      { problem: "Accessibility for very different needs", answer: "Accessibility built in from the start for keyboard, screen reader, visual and cognitive needs, and not tuned for one group." },
      { problem: "Sensitive content", answer: "A content approach that talks about what people can do, and shows before-and-after stories only with consent." },
      { problem: "Emotional and technical readers on one site", answer: "A layered structure: warm, plain explanations first, with the technical detail one step deeper for professionals." },
    ],
    lessons: [
      "In healthcare, empathy is a design requirement. The tone of a sentence matters as much as the layout.",
      "Accessibility helps everyone, not only people with disabilities.",
      "Speed matters more here than on most sites. Visitors have limited patience and energy.",
      "Trust is built by being clear and honest about what a treatment can and cannot do.",
    ],
  },
  {
    slug: "artsclinic",
    name: "Art’s Clinic",
    year: "2023",
    kind: "Clinic site",
    tint: "#4c4d38",
    url: "https://artsclinic.evermoredigital.ma/",
    w: 1200,
    h: 750,
    alt: "Art’s Clinic home page: the clinic’s facade behind the headline and a round appointment button",
    text: "A bilingual site with appointment requests for a dental and aesthetic clinic in Casablanca.",
    meta: [
      ["Client", "Art’s Clinic"],
      ["Industry", "Dental care and aesthetics"],
      ["Type", "Clinic website with appointment requests"],
      ["Timeline", "4 months"],
      ["My role", "Senior Product Designer"],
      ["Languages", "French and English"],
      ["Platform", "WordPress"],
    ],
    challenge: {
      intro: "The clinic covers nine specialities and works with equipment many patients will not know. The site has to explain that in plain terms and make asking for an appointment easy.",
      needs: [
        "Present the full range of care, from children’s dentistry to implants, without losing people in it.",
        "Explain the technology: 3D imaging, intra-oral scanning, laser and 3D printing.",
        "Introduce the dentists and their training.",
        "Keep an appointment request within reach.",
        "Give someone with a dental emergency a direct route to the clinic.",
        "Work in French and in English.",
      ],
    },
    structure: {
      intro: "Six entries in the main menu, with the specialities as the large branch. Emergencies and technology have pages of their own.",
      tree: [
        { label: "Accueil" },
        { label: "Clinique" },
        {
          label: "Spécialités",
          kids: [
            { label: "Implantologie" },
            { label: "Dentisterie esthétique" },
            { label: "Orthodontie" },
            { label: "Endodontie" },
            { label: "Chirurgie laser" },
            { label: "Parodontie" },
            { label: "Pédodontie" },
            { label: "Occlusodontie" },
            { label: "Blanchiment dentaire" },
          ],
        },
        { label: "Technologies et équipements" },
        { label: "Témoignages" },
        { label: "Communication" },
        { label: "Urgence" },
        { label: "Contact" },
      ],
    },
    design: [
      { title: "Visual language", points: ["Black, warm cream and olive green, with gold kept for the Digital Smile Design certification.", "Gilda Display, a light serif, for headlines, with a plain sans-serif for reading.", "Photos and video of the clinic itself: its building, its team and its equipment."] },
      { title: "Home page", points: ["A video of the clinic opens the page, with one round appointment button on top.", "The team comes next, then four main treatments, each with a short description and a link.", "Technology, news and patient reviews follow, and the page ends on the appointment form."] },
      { title: "Technology page", points: ["Each piece of equipment is explained by what it helps the dentist see or do.", "The copy also says that a 3D scan is not needed for everyone."] },
      { title: "Appointments", points: ["A short form: name, email, phone and reason for the visit.", "WhatsApp stays on screen for people who would rather write."] },
      { title: "Phones", points: ["The menu folds away, while the language switch and the appointment button stay visible on the first screen."] },
    ],
    build: [
      "Built on WordPress with Elementor.",
      "French and English versions managed with WPML.",
      "Appointment requests sent through Contact Form 7.",
      "A news section for the clinic’s articles, podcasts and videos.",
    ],
    decisions: [
      { problem: "Someone in pain does not browse", answer: "A separate emergency page puts the emergency line, address and opening hours together, and says the line is open at all hours." },
      { problem: "Nine specialities are a lot to take in", answer: "The home page shows four treatments. The full list has its own page." },
      { problem: "Technical equipment can sound cold", answer: "It is explained through what it does for the patient, and the home page puts the team before the machines." },
    ],
  },
  {
    slug: "darnjara",
    name: "Dar Njara",
    year: "2022",
    kind: "WooCommerce shop",
    tint: "#3f8f3a",
    url: "https://darnjara.ma/",
    w: 1440,
    h: 900,
    alt: "Dar Njara shop with its door categories and a walk-in wardrobe",
    text: "A WooCommerce shop for doors, wardrobes and kitchens, in French and Arabic.",
    meta: [
      ["Client", "Dar Njara"],
      ["Industry", "Interior design and home furnishing"],
      ["Type", "E-commerce website"],
      ["Timeline", "3 months"],
      ["My role", "UI/UX Designer and Product Developer"],
      ["Company", "MoreCommunication"],
    ],
    challenge: {
      intro: "Dar Njara sells interior doors, security doors, fire doors, wardrobes, kitchens and parquet flooring across Morocco. The company needed its range, and its network of stores, online.",
      needs: [
        "A modern shop for a large, specification-heavy product catalogue.",
        "French and Arabic, including right-to-left layouts.",
        "A way to present franchise opportunities and the partner stores.",
        "Layouts that work on phones, where more and more shopping happens.",
        "A setup that fits the company’s existing inventory and distribution.",
      ],
    },
    audience: {
      intro: "Four groups use the site, and each one starts from a different question.",
      groups: [
        ["Homeowners", "Struggle to picture a product in their own space, and want to know where to see it in a store."],
        ["Interior designers", "Need clear specifications to compare products."],
        ["Contractors", "Need to find a product and its details quickly, often from a phone on site."],
        ["Franchise partners", "Need to understand the opportunity and find the network."],
      ],
    },
    research: {
      title: "What I looked at",
      points: [
        "Competitor sites in the Moroccan interior design market, to find the gaps in presentation and usability.",
        "E-commerce practice for furniture and interior products, where products are big, customisable and bought rarely.",
        "Platform needs: WordPress with WooCommerce for scale, a multilingual setup, detailed catalogue data, a store locator and mobile-first layouts.",
      ],
    },
    structure: {
      intro: "The catalogue is organised by product type, with the store network as a second front door, both reachable from the top menu.",
      tree: [
        { label: "Accueil" },
        { label: "Portes", kids: [{ label: "Portes blindées" }, { label: "Portes coupe-feu" }] },
        { label: "Placards et dressings" },
        { label: "Cuisines" },
        { label: "Parquet" },
        { label: "Franchises" },
        { label: "Nos magasins" },
        { label: "Contactez-nous" },
      ],
    },
    design: [
      { title: "Navigation", points: ["A simple category menu across the top, so a visitor can reach any product family from any page.", "Search for people who know what they want."] },
      { title: "Product pages", points: ["Large image galleries with the specifications next to them.", "Product photography shown in real interiors, so people can picture it in their own."] },
      { title: "Two languages", points: ["French and Arabic with a visible switch in the header.", "Layouts that flip cleanly for right-to-left text.", "Type that reads well in both scripts."] },
      { title: "Stores and franchises", points: ["A dedicated section for people interested in the franchise.", "A store directory, so a buyer can find where to see the products."] },
      { title: "Brand", points: ["Kept the client’s established identity and modernised how it is applied."] },
    ],
    build: [
      "WordPress with WooCommerce, extended with custom PHP, JavaScript and CSS.",
      "Designed in Figma and Adobe Creative Suite.",
      "Lazy loading for product images, query optimisation, caching and a CDN, because catalogue pages are image-heavy.",
      "Built mobile first and with search optimisation from the start.",
    ],
    lessons: [
      "Designing for two scripts means designing layouts that are flexible, not translated afterwards.",
      "Good photography and context sell furniture. The design should make room for both.",
      "Mobile first is the right default in markets where most browsing is on a phone.",
      "Plan for growth, such as new franchises, from the first structure, and think about search early.",
    ],
  },
  {
    slug: "touarga",
    name: "Touarga Club",
    year: "2020",
    kind: "Football club site",
    tint: "#a87b00",
    url: "https://touargaclub.ma/",
    w: 1440,
    h: 900,
    alt: "Touarga Club home page with the next fixture and the last result over a stadium",
    text: "A football club site with fixtures, results, news and the youth academy.",
    meta: [
      ["Client", "Union Touarga Sport"],
      ["Industry", "Professional football"],
      ["Type", "Club website and fan platform"],
      ["Timeline", "5 months"],
      ["My role", "UI/UX Designer and Product Developer"],
      ["Company", "MoreCommunication"],
    ],
    challenge: {
      intro: "Union Touarga Sport plays in Morocco’s professional league and runs a full youth pipeline. The site had to be the club’s home online: news, matches, teams and the academy in one place.",
      needs: [
        "Be the central place for club news and information.",
        "Build a community around the club and keep fans coming back.",
        "Tell the club’s history and show its teams and achievements.",
        "Explain the youth academy to players and their families.",
        "Work in more than one language.",
        "Look like a top-tier club.",
      ],
    },
    audience: {
      intro: "Fans are the main audience, but the site has to serve several others at once.",
      groups: [
        ["Fans and supporters", "Want the next match, the last result and the latest news, usually on a phone."],
        ["Young players and parents", "Need clear information about the academy, the age categories and how to join."],
        ["Media", "Need easy access to club information and images."],
        ["Sponsors, partners and the local community", "Want to see a professional club that belongs to its neighbourhood."],
      ],
    },
    research: {
      title: "What I looked at",
      points: [
        "Major club sites, including FC Barcelona and Real Madrid, and local Moroccan clubs.",
        "How top clubs organise news and fan content, and how they present their academies.",
        "Mobile-first practice for sports content, where most of the traffic arrives on a phone.",
        "Interviews with the people who run the club (management, coaches and marketing), to set priorities for the site.",
      ],
    },
    strategy: [
      { title: "Easy to find", text: "News, schedules and results are never more than a tap away." },
      { title: "Built for fans", text: "A match centre at the top of the home page and social content woven in." },
      { title: "A clear youth path", text: "The academy has its own branch, organised by age group." },
      { title: "Mobile first", text: "Designed for phones first, and fast enough for match-day use." },
    ],
    structure: {
      intro: "The professional team and the youth teams have separate branches, so neither gets lost in the other’s content.",
      tree: [
        { label: "Accueil" },
        { label: "Pros", kids: [{ label: "Équipe première" }, { label: "Staff technique" }, { label: "Staff médical" }, { label: "Calendrier et classement" }] },
        { label: "Catégories", kids: [{ label: "U21 à U15" }] },
        { label: "Football diversifié", kids: [{ label: "Futsal" }, { label: "Équipe féminine" }] },
        { label: "École de foot" },
        { label: "Histoire" },
        { label: "Actualités" },
        { label: "Médiathèque", kids: [{ label: "Photos" }, { label: "Vidéos" }] },
        { label: "Contact" },
      ],
    },
    design: [
      { title: "Identity", points: ["The club’s colours and logo used throughout, with partner logos treated consistently.", "Bold type that suits sport and works in French, English and Arabic.", "Action photography, team photos and stadium imagery."] },
      { title: "Home page", points: ["A hero for the latest news, over a match centre showing the next fixture and the last result.", "Quick routes to the sections people use most: teams, news and matches.", "Social content alongside the club’s own."] },
      { title: "Team pages", points: ["Player profiles, and pages for the technical and medical staff.", "Galleries of action shots and team photos."] },
      { title: "Academy", points: ["Organised by age group, from U15 to U21.", "A description of each programme.", "A clear way to apply."] },
      { title: "Phones", points: ["Touch-friendly navigation and fast loading for match-day traffic."] },
    ],
    build: [
      "A content system the club’s own staff can update, covering news, matches, players and media.",
      "Match schedules and results that are quick to publish.",
      "French navigation with an English switch, and Arabic headlines.",
    ],
    decisions: [
      { problem: "Content that changes every few days", answer: "A flexible content system, so the club can publish a result or a news story in minutes." },
      { problem: "Professional and youth content on one site", answer: "Separate branches in the menu, so each audience finds its own content without wading through the other’s." },
      { problem: "Match-day traffic on phones", answer: "Mobile-first layouts with touch-friendly navigation, and a focus on speed." },
      { problem: "Many stakeholders with different goals", answer: "Interviews with the club’s teams and a profile of each audience, so priorities were argued from user needs." },
    ],
    lessons: [
      "Sports fans expect information right now, so the freshest content has to come first.",
      "Most visits are on phones. Design for them first.",
      "Local ties matter. The site should feel like the neighbourhood’s club.",
      "The design has to work for young fans and for older supporters.",
    ],
  },
];

export const STUDIES = CASES.filter((c) => c.study !== false);
export const caseBySlug = (slug: string) => STUDIES.find((c) => c.slug === slug);
