// The Work page. Entries marked `draft: true` only show up in `npm run dev`.

export type Role = {
  title: string;
  org: string;
  start: string;
  end: string;
  summary?: string;
  draft?: boolean;
};

export const roles: Role[] = [
  {
    title: 'Current role',
    org: 'Add from resume',
    start: '2023',
    end: 'Present',
    summary: 'Placeholder: fill in your current role, or delete this entry.',
    draft: true,
  },
  {
    title: 'Machine Learning Software Engineer',
    org: 'Amazon',
    start: 'Aug 2022',
    end: 'Mar 2023',
    summary: 'MLOps and CI/CD for production ML models.',
  },
  {
    title: 'Associate Applied ML Specialist',
    org: 'Vector Institute',
    start: 'Jan 2022',
    end: 'Jul 2022',
    summary: 'Applied research on reinforcement learning and synthetic data generation.',
  },
  {
    title: 'Research Engineer',
    org: 'Robotics and Control Lab, UBC',
    start: 'Feb 2020',
    end: 'May 2021',
    summary: 'Research on convex optimization and GANs for photoacoustic imaging.',
  },
];

export type Publication = {
  title: string;
  venue: string;
  year: number;
  url: string;
};

export const publications: Publication[] = [
  {
    title: 'Denoising of pre-beamformed photoacoustic data using generative adversarial networks',
    venue: 'Biomedical Optics Express',
    year: 2021,
    url: 'https://opg.optica.org/boe/fulltext.cfm?uri=boe-12-10-6184&id=458664',
  },
  {
    title: 'Integrating photoacoustic tomography into a multimodal automated breast ultrasound scanner',
    venue: 'Journal of Biomedical Optics',
    year: 2020,
    url: 'https://www.spiedigitallibrary.org/journals/journal-of-biomedical-optics/volume-25/issue-11/116010/Integrating-photoacoustic-tomography-into-a-multimodal-automated-breast-ultrasound-scanner/10.1117/1.JBO.25.11.116010.full',
  },
  {
    title:
      'An end-to-end system for automatic characterization of Iba1 immunopositive microglia in whole slide imaging',
    venue: 'Neuroinformatics',
    year: 2018,
    url: 'https://link.springer.com/article/10.1007/s12021-018-9405-x',
  },
];

export const education = [
  {
    title: 'BASc, Engineering Physics',
    org: 'University of British Columbia',
    detail: 'Graduated with distinction, 2019',
  },
  {
    title: 'Exchange student, Information Technology and Electrical Engineering',
    org: 'ETH Zürich',
    detail: '2016',
  },
];
