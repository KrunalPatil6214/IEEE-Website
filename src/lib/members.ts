/**
 * members.ts — static member roster for the IEEE Student Chapter website.
 *
 * Normalized data architecture:
 *   USERS[]          – every unique person (name, email, linkedin, photoKey)
 *   MAIN_COMMITTEE{} – team key → [{ userId, role }] assignments
 *   CHAPTERS{}       – chapter key → [{ userId, role }] assignments
 *
 * Data sourced from IEEE_Member_Data1.csv and chapter leadership records.
 * Photo keys map directly to keys inside /pfps.bin (gzip-compressed JSON).
 */

// ─── Types ────────────────────────────────────────────────────────────────────

export interface User {
  id: string;
  name: string;
  email?: string;
  linkedin?: string;
  /** Key into /pfps.bin — same format as before */
  photoKey?: string;
}

export interface MemberAssignment {
  userId: string;
  role: string;
}

/** A fully-resolved member: user data merged with contextual role */
export interface ResolvedMember extends User {
  role: string;
}

export interface TeamSection {
  key: string;
  label: string;
  description: string;
  alternate: boolean;
}

export interface ChapterMeta {
  id: string;
  label: string;
  shortName: string;
  description: string;
}

// ─── Helper: normalise LinkedIn URLs ─────────────────────────────────────────

function linkedin(raw: string | undefined): string | undefined {
  if (!raw || raw.trim() === '') return undefined;
  const s = raw.trim();
  if (s.startsWith('https://')) return s.split('?')[0];
  if (s.startsWith('http://')) return s.split('?')[0];
  if (s.startsWith('www.')) return 'https://' + s.split('?')[0];
  if (s.startsWith('linkedin.com')) return 'https://www.' + s.split('?')[0];
  return s;
}

// ─── 1. USERS: All unique people ──────────────────────────────────────────────

export const USERS: User[] = [
  // Faculty
  {
    id: 'dr-ankita-tidake',
    name: 'Dr. Ankita Tidake',
    email: 'ankita.tidake@gmail.com',
    linkedin: linkedin('https://www.linkedin.com/in/dr-ankita-harshad-tidake-13b2799b'),
    photoKey: 'Dr_Ankita_Tidake_Counselor',
  },

  // Core
  {
    id: 'saee-kadam',
    name: 'Saee Kadam',
    email: 'saeek5112@gmail.com',
    linkedin: linkedin('https://www.linkedin.com/in/saee-kadam-0a0747330/'),
    photoKey: 'Saee_Kadam_Chair',
  },
  {
    id: 'mohd-ali-pathan',
    name: 'Mohd Ali Pathan',
    email: 'm.alipathan2005@gmail.com',
    linkedin: linkedin('https://www.linkedin.com/in/mohd-ali-shakir-pathan-473913327'),
    photoKey: 'Mohd_Ali_Pathan_Vice_Chair',
  },
  {
    id: 'soham-gupta',
    name: 'Soham Gupta',
    email: 'sohamgupta357@gmail.com',
    linkedin: linkedin('https://www.linkedin.com/in/soham-gupta-50a407349'),
    photoKey: 'Soham_Gupta_Secretary',
  },
  {
    id: 'shyam-lambat',
    name: 'Shyam Lambat',
    email: 'sdlambat2006@gmail.com',
    linkedin: linkedin('www.linkedin.com/in/shyam-lambat'),
    photoKey: 'Shyam_Lambat_Treasurer',
  },

  // Webmaster
  {
    id: 'smit-gajbhiye',
    name: 'Smit Gajbhiye',
    email: 'smitgajbhiye25@gmail.com',
    linkedin: linkedin('https://www.linkedin.com/in/smit-gajbhiye-9baa6a346'),
    photoKey: 'Smit_Gajbhiye_Webmaster_Lead',
  },
  {
    id: 'krunal-patil',
    name: 'Krunal Patil',
    email: 'krunal6214@gmail.com',
    linkedin: linkedin('www.linkedin.com/in/krunal-patil-080aa2315'),
    photoKey: 'Krunal_Patil_Webmaster_Member',
  },
  {
    id: 'ashish-pingale',
    name: 'Ashish Pingale',
    linkedin: linkedin('www.linkedin.com/in/ashish-pingale20'),
    photoKey: 'Ashish_Pingale_Webmaster_Member',
  },

  // Social Media
  {
    id: 'saif-dalwale',
    name: 'Saif Dalwale',
    email: 'dalwalesaif@gmail.com',
    linkedin: linkedin('https://www.linkedin.com/in/saif-dalwale-955b14244'),
    photoKey: 'Saif_Dalwale_Social_Media_Lead',
  },
  {
    id: 'anushka-kedar',
    name: 'Anushka Kedar',
    email: 'anushkakedar2626@gmail.com',
    linkedin: linkedin('https://www.linkedin.com/in/anushka-kedar-9435b5378/'),
    photoKey: 'Anushka_Kedar_Social_Media_Member',
  },

  // Design
  {
    id: 'sakib-shaikh',
    name: 'Sakib Shaikh',
    photoKey: 'Sakib_Shaikh_Design_Lead',
  },
  {
    id: 'nisha-lende',
    name: 'Nisha Lende',
    email: 'nisha.lende@dypic.in',
    linkedin: linkedin('https://www.linkedin.com/in/nisha-lende-698237334'),
    photoKey: 'Nisha_Lende_Design_Member',
  },

  // Photography
  {
    id: 'abubakar-bagwan',
    name: 'Abubakar Bagwan',
    email: 'abubakarjabbarbagwan@gmail.com',
    linkedin: linkedin('www.linkedin.com/in/abubakar-bagwan-242148337'),
    photoKey: 'Abubakar_Bagwan_Photography_Lead',
  },
  {
    id: 'harshada-gore',
    name: 'Harshada Gore',
    email: 'harshadagore2005@gmail.com',
    linkedin: linkedin('https://www.linkedin.com/in/harshada-gore-13760237b'),
    photoKey: 'Harshada_Gore_Photography_Member',
  },

  // Event Management
  {
    id: 'jiya-sharma',
    name: 'Jiya Sharma',
    email: 'jiiyasharma6@gmail.com',
    linkedin: linkedin('https://www.linkedin.com/in/jiya-sharma-a049b0280'),
    photoKey: 'Jiya_Sharma_Event_Management_Lead',
  },
  {
    id: 'aarvee-nimbalkar',
    name: 'Aarvee Nimbalkar',
    email: 'aarveenimbalkar5090@gmail.com',
    linkedin: linkedin('https://www.linkedin.com/in/aarvee-nimbalkar-68293132b'),
    photoKey: 'Aarvee_Nimbalkar_Event_Management_Member',
  },

  // Anchoring
  {
    id: 'aadesh-bendre',
    name: 'Aadesh Bendre',
    email: 'aadeshbendre@gmail.com',
    linkedin: linkedin('https://www.linkedin.com/in/aadesh-bendre-8550a0315'),
    photoKey: 'Aadesh_Bendre_Anchoring_lead',
  },
  {
    id: 'priti-zope',
    name: 'Priti Zope',
    email: 'pritizope10@gmail.com',
    linkedin: linkedin('https://www.linkedin.com/in/priti-zope-427610373'),
    photoKey: 'Priti_Zope_Anchoring_Member',
  },

  // Newsletter & Content
  {
    id: 'mrunali-jagtap',
    name: 'Mrunali Jagtap',
    email: 'mrunalijagtap922@gmail.com',
    linkedin: linkedin('https://www.linkedin.com/in/mrunali-jagtap-6b5b75348'),
    photoKey: 'Mrunali_Jagtap_Newsletter_And_Content_Lead',
  },
  {
    id: 'siddhi-navale',
    name: 'Siddhi Navale',
    email: 'siddhinavale2418@gmail.com',
    linkedin: linkedin('https://www.linkedin.com/in/siddhi-navale-044032362/'),
    photoKey: 'Siddhi_Navale_Newsletter_And_Content_Member',
  },

  // Member Relations & Sponsorship
  {
    id: 'snehal-thombare',
    name: 'Snehal Thombare',
    email: 'sthombare353@gmail.com',
    linkedin: linkedin('https://www.linkedin.com/in/snehal-thombare-a0a58836a'),
    photoKey: 'Snehal_Thombare_Member_Relation_and_Sponser_Lead',
  },
  {
    id: 'rushikesh-pawar',
    name: 'Rushikesh Pawar',
    email: 'rushikeshpawar105420@gmail.com',
    linkedin: linkedin('https://www.linkedin.com/in/rushikesh-pawar-72271232b'),
    photoKey: 'Rushikesh_Pawar_Member_Relation_and_Sponser_Member',
  },

  // Research, Publication & Funding
  {
    id: 'dipali-wanvade',
    name: 'Dipali Wanvade',
    // Note: CSV email field for Dipali contains Saif's email — likely data entry error.
    email: 'dalwalesaif@gmail.com',
    linkedin: linkedin('https://www.linkedin.com/in/dipali-wanvade-ab73212b5'),
    photoKey: 'Dipali_Wanvade_Research_Publication_Funding_Member',
  },
  {
    id: 'durgesh-chaudhari',
    name: 'Durgesh Chaudhari',
    email: 'durgeshyc3341@gmail.com',
    photoKey: 'Durgesh_Chaudhari_Research_Publication_Funding_Lead',
  },
  {
    id: 'swarali-khatale',
    name: 'Swarali Khatale',
    photoKey: 'Swarali_Khatale_Research_Publication_Funding_Member',
  },
  {
    id: 'ram-gaikwad',
    name: 'Ram Gaikwad',
    email: 'ramgaikwad1205@gmail.com',
    linkedin: linkedin('https://www.linkedin.com/in/ram-gaikwad-269797312'),
    photoKey: 'Ram_Gaikwad_Research_Member',
  },
  {
    id: 'pratiksha-gavhale',
    name: 'Pratiksha Gavhale',
  },
];

// ─── Quick lookup map ─────────────────────────────────────────────────────────

const userMap = new Map<string, User>(USERS.map((u) => [u.id, u]));

// ─── 2. MAIN COMMITTEE: team key → member assignments ────────────────────────

export const MAIN_COMMITTEE: Record<string, MemberAssignment[]> = {
  counselor: [
    { userId: 'dr-ankita-tidake', role: 'Counselor' },
  ],
  core: [
    { userId: 'saee-kadam',       role: 'Chair' },
    { userId: 'mohd-ali-pathan',  role: 'Vice Chair' },
    { userId: 'soham-gupta',      role: 'Secretary' },
    { userId: 'shyam-lambat',     role: 'Treasurer' },
  ],
  webmaster: [
    { userId: 'smit-gajbhiye', role: '' },
    { userId: 'krunal-patil',  role: '' },
    { userId: 'ashish-pingale', role: '' },
  ],
  'social-media': [
    { userId: 'saif-dalwale',  role: 'Team Lead' },
    { userId: 'anushka-kedar', role: 'Team Member' },
  ],
  design: [
    { userId: 'sakib-shaikh', role: 'Team Lead' },
    { userId: 'nisha-lende',  role: 'Team Member' },
  ],
  photography: [
    { userId: 'abubakar-bagwan', role: 'Team Lead' },
    { userId: 'harshada-gore',   role: 'Team Member' },
  ],
  'event-management': [
    { userId: 'jiya-sharma',       role: 'Team Lead' },
    { userId: 'aarvee-nimbalkar',  role: 'Team Member' },
  ],
  anchoring: [
    { userId: 'aadesh-bendre', role: 'Team Lead' },
    { userId: 'priti-zope',    role: 'Team Member' },
  ],
  newsletter: [
    { userId: 'mrunali-jagtap', role: 'Team Lead' },
    { userId: 'siddhi-navale',  role: 'Team Member' },
  ],
  'member-relations': [
    { userId: 'snehal-thombare',  role: 'Team Lead' },
    { userId: 'rushikesh-pawar',  role: 'Team Member' },
  ],
  research: [
    { userId: 'dipali-wanvade',    role: 'Team Member' },
    { userId: 'durgesh-chaudhari', role: 'Team Member' },
    { userId: 'swarali-khatale',   role: 'Team Member' },
    { userId: 'ram-gaikwad',       role: 'Team Member' },
    { userId: 'pratiksha-gavhale', role: 'Team Member' },
  ],
};

// ─── 3. CHAPTERS: chapterId → member assignments ─────────────────────────────

export const CHAPTERS: Record<string, MemberAssignment[]> = {
  vts: [
    { userId: 'ram-gaikwad',      role: 'Chair' },
    { userId: 'mohd-ali-pathan',  role: 'Vice Chair' },
    { userId: 'soham-gupta',      role: 'Secretary' },
    { userId: 'shyam-lambat',     role: 'Treasurer' },
    { userId: 'dr-ankita-tidake', role: 'Faculty Counselor' },
  ],
  sensors: [
    { userId: 'saee-kadam',       role: 'Chair' },
    { userId: 'mohd-ali-pathan',  role: 'Vice Chair' },
    { userId: 'soham-gupta',      role: 'Secretary' },
    { userId: 'shyam-lambat',     role: 'Treasurer' },
    { userId: 'dr-ankita-tidake', role: 'Faculty Counselor' },
  ],
};

// ─── Section display configuration ────────────────────────────────────────────

export const TEAM_SECTIONS: TeamSection[] = [
  {
    key: 'counselor',
    label: 'Counselor',
    description: 'Our advisor guiding the chapter\'s academic and professional direction.',
    alternate: false,
  },
  {
    key: 'core',
    label: 'Core Committee',
    description: 'Elected officers responsible for the chapter\'s governance, strategy, and day-to-day operations.',
    alternate: true,
  },
  {
    key: 'webmaster',
    label: 'Webmaster Team',
    description: 'Builds and maintains the chapter\'s digital presence and web infrastructure.',
    alternate: false,
  },
  {
    key: 'social-media',
    label: 'Social Media Team',
    description: 'Manages the chapter\'s social presence and digital outreach across platforms.',
    alternate: true,
  },
  {
    key: 'design',
    label: 'Design Team',
    description: 'Creates visual assets, branding materials, and design systems for chapter activities.',
    alternate: false,
  },
  {
    key: 'photography',
    label: 'Photography Team',
    description: 'Captures and curates visual memories of chapter events and milestones.',
    alternate: true,
  },
  {
    key: 'event-management',
    label: 'Event Management Team',
    description: 'Plans and executes workshops, seminars, competitions, and industry events.',
    alternate: false,
  },
  {
    key: 'anchoring',
    label: 'Anchoring Team',
    description: 'Hosts and moderates chapter events, ensuring smooth and engaging proceedings.',
    alternate: true,
  },
  {
    key: 'newsletter',
    label: 'Newsletter & Content Team',
    description: 'Produces the chapter newsletter, blog posts, and written content for all channels.',
    alternate: false,
  },
  {
    key: 'member-relations',
    label: 'Member Relations & Sponsorship Team',
    description: 'Builds relationships with members, sponsors, and external organisations.',
    alternate: true,
  },
  {
    key: 'research',
    label: 'Research, Publication & Funding Team',
    description: 'Supports member research activities, publication efforts, and funding initiatives.',
    alternate: false,
  },
];

// ─── Chapter metadata ─────────────────────────────────────────────────────────

export const CHAPTER_META: ChapterMeta[] = [
  {
    id: 'vts',
    label: 'IEEE VTS Chapter',
    shortName: 'VTS',
    description: 'Advancing the theory and practice of vehicular technology, mobile radio, and transportation electrification.',
  },
  {
    id: 'sensors',
    label: 'IEEE Sensors Council',
    shortName: 'Sensors',
    description: 'Sensing the future through theory, design, and application of sensing and transducing devices.',
  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

/** Look up a user by id. */
export function getUserById(id: string): User | undefined {
  return userMap.get(id);
}

/** Resolve an array of assignments into full member objects. */
export function resolveMembers(assignments: MemberAssignment[]): ResolvedMember[] {
  return assignments
    .map((a) => {
      const user = userMap.get(a.userId);
      if (!user) return null;
      return { ...user, role: a.role };
    })
    .filter((m): m is ResolvedMember => m !== null);
}

/** Returns resolved members for a given main committee team key. */
export function getMainCommitteeTeam(teamKey: string): ResolvedMember[] {
  const assignments = MAIN_COMMITTEE[teamKey];
  if (!assignments) return [];
  return resolveMembers(assignments);
}

/** Returns resolved members for a given chapter. */
export function getChapterTeam(chapterId: string): ResolvedMember[] {
  const assignments = CHAPTERS[chapterId];
  if (!assignments) return [];
  return resolveMembers(assignments);
}

/** Total unique members in main committee. */
export function getMainCommitteeMemberCount(): number {
  const ids = new Set<string>();
  for (const assignments of Object.values(MAIN_COMMITTEE)) {
    for (const a of assignments) ids.add(a.userId);
  }
  return ids.size;
}

/** Total members in a chapter. */
export function getChapterMemberCount(chapterId: string): number {
  return CHAPTERS[chapterId]?.length ?? 0;
}

/** Returns up to two capitalised initials from a full name. */
export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
}

// ─── Legacy compatibility ─────────────────────────────────────────────────────
// Keep the old TeamMember type and getMembersByTeam for any other pages that
// might still import them. These are thin wrappers over the new data.

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  team: string;
  email?: string;
  linkedin?: string;
  photoKey?: string;
}

/** Legacy helper — returns members in old TeamMember shape. */
export function getMembersByTeam(teamKey: string): TeamMember[] {
  const assignments = MAIN_COMMITTEE[teamKey];
  if (!assignments) return [];
  const result: TeamMember[] = [];
  for (const a of assignments) {
    const user = userMap.get(a.userId);
    if (!user) continue;
    result.push({
      id: user.id,
      name: user.name,
      role: a.role,
      team: teamKey,
      email: user.email,
      linkedin: user.linkedin,
      photoKey: user.photoKey,
    });
  }
  return result;
}
