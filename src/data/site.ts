// Everything about you that shows up in more than one place lives here.

export const site = {
  name: 'Amir Refaee',
  title: 'Amir Refaee',
  description:
    'Machine learning engineer with a physics background. Notes on papers, a few projects, and life outside work.',
  // Shown over the hero photo on the home page.
  tagline: 'Machine learning engineer with a physics background, curious about how agents learn and decide.',
  // The "About" paragraphs on the home page. First draft: rewrite in your own voice.
  intro: [
    "I'm Amir, a machine learning engineer in Vancouver. I studied Engineering Physics at UBC, did research on photoacoustic imaging in UBC's Robotics and Control Lab, and have since worked at the Vector Institute, Amazon, and now RailtownAI.",
    "These days the part I enjoy most is the theory underneath the tools: how agents form beliefs, plan, and act under uncertainty. I write short notes on the papers I read so I actually understand them.",
    'Work is one part of my life, not the whole of it. The rest is under Outside.',
  ],
  email: { user: 'amirh.refaee', domain: 'gmail.com' },
  links: {
    github: 'https://github.com/amir-refaee',
    linkedin: 'https://www.linkedin.com/in/amir-refaee/',
    scholar: 'https://scholar.google.ca/citations?user=2RPeQfAAAAAJ&hl=en',
  },
};

export const nav = [
  { href: '/notes/', label: 'Notes' },
  { href: '/projects/', label: 'Projects' },
  { href: '/work/', label: 'Work' },
  { href: '/outside/', label: 'Outside' },
];
