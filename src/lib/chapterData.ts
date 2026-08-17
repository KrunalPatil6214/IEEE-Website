// chapterData.ts
// Central data store for all IEEE Student Branch Chapters.
// To add a new chapter, simply add a new entry to the `chapters` object.

export interface TeamMember {
  name: string;
  role: string;
  quote: string;
  /** Key into /pfps.bin — same format as members.ts photoKey */
  photoKey?: string;
  initials: string;
  bg: string;
}

export interface WhatWeDoItem {
  number: string;
  title: string;
  description: string;
  icon: string; // Material Symbols icon name
}

export interface Benefit {
  icon: string; // Material Symbols icon name
  title: string;
  description: string;
}

export interface ChapterData {
  id: string;
  society: string;
  shortName: string;
  tagline: string;
  accentColor: string;
  accentColorLight: string;
  logo: string;

  hero: {
    eyebrow: string;
    headline: string[];       // Each string = one line in the H1
    highlightWord: string;    // Must exactly match one element in `headline`
    description: string;
    ctaPrimary: string;
    ctaSecondary: string;
    image: string;
  };

  whatWeDo: {
    eyebrow: string;
    headline: string;
    subtitle: string;
    items: WhatWeDoItem[];
  };

  whyJoin: {
    eyebrow: string;
    headline: string;
    benefits: Benefit[];
  };

  team: {
    eyebrow: string;
    headline: string;
    members: TeamMember[]; // members[0] is always rendered as the featured chair card
  };
}

// ─── Chapter Registry ──────────────────────────────────────────────────────────

export const chapters: Record<string, ChapterData> = {
  vts: {
    id: "vts",
    society: "IEEE Vehicular Technology Society",
    shortName: "VTS",
    tagline: "Driving the Future of Mobility",
    accentColor: "#006699",
    accentColorLight: "#e0f0f8",
    logo: "https://vtsociety.org/files/ieeevts/styles/responsive_4_3_760w/public/images/media/photos/IEEE_VTS_blue-on-white_Logo.png?h=7db141e2&itok=sn7MZqpD",
    hero: {
      eyebrow: "Mobility & Transportation",
      headline: ["Advancing", "Vehicular", "Technology."],
      highlightWord: "Vehicular",
      description:
        "The IEEE Vehicular Technology Society (VTS) chapter is dedicated to advancing the theory and practice of electrical engineering in mobile radio, land transportation, and vehicular electrification. We bridge the gap between research labs and the roads of tomorrow.",
      ctaPrimary: "Explore Activities",
      ctaSecondary: "Learn More",
      image: "https://picsum.photos/seed/electric-car/1200/900",
    },

    whatWeDo: {
      eyebrow: "Our Portfolio",
      headline: "What We Do",
      subtitle:
        "From EV workshops to autonomous systems, we offer hands-on pathways for every curiosity.",
      items: [
        {
          number: "01",
          title: "EV & Powertrain Workshops",
          description:
            "Deep-dive sessions on battery management systems, motor drives, and EV architecture led by automotive engineers.",
          icon: "electric_car",
        },
        {
          number: "02",
          title: "Autonomous Systems Hackathons",
          description:
            "Build self-driving algorithms and V2X communication prototypes in competitive, time-bound challenges.",
          icon: "smart_toy",
        },
        {
          number: "03",
          title: "Industry Field Visits",
          description:
            "Exclusive tours of EV manufacturing plants, charging infrastructure hubs, and connected-mobility R&D centers.",
          icon: "factory",
        },
        {
          number: "04",
          title: "5G-V2X Research Seminars",
          description:
            "Guest lectures and paper discussions on the latest advancements in vehicular communication standards.",
          icon: "cell_tower",
        },
      ],
    },

    whyJoin: {
      eyebrow: "The VTS Advantage",
      headline: "Why Join Our Chapter?",
      benefits: [
        {
          icon: "directions_car",
          title: "Global VTS Network",
          description:
            "Connect with 4,000+ engineers, researchers, and industry leaders across the vehicular technology ecosystem.",
        },
        {
          icon: "article",
          title: "IEEE VT Magazine",
          description:
            "Unlimited access to IEEE Vehicular Technology Magazine and the IEEE Transactions on Vehicular Technology journal.",
        },
        {
          icon: "workspace_premium",
          title: "Certifications & Awards",
          description:
            "Win travel grants for conferences like IEEE VTC, and earn recognized certifications in EV and autonomous systems.",
        },
      ],
    },

    team: {
      eyebrow: "Leadership",
      headline: "The Core Team",
      members: [
        {
          name: "Ram Gaikwad",
          role: "Chair",
          quote: "Driving innovation at the intersection of technology and mobility.",
          photoKey: "Ram_Gaikwad_Research_Member",
          initials: "RG",
          bg: "#1a3a5c",
        },
        {
          name: "Mohd Ali Pathan",
          role: "Vice Chair",
          quote: "Passionate about V2X communication and vehicular electrification.",
          photoKey: "Mohd_Ali_Pathan_Vice_Chair",
          initials: "MA",
          bg: "#0d4a6b",
        },
        {
          name: "Soham Gupta",
          role: "Secretary",
          quote: "Bridging operational excellence and research innovation.",
          photoKey: "Soham_Gupta_Secretary",
          initials: "SG",
          bg: "#1b3d5e",
        },
        {
          name: "Shyam Lambat",
          role: "Treasurer",
          quote: "Ensuring resources flow where curiosity takes us.",
          photoKey: "Shyam_Lambat_Treasurer",
          initials: "SL",
          bg: "#14456b",
        },
        {
          name: "Dr. Ankita Tidake",
          role: "Faculty Counselor",
          quote: "Guiding students to become the technology leaders of tomorrow.",
          photoKey: "Dr_Ankita_Tidake_Counselor",
          initials: "AT",
          bg: "#0e3a55",
        },
      ],
    },
  },

  sensors: {
    id: "sensors",
    society: "IEEE Sensors Council",
    shortName: "Sensors",
    tagline: "Sensing the Future",
    accentColor: "#006699",
    accentColorLight: "#e0f0f8",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/IEEE_logo.svg/200px-IEEE_logo.svg.png",

    hero: {
      eyebrow: "Sensing the Future",
      headline: ["Advancing", "Sensor Tech", "for Humanity."],
      highlightWord: "Sensor Tech",
      description:
        "Join the premier organization dedicated to the theory, design, and application of devices for sensing and transducing physical, chemical, and biological phenomena. Our chapter bridges the gap between academic theory and industry reality.",
      ctaPrimary: "Explore Activities",
      ctaSecondary: "Learn More",
      image: "https://picsum.photos/seed/microchip/1200/900",
    },

    whatWeDo: {
      eyebrow: "Our Portfolio",
      headline: "What We Do",
      subtitle:
        "From global competitions to local workshops, we provide a platform for growth.",
      items: [
        {
          number: "01",
          title: "Sensor Design Workshops",
          description:
            "Hands-on sessions covering MEMS, IoT integration, signal processing, and embedded sensor systems led by industry veterans.",
          icon: "memory",
        },
        {
          number: "02",
          title: "IoT & Sensors Hackathons",
          description:
            "Compete in global challenges. Build real-world sensing solutions under pressure and win international recognition.",
          icon: "wifi_tethering",
        },
        {
          number: "03",
          title: "Research Lab Visits",
          description:
            "Gain first-hand exposure to high-tech fabrication facilities, R&D centers, and innovation hubs.",
          icon: "science",
        },
      ],
    },

    whyJoin: {
      eyebrow: "The IEEE Advantage",
      headline: "Why Join Our Chapter?",
      benefits: [
        {
          icon: "groups",
          title: "Sensors Network",
          description:
            "Connect with a global network of sensor professionals, researchers, and students worldwide.",
        },
        {
          icon: "article",
          title: "IEEE Sensors Journal",
          description:
            "Get unlimited access to the world's highest quality research in sensor technologies.",
        },
        {
          icon: "workspace_premium",
          title: "Technical Certification",
          description:
            "Earn prestigious certificates and digital badges in sensor systems and IoT recognized globally.",
        },
      ],
    },

    team: {
      eyebrow: "Leadership",
      headline: "The Core Team",
      members: [
        {
          name: "Saee Kadam",
          role: "Chair",
          quote: "Driven by a passion for MEMS, IoT, and the future of sensing technology.",
          photoKey: "Saee_Kadam_Chair",
          initials: "SK",
          bg: "#1a3a5c",
        },
        {
          name: "Mohd Ali Pathan",
          role: "Vice Chair",
          quote: "Focusing on the intersection of IoT and environmental sensing.",
          photoKey: "Mohd_Ali_Pathan_Vice_Chair",
          initials: "MA",
          bg: "#0d4a6b",
        },
        {
          name: "Soham Gupta",
          role: "Secretary",
          quote: "Building bridges through open-source sensor hardware.",
          photoKey: "Soham_Gupta_Secretary",
          initials: "SG",
          bg: "#1b3d5e",
        },
        {
          name: "Shyam Lambat",
          role: "Treasurer",
          quote: "Ensuring operational excellence in our research initiatives.",
          photoKey: "Shyam_Lambat_Treasurer",
          initials: "SL",
          bg: "#14456b",
        },
        {
          name: "Dr. Ankita Tidake",
          role: "Faculty Counselor",
          quote: "Inspiring students to sense, measure, and change the world.",
          photoKey: "Dr_Ankita_Tidake_Counselor",
          initials: "AT",
          bg: "#0e3a55",
        },
      ],
    },
  },
};

// ─── Helper ────────────────────────────────────────────────────────────────────

/** Returns chapter data by id, or null if not found. */
export function getChapter(id: string): ChapterData | null {
  return chapters[id] ?? null;
}

/** Returns all chapter ids. Useful for generating routes. */
export function getAllChapterIds(): string[] {
  return Object.keys(chapters);
}

// ─── Chapter Card Data (Chapters listing page) ─────────────────────────────────
// This is the source-of-truth for the /chapters listing page.
// `hasPage` = true  → routes to /chapters/:id
// `hasPage` = false → routes to /coming-soon

export interface ChapterCardData {
  id: string;
  name: string;
  acronym: string;
  tagline: string;
  hasPage: boolean;
  pills: {
    left: { text: string; color: string; textColor: string };
    sparkle?: { show: boolean; color?: string };
    right: { text: string; color: string; textColor: string };
  };
  /** 10 Unsplash image URLs shown in the card image grid */
  images: string[];
}

export const CHAPTER_CARDS: ChapterCardData[] = [
  {
    id: "sensors",
    name: "IEEE Sensors Council",
    acronym: "Sensors",
    tagline:
      "Focusing on the theory, design, fabrication, and application of devices for sensing and transducing physical, chemical, and biological phenomena.",
    hasPage: true,
    pills: {
      left:    { text: "Active",    color: "bg-teal-100",   textColor: "text-teal-800" },
      sparkle: { show: true,        color: "bg-teal-50 text-teal-600" },
      right:   { text: "Open",      color: "bg-green-100",  textColor: "text-green-800" },
    },
    images: [
      "https://images.unsplash.com/photo-1518770660439-4636190af475?w=200&h=200&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&h=200&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=200&h=200&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=200&h=200&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=200&h=200&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=200&h=200&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1507146153580-69a1fe6d8aa1?w=200&h=200&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=200&h=200&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=200&h=200&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=200&h=200&fit=crop&auto=format",
    ],
  },
  {
    id: "vts",
    name: "IEEE Vehicular Technology Society",
    acronym: "VTS",
    tagline:
      "Advancing the theory and practice of electrical engineering in mobile radio, land transportation, and vehicular electrification.",
    hasPage: true,
    pills: {
      left:    { text: "Active",    color: "bg-blue-100",   textColor: "text-blue-800" },
      sparkle: { show: true,        color: "bg-blue-50 text-blue-600" },
      right:   { text: "Open",      color: "bg-green-100",  textColor: "text-green-800" },
    },
    images: [
      "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=200&h=200&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1461632830798-3adb3034e4c8?w=200&h=200&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&h=200&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1617704548623-340376564e68?w=200&h=200&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1518770660439-4636190af475?w=200&h=200&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=200&h=200&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=200&h=200&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=200&h=200&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=200&h=200&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=200&h=200&fit=crop&auto=format",
    ],
  },
  {
    id: "cs",
    name: "IEEE Computer Society",
    acronym: "CS",
    tagline:
      "Empowering the builders of tomorrow with cutting-edge computing knowledge, from AI to software engineering.",
    hasPage: false,
    pills: {
      left:    { text: "Coming Soon", color: "bg-slate-100", textColor: "text-slate-600" },
      sparkle: { show: false },
      right:   { text: "Launching",   color: "bg-amber-100", textColor: "text-amber-700" },
    },
    images: [
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=200&h=200&fit=crop",
      "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=200&h=200&fit=crop",
      "https://images.unsplash.com/photo-1555099962-4199c345e5dd?w=200&h=200&fit=crop",
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=200&h=200&fit=crop",
      "https://images.unsplash.com/photo-1484417894907-623942c8ee29?w=200&h=200&fit=crop",
      "https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=200&h=200&fit=crop",
      "https://images.unsplash.com/photo-1536148935331-408321065b18?w=200&h=200&fit=crop",
      "https://images.unsplash.com/photo-1510915228340-29c85a43dcfe?w=200&h=200&fit=crop",
      "https://images.unsplash.com/photo-1564865878688-9a244444042a?w=200&h=200&fit=crop",
      "https://images.unsplash.com/photo-1572044162444-ad60f128bdea?w=200&h=200&fit=crop",
    ],
  },
  {
    id: "pes",
    name: "IEEE Power & Energy Society",
    acronym: "PES",
    tagline:
      "Advancing the reliable, resilient, and sustainable delivery of electrical energy worldwide.",
    hasPage: false,
    pills: {
      left:    { text: "Coming Soon", color: "bg-slate-100",  textColor: "text-slate-600" },
      sparkle: { show: false },
      right:   { text: "Launching",   color: "bg-amber-100",  textColor: "text-amber-700" },
    },
    images: [
      "https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=200&h=200&fit=crop",
      "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=200&h=200&fit=crop",
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=200&h=200&fit=crop",
      "https://images.unsplash.com/photo-1548337138-e87d889cc369?w=200&h=200&fit=crop",
      "https://images.unsplash.com/photo-1581093450021-4a7360e9a6b5?w=200&h=200&fit=crop",
      "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=200&h=200&fit=crop",
      "https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?w=200&h=200&fit=crop",
      "https://images.unsplash.com/photo-1487875961445-47a00398c267?w=200&h=200&fit=crop",
      "https://images.unsplash.com/photo-1521618755572-156ae0cdd74d?w=200&h=200&fit=crop",
      "https://images.unsplash.com/photo-1554774853-aae0a22c8aa4?w=200&h=200&fit=crop",
    ],
  },
  {
    id: "wie",
    name: "IEEE Women in Engineering",
    acronym: "WIE",
    tagline:
      "Promoting female engineers and scientists worldwide, and inspiring girls to follow academic interests in engineering.",
    hasPage: false,
    pills: {
      left:    { text: "Coming Soon", color: "bg-slate-100",   textColor: "text-slate-600" },
      sparkle: { show: false },
      right:   { text: "Launching",   color: "bg-amber-100",   textColor: "text-amber-700" },
    },
    images: [
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=200&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1580894912989-0bc892f4efd0?w=200&h=200&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1524508762098-fd966ffb6ef9?w=200&h=200&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=200&h=200&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=200&h=200&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1529390079861-591de354faf5?w=200&h=200&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=200&fit=crop&auto=format&sat=-20",
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=200&h=200&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1573497019236-17f8177b81e8?w=200&h=200&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1573496799652-408c2ac9fe98?w=200&h=200&fit=crop&auto=format",
    ],
  },
  {
    id: "ras",
    name: "IEEE Robotics & Automation Society",
    acronym: "RAS",
    tagline:
      "Fostering the development and facilitation of robotics and automation technologies for the benefit of humanity.",
    hasPage: false,
    pills: {
      left:    { text: "Coming Soon", color: "bg-slate-100",   textColor: "text-slate-600" },
      sparkle: { show: false },
      right:   { text: "Launching",   color: "bg-amber-100",   textColor: "text-amber-700" },
    },
    images: [
      "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=200&h=200&fit=crop",
      "https://images.unsplash.com/photo-1555255707-c07966088b7b?w=200&h=200&fit=crop",
      "https://images.unsplash.com/photo-1507413245164-6160d8298b31?w=200&h=200&fit=crop",
      "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=200&h=200&fit=crop",
      "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=200&h=200&fit=crop",
      "https://images.unsplash.com/photo-1563207153-f403bf289096?w=200&h=200&fit=crop",
      "https://images.unsplash.com/photo-1526378722484-bd91ca387e72?w=200&h=200&fit=crop",
      "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=200&h=200&fit=crop",
      "https://images.unsplash.com/photo-1639322537504-6427a16b0a28?w=200&h=200&fit=crop",
      "https://images.unsplash.com/photo-1591696205602-2f950c417cb9?w=200&h=200&fit=crop",
    ],
  },
];
