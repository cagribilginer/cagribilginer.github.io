export interface SkillGroup {
  title: string;
  /** Compact name drawn on the object in the playground. */
  short: string;
  items: string[];
}

export const skills: SkillGroup[] = [
  {
    title: 'Programming Languages',
    short: 'Languages',
    items: ['Java', 'Python', 'C', 'C#', 'Swift', 'Dart', 'JavaScript', 'TypeScript'],
  },
  {
    title: 'Game Development',
    short: 'Game dev',
    items: ['Unity', 'C#'],
  },
  {
    title: 'Mobile & Frontend',
    short: 'Frontend',
    items: ['Flutter', 'React', 'ARKit', '.NET / XAML'],
  },
  {
    title: 'Backend & Data',
    short: 'Data',
    items: ['SQL', 'PostgreSQL', 'Flask', 'Redis', 'Qdrant'],
  },
  {
    title: 'Embedded & Hardware',
    short: 'Embedded',
    items: ['STM32', 'Embedded C'],
  },
  {
    title: 'Tools',
    short: 'Tools',
    items: ['Git', 'GitHub', 'Docker', 'Railway', 'Claude', 'Cursor'],
  },
];
