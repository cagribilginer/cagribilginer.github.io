export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  title: string;
  /** Compact name drawn on the object in the playground; defaults to title. */
  short?: string;
  /** Short flag rendered above the title, e.g. "In Progress". */
  status?: string;
  summary: string;
  technologies: string[];
  links: ProjectLink[];
  /** Address of a version that runs right here; the picture becomes a play button. */
  play?: string;
  /** Omitted for projects with no build to show yet. */
  image?: string;
}

export const projects: Project[] = [
  {
    title: 'KUMap',
    summary:
      'A live campus map for Koç University with search, saved places and indoor routes between classrooms. Built in Flutter by a team of three and published on Koç Hub.',
    technologies: ['Flutter', 'Campus Maps', 'Navigation', 'Koç Hub'],
    links: [{ label: 'kumap.hub.ku.edu.tr', href: 'https://kumap.hub.ku.edu.tr' }],
    image: '/assets/projects/project1.webp',
  },
  {
    title: 'ACTIVE',
    summary:
      'An AR travel companion for exploring a city on foot, built by a team of four. I worked on the Flutter app and its native Swift/ARKit layer, which uses the Google Geospatial API to place real locations in the camera view and LiDAR depth to fade markers behind real buildings. An AI companion answers by voice or text and can suggest safer walking routes.',
    technologies: ['Flutter', 'Swift', 'ARKit', 'LiDAR', 'Google Geospatial API', 'AI', 'Team Project'],
    links: [{ label: 'Code', href: 'https://github.com/cagribilginer/active' }],
    image: '/assets/projects/project2.webp',
  },
  {
    title: 'PocketPet',
    status: 'In Progress',
    summary:
      'A mobile pet simulation game, built in Unity and C#.',
    technologies: ['Unity', 'C#'],
    links: [],
  },
  {
    title: 'EPL Predictor ’26',
    short: 'EPL Predictor',
    summary:
      'Predicts Premier League results in two steps: expected goals first, then win, draw or loss. The XGBoost model was right about 52% of the time in evaluation. A React dashboard shows its 2025–26 predictions next to the real scores, up to May 2026. Built by a team of two.',
    technologies: ['Python', 'XGBoost', 'React', 'Tailwind'],
    links: [{ label: 'epl-predictor-2026.vercel.app', href: 'https://epl-predictor-2026.vercel.app' }],
    image: '/assets/projects/project3.webp',
  },
  {
    title: 'RokueQuest',
    summary:
      'A real-time dungeon game where you design four halls, then race the clock to find the rune hidden in each one while archers, fighters and wizards get in the way. Built by a team of seven. I worked mostly on play mode, saving and loading, and the sound system. The browser version is a new take on it, with powers to combine and a wizard at the end.',
    technologies: ['Java', 'JavaFX', 'JUnit', 'Team Project'],
    links: [
      { label: 'Web code', href: 'https://github.com/cagribilginer/rokuequest-web' },
      {
        label: 'Java code',
        href: 'https://github.com/cagribilginer/RokueQuest-A-Roguelike-Adventure-with-Java',
      },
    ],
    play: '/rokuequest/',
    image: '/assets/projects/rokuequest.webp',
  },
  {
    title: 'AidTrack',
    summary:
      'An emergency aid tracking system for a database systems course. A PostgreSQL schema with 8 tables and over 1,260 rows based on real FEMA disaster records, a Flask REST API, and a React dashboard for following disasters, volunteers and supplies.',
    technologies: ['PostgreSQL', 'Flask', 'React', 'SQL', 'Full-Stack'],
    links: [{ label: 'aidtrack-system-b798.vercel.app', href: 'https://aidtrack-system-b798.vercel.app/dashboard' }],
    image: '/assets/projects/project6.webp',
  },
  {
    title: 'PhotoCloud',
    summary:
      'My first big project, from 2023. A desktop photo sharing app inspired by Instagram, with profiles, likes, comments and a discover page. The photo filters (blur, sharpen, edge detection, brightness, contrast and grayscale) work directly on the pixels in plain Java.',
    technologies: ['Java', 'Swing', 'OOP', 'Desktop UI'],
    links: [{ label: 'Code', href: 'https://github.com/cagribilginer/PhotoCloud' }],
    image: '/assets/projects/project5.webp',
  },
];
