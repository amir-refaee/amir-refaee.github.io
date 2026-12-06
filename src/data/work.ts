// The Work page. Entries marked `draft: true` only show up in `npm run dev`.

export type Role = {
  title: string;
  org: string;
  start: string;
  end: string;
  summary?: string;
  link?: { label: string; href: string };
  draft?: boolean;
};

export const roles: Role[] = [
  {
    title: 'Senior Machine Learning Engineer',
    org: 'RailtownAI',
    start: 'Oct 2024',
    end: 'Present',
    summary:
      'Founding engineer and maintainer of Railtracks, an open-source Python framework for building agents. Machine Learning Engineer until Oct 2025.',
    link: { label: 'Railtracks on GitHub', href: 'https://github.com/RailtownAI/railtracks' },
  },
  {
    title: 'Machine Learning SDE',
    org: 'Amazon',
    start: 'Aug 2022',
    end: 'Mar 2023',
    summary: 'ML pipelines for freight pricing on AWS: training, deployment, and production monitoring.',
  },
  {
    title: 'Applied ML Specialist',
    org: 'Vector Institute',
    start: 'Jan 2022',
    end: 'Jul 2022',
    summary:
      'Implemented and evaluated recent work in computer vision (including GANs) and reinforcement learning, and ran workshops for industry sponsors.',
  },
  {
    title: 'Research Engineer',
    org: 'Robotics and Control Lab, UBC',
    start: 'Feb 2020',
    end: 'Aug 2021',
    summary:
      'GPU reconstruction for 2D/3D photoacoustic tomography in CUDA C, Pix2Pix GANs for RF denoising, and FISTA-based reconstruction; two journal papers. Also an undergraduate research assistant here in 2018.',
  },
  {
    title: 'Teaching Assistant',
    org: 'Department of Computer Science, UBC',
    start: 'Sep 2018',
    end: 'Apr 2019',
    summary: 'Ran weekly labs for APSC 160, an introduction to programming in C.',
  },
];

export type Publication = {
  title: string;
  // Mark equal contribution with a trailing *.
  authors: string;
  venue: string;
  year: number;
  url: string;
};

export const publications: Publication[] = [
  {
    title: 'Denoising of pre-beamformed photoacoustic data using generative adversarial networks',
    authors: 'Amir Refaee*, Corey J. Kelly*, Hamid Moradi, Septimiu E. Salcudean',
    venue: 'Biomedical Optics Express',
    year: 2021,
    url: 'https://opg.optica.org/boe/fulltext.cfm?uri=boe-12-10-6184&id=458664',
  },
  {
    title: 'Integrating photoacoustic tomography into a multimodal automated breast ultrasound scanner',
    authors: 'Corey J. Kelly, Amir Refaee, Septimiu E. Salcudean',
    venue: 'Journal of Biomedical Optics',
    year: 2020,
    url: 'https://www.spiedigitallibrary.org/journals/journal-of-biomedical-optics/volume-25/issue-11/116010/Integrating-photoacoustic-tomography-into-a-multimodal-automated-breast-ultrasound-scanner/10.1117/1.JBO.25.11.116010.full',
  },
  {
    title:
      'An end-to-end system for automatic characterization of Iba1 immunopositive microglia in whole slide imaging',
    authors: 'Alexander D. Kyriazis*, Shariar Noroozizadeh*, Amir Refaee*, Woongcheol Choi*, Lap-Tak Chu*, et al.',
    venue: 'Neuroinformatics',
    year: 2018,
    url: 'https://link.springer.com/article/10.1007/s12021-018-9405-x',
  },
];

export const skills = [
  { area: 'Agents and LLMs', items: 'Agent orchestration, multi-agent workflows, tool use, RAG, LLM SDKs, LiteLLM, Azure AI Foundry' },
  { area: 'Evaluation and R&D', items: 'Model evaluation, LLM-as-a-judge, reasoning behaviour, fine-tuning, literature review' },
  { area: 'Machine learning', items: 'PyTorch, Hugging Face, computer vision, reinforcement learning, GANs' },
  { area: 'Engineering', items: 'Python, C/C++, CUDA, Docker, CI/CD, AWS' },
];

export const education = [
  {
    title: 'BASc, Engineering Physics',
    org: 'University of British Columbia',
    year: '2019',
    detail: 'Graduated with distinction.',
  },
  {
    title: 'Graduate exchange student, machine learning and computer vision',
    org: 'ETH Zürich',
    year: '2016',
  },
];
