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
    text: "Website for a high-end joinery company that makes doors, wall panels and hotel interiors.",
    meta: [
      ["Client", "Primo Legno"],
      ["Industry", "Luxury interiors and architectural woodwork"],
      ["Type", "Brand website and project portfolio"],
      ["Timeline", "4 months"],
      ["My role", "Senior Product Designer"],
      ["Company", "Evermore Digital"],
    ],
    challenge: {
      intro: "Primo Legno makes high-end architectural woodwork and wanted a site that looked as good as the work.",
      needs: [
        "Show the quality of the woodwork.",
        "Present the collections: doors, kitchens, wardrobes and woodwork.",
        "Work for architects, interior designers and homeowners.",
        "Give the flagship store and showroom their own page.",
        "Hold up next to international luxury brands.",
      ],
    },
    audience: {
      intro: "Three groups use the site, some for a quick look and some to study the details.",
      groups: [
        ["Architects and interior designers", "Want materials, finishes, technical details and finished projects."],
        ["Luxury homeowners", "Want ideas, and a look at the quality before they visit the showroom."],
        ["Contractors and project managers", "Want to find a collection and its specs fast."],
      ],
    },
    research: {
      title: "What I looked at",
      points: [
        "Luxury furniture and interiors sites such as Poliform and Boffi, and competitors in Morocco.",
        "Most of them list products and say little about how the work is made. That is where this site could be different.",
        "The brand’s own values: authenticity, refinement, craftsmanship and innovation.",
      ],
    },
    strategy: [
      { title: "Big photos and video", text: "The products are shown in real rooms, with short text next to them." },
      { title: "Craft on every collection page", text: "Each collection page says something about how the work is made." },
      { title: "Few clicks", text: "You get from an idea to a collection and its details in a few clicks." },
      { title: "Specs further down", text: "Images come first. The technical details are lower on the page." },
    ],
    structure: {
      intro: "The menu is flat. Only the collections open a second level.",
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
      { title: "Visual language", points: ["Wood tones on neutral backgrounds, with little decoration.", "A modern serif with a sans-serif that suits French text.", "Photos that show the grain, the details and the room around them."] },
      { title: "Home page", points: ["A full-screen image and a short brand message open the page.", "A grid of the collections comes next.", "A section on the craft explains how the work is made."] },
      { title: "Collection pages", points: ["An overview with large images and a short description of the collection.", "Image galleries and the technical specs."] },
      { title: "Projects", points: ["Finished work grouped by type: residential, commercial and hospitality."] },
      { title: "Phones", points: ["Layouts adapted for touch, with images that load progressively."] },
    ],
    build: [
      "Built on WordPress with custom development.",
      "Designed and prototyped in Figma with a shared component library.",
      "Regular design reviews with the client.",
      "Search optimisation and analytics set up for the launch.",
    ],
    decisions: [
      { problem: "Looking high-end and staying easy to use", answer: "I kept the interface plain and used the same simple menu on every page." },
      { problem: "Showing craftsmanship on a screen", answer: "Close-up, high-resolution photos of the materials and finishes." },
      { problem: "Heavy images on phones", answer: "Images load progressively and the effects are lighter on phones." },
    ],
    lessons: [
      "Spacing, image quality and speed did more for this site than extra features would have.",
      "The photos carry the site, so the layout should leave them space.",
      "When large images slow a page down, speed comes first.",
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
    text: "Website for a prosthetics and orthotics provider, made for patients and their families.",
    meta: [
      ["Client", "MedicPro"],
      ["Industry", "Healthcare: prosthetics and orthotics"],
      ["Type", "Patient education website"],
      ["Timeline", "4 months"],
      ["My role", "Senior Product Designer"],
      ["Company", "Evermore Digital"],
    ],
    challenge: {
      intro: "MedicPro fits prosthetics, orthoses and orthopedic insoles. Many visitors are going through a difficult time, so the site had to be calm and easy to follow.",
      needs: [
        "Explain prosthetics and orthotics in plain language.",
        "Earn the trust of people making a hard decision.",
        "Show what the treatment process looks like, step by step.",
        "Show before-and-after stories and protect patients’ privacy.",
        "Give healthcare professionals technical information.",
        "Work for people with disabilities, who are the main audience.",
      ],
    },
    audience: {
      intro: "Patients rarely decide alone, so the site also has to work for the people around them.",
      groups: [
        ["Patients", "Want to know their options and what to expect, often while adjusting to a big change."],
        ["Families", "Want to know how to help and what is realistic."],
        ["Healthcare professionals", "Want technical specs and pages they can send patients to."],
        ["Insurance providers", "Want to see what a treatment involves."],
      ],
    },
    research: {
      title: "What I looked at",
      points: [
        "Ottobock, Össur, Proteor and other prosthetics companies, plus healthcare sites that explain things well to patients.",
        "Accessibility standards for medical sites. From those I took a list of requirements: keyboard use, screen readers, contrast, scalable text and large buttons.",
        "Most competitors write for professionals. This site writes for patients first.",
      ],
    },
    strategy: [
      { title: "Patients first", text: "I designed each screen for someone who may be stressed or tired." },
      { title: "Realistic", text: "The site shows what people can do, and says how long things take." },
      { title: "Accessible from the start", text: "Accessibility was part of the first wireframes." },
      { title: "Plain explanations", text: "The pages explain the treatment and leave out marketing claims." },
    ],
    structure: {
      intro: "The menu goes by body area, because that is how patients describe what they need. Guides and videos are under Ressources.",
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
      { title: "Visual approach", points: ["Simple layouts that are easy to read under stress.", "Large, readable text.", "Photos of people living with a prosthesis."] },
      { title: "Home page", points: ["Opens with a few reassuring words before any product.", "Links to each treatment area.", "Patient stories and the team’s credentials."] },
      { title: "Solution pages", points: ["Each page explains the problem, then the options.", "A simple timeline from consultation to fitting.", "Patient stories next to the option they are about."] },
      { title: "Patient journey", points: ["The treatment, step by step, with timeframes.", "Where to get help at each stage.", "Common questions answered on the same page."] },
      { title: "Accessibility", points: ["Everything works with a keyboard.", "Correct headings and image descriptions for screen readers.", "High contrast, and text that scales.", "Large buttons and links."] },
    ],
    build: [
      "Responsive layouts that work with assistive technology.",
      "Fast loading pages.",
      "Search optimisation, so patients can find it.",
    ],
    decisions: [
      { problem: "Being encouraging and still realistic", answer: "The text is positive, and it also says how long treatment takes and what to expect." },
      { problem: "Accessibility for very different needs", answer: "I planned for keyboard, screen reader, visual and cognitive needs from the first wireframes." },
      { problem: "Sensitive content", answer: "The text is about what people can do. Before-and-after stories appear only with consent." },
      { problem: "Patients and professionals on one site", answer: "The plain explanation comes first. Professionals find the technical detail one level deeper." },
    ],
    lessons: [
      "On a site like this, the wording matters as much as the layout.",
      "Accessibility helps every visitor, with or without a disability.",
      "Tired or stressed visitors will not wait for a slow page.",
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
    text: "Website for a dental and aesthetic clinic in Casablanca, in French and English, with an appointment form.",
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
      intro: "The clinic covers nine specialities and uses equipment many patients have never heard of. The site explains both and makes it easy to ask for an appointment.",
      needs: [
        "Present all the care on offer, from children’s dentistry to implants.",
        "Explain the technology: 3D imaging, intra-oral scanning, laser and 3D printing.",
        "Introduce the dentists and their training.",
        "Make the appointment form easy to reach.",
        "Help people with a dental emergency reach the clinic.",
        "Work in French and in English.",
      ],
    },
    structure: {
      intro: "Six items in the main menu, with nine specialities under one of them. Emergencies and technology have their own pages.",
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
      { title: "Visual language", points: ["Black, cream and olive green, with gold for the Digital Smile Design badge.", "Gilda Display for headlines and a sans-serif for text.", "Photos and video of the real building, team and equipment."] },
      { title: "Home page", points: ["Opens with a video of the clinic and a round appointment button.", "Then the team, and four main treatments with a short description each.", "Then technology, news, patient reviews and the appointment form."] },
      { title: "Technology page", points: ["Says what each piece of equipment helps the dentist see or do.", "Also says that not everyone needs a 3D scan."] },
      { title: "Appointments", points: ["A short form: name, email, phone and reason for the visit.", "A WhatsApp button on every page."] },
      { title: "Phones", points: ["The menu is behind a button. The language switch and the appointment button show on the first screen."] },
    ],
    build: [
      "Built on WordPress with Elementor.",
      "French and English versions managed with WPML.",
      "Appointment requests sent through Contact Form 7.",
      "A news section for the clinic’s articles, podcasts and videos.",
    ],
    decisions: [
      { problem: "Dental emergencies", answer: "One page has the emergency number, address and opening hours, and says the line is open day and night." },
      { problem: "Nine specialities", answer: "The home page shows four treatments. The full list has its own page." },
      { problem: "Technical equipment", answer: "The text says what it does for the patient. On the home page, the team comes before the machines." },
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
      intro: "Dar Njara sells interior doors, security doors, fire doors, wardrobes, kitchens and parquet flooring across Morocco. It needed its products and its stores online.",
      needs: [
        "An online shop for a large catalogue with a lot of specs.",
        "French and Arabic, including right-to-left layouts.",
        "Pages for the franchise offer and the partner stores.",
        "Layouts that work well on phones.",
        "A setup that fits how the company already handles stock and distribution.",
      ],
    },
    audience: {
      intro: "Four groups use the site.",
      groups: [
        ["Homeowners", "Want to picture a product at home, and know which store to see it in."],
        ["Interior designers", "Want specs they can compare."],
        ["Contractors", "Want to find a product fast, often on a phone at the building site."],
        ["Franchise partners", "Want to know how the franchise works and where the stores are."],
      ],
    },
    research: {
      title: "What I looked at",
      points: [
        "Competitor sites in Morocco, to see what was missing.",
        "How other shops sell furniture and interiors: large items, often customised, that people rarely buy.",
        "What the platform had to do: several languages, detailed product data and a store locator. I chose WordPress with WooCommerce.",
      ],
    },
    structure: {
      intro: "Products are grouped by type. Stores and franchises are in the top menu too.",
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
      { title: "Navigation", points: ["All product categories in the top menu, on every page.", "A search box."] },
      { title: "Product pages", points: ["Large images with the specs next to them.", "Products photographed in real rooms."] },
      { title: "Two languages", points: ["French and Arabic, with the switch in the header.", "Layouts that flip for right-to-left text.", "Fonts that read well in both."] },
      { title: "Stores and franchises", points: ["A section about the franchise.", "A list of stores."] },
      { title: "Brand", points: ["Kept the client’s existing identity and gave it a more modern look."] },
    ],
    build: [
      "WordPress with WooCommerce, extended with custom PHP, JavaScript and CSS.",
      "Designed in Figma and Adobe Creative Suite.",
      "Lazy loading, faster database queries, caching and a CDN, because the pages have a lot of images.",
      "Built for phones first, with search optimisation.",
    ],
    lessons: [
      "If a site needs French and Arabic, plan both layouts at the start.",
      "People want to see furniture in a real room before they buy.",
      "Leave space in the structure for new franchises.",
    ],
  },
  {
    slug: "hssmaroc",
    name: "HSS Maroc",
    year: "2021",
    kind: "Online shop",
    tint: "#e73445",
    url: "https://hssmaroc.com/",
    w: 1200,
    h: 750,
    alt: "HSS Maroc home page: a cooker hood over a dark kitchen island, with a red menu bar and a shop button",
    text: "Online shop for Franke kitchen appliances in Morocco, with showrooms in Casablanca and Marrakech.",
    meta: [
      ["Client", "HSS Maroc (Home System Solutions)"],
      ["Industry", "Kitchen appliances"],
      ["Type", "Online shop and product catalogue"],
      ["Timeline", "3 months"],
      ["My role", "UI/UX Designer and Product Developer"],
      ["Company", "MoreCommunication"],
      ["Languages", "French, Arabic and English"],
    ],
    challenge: {
      intro: "HSS sells Franke ovens, hobs, hoods, sinks and taps in Morocco. The site has to sell online and also help people who would rather visit a showroom.",
      needs: [
        "Sort a large catalogue so people can find one product.",
        "Show the price and the stock on every product.",
        "Present the Franke ranges as complete kitchens.",
        "Explain delivery, installation, warranty and repairs.",
        "Give the address and hours of both showrooms.",
      ],
    },
    audience: {
      intro: "Some visitors buy one appliance for their home. Others buy or install them for work.",
      groups: [
        ["Homeowners", "Want good quality and a brand they can trust."],
        ["Interior designers", "Need the technical specs and a choice of finishes."],
        ["Property developers", "Buy in quantity and need someone to talk to."],
        ["Installers", "Need the technical documents."],
      ],
    },
    structure: {
      intro: "You can browse by type of product or by Franke range. Services have their own menu.",
      tree: [
        { label: "Accueil" },
        {
          label: "Produits",
          kids: [
            { label: "Tables de cuisson" },
            { label: "Hottes" },
            { label: "Fours" },
            { label: "Réfrigérateurs" },
            { label: "Mitigeurs" },
            { label: "Éviers" },
            { label: "Lave-vaisselle" },
            { label: "Cuisinières" },
            { label: "Accessoires" },
          ],
        },
        { label: "Gammes", kids: [{ label: "Mythos" }, { label: "Maris" }, { label: "Smart" }] },
        { label: "Inspirations" },
        {
          label: "Services",
          kids: [
            { label: "Livraison rapide" },
            { label: "Installation" },
            { label: "Qualité contrôle" },
            { label: "Garanties" },
            { label: "SAV" },
            { label: "Click & collect" },
          ],
        },
        { label: "Contact" },
      ],
    },
    design: [
      { title: "Visual language", points: ["Red, black and white, with the red kept for the menu, prices and buttons.", "Product photos on white. The ranges are shown in real kitchens."] },
      { title: "Home page", points: ["Opens with a large kitchen photo and a shop button.", "Then the three ranges, the best sellers and the product categories."] },
      { title: "Shop", points: ["Filters by category and price.", "Each product shows its price, its stock and an add-to-cart button."] },
      { title: "Product pages", points: ["Description, specs, questions and reviews in tabs.", "A PDF to download.", "You can add to the cart or order on WhatsApp."] },
      { title: "Phones", points: ["The search box has its own row under the logo. The cart and the language switch stay in the top bar."] },
    ],
    decisions: [
      { problem: "Two ways to shop", answer: "People who need an oven go to the category. People planning a whole kitchen start from a range." },
      { problem: "Buying online or in person", answer: "Customers can order on the site, order on WhatsApp, or order on the site and collect in store." },
      { problem: "Repairs", answer: "The repair request is split into three steps: the product, the problem, and contact details." },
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
    text: "Website for a football club: fixtures, results, news and the youth academy.",
    meta: [
      ["Client", "Union Touarga Sport"],
      ["Industry", "Professional football"],
      ["Type", "Club website and fan platform"],
      ["Timeline", "5 months"],
      ["My role", "UI/UX Designer and Product Developer"],
      ["Company", "MoreCommunication"],
    ],
    challenge: {
      intro: "Union Touarga Sport plays in Morocco’s professional league and trains youth teams. The club wanted its news, matches, teams and academy in one place.",
      needs: [
        "Publish club news and information.",
        "Give fans a reason to come back.",
        "Show the club’s history, teams and achievements.",
        "Explain the youth academy to players and their families.",
        "Work in more than one language.",
        "Look as professional as the big clubs.",
      ],
    },
    audience: {
      intro: "Mostly fans, plus a few other groups.",
      groups: [
        ["Fans and supporters", "Want the next match, the last result and the latest news, usually on a phone."],
        ["Young players and parents", "Want to know about the academy, the age groups and how to join."],
        ["Media", "Want club information and images."],
        ["Sponsors, partners and the local community", "Want to see a professional club with local roots."],
      ],
    },
    research: {
      title: "What I looked at",
      points: [
        "FC Barcelona, Real Madrid and other big clubs, and clubs in Morocco.",
        "How they organise news and fan content, and present their academies.",
        "How sports sites work on phones, where most fans read them.",
        "I interviewed the club’s management, coaches and marketing team to decide what came first.",
      ],
    },
    strategy: [
      { title: "Matches and news first", text: "News, fixtures and results are easy to reach from the home page." },
      { title: "For fans", text: "The next match and the last result are at the top of the home page, which also shows social posts." },
      { title: "Youth teams", text: "They have their own part of the menu, by age group." },
      { title: "Phones", text: "I designed the phone version first." },
    ],
    structure: {
      intro: "The professional team and the youth teams are separate in the menu.",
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
      { title: "Identity", points: ["The club’s colours and logo, with partner logos in one style.", "Bold type that works in French, English and Arabic.", "Photos of matches, teams and the stadium."] },
      { title: "Home page", points: ["The latest news, then the next match and the last result.", "Links to teams, news and matches.", "Posts from social media."] },
      { title: "Team pages", points: ["Player profiles, and pages for the technical and medical staff.", "Match and team photo galleries."] },
      { title: "Academy", points: ["Organised by age group, from U15 to U21.", "A description of each programme.", "How to apply."] },
      { title: "Phones", points: ["Easy to use by touch, and quick to load on match days."] },
    ],
    build: [
      "The club’s staff can update news, matches, players and media themselves.",
      "Fixtures and results are quick to publish.",
      "French navigation with an English switch, and Arabic headlines.",
    ],
    decisions: [
      { problem: "Content that changes every few days", answer: "The club’s staff publish results and news themselves." },
      { problem: "Professional and youth content on one site", answer: "Each has its own part of the menu." },
      { problem: "Match-day traffic on phones", answer: "I designed for phones first and worked on speed." },
      { problem: "Everyone at the club wanted something different", answer: "I interviewed the teams, wrote a profile of each audience, and used those to set priorities." },
    ],
    lessons: [
      "Fans come for the latest result, so it goes at the top.",
      "It is a local club, and the site should feel like one.",
      "Young fans and older supporters both have to find their way around.",
    ],
  },
];

export const STUDIES = CASES.filter((c) => c.study !== false);
export const caseBySlug = (slug: string) => STUDIES.find((c) => c.slug === slug);
