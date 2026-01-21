import { Job } from '@/types/job';

export const DUMMY_JOBS: Job[] = [
  {
    id: '1',
    title: 'Senior Frontend Developer',
    company: 'TechCorp',
    location: 'Nairobi',
    type: 'full-time',
    salary: { min: 120000, max: 180000 },
    description: 'Build amazing user interfaces with React and TypeScript',
    postedAt: new Date('2024-01-15'),
    tags: ['React', 'TypeScript', 'Next.js']
  },
  {
    id: '2',
    title: 'Backend Engineer',
    company: 'StartupXYZ',
    location: 'Lagos',
    type: 'remote',
    salary: { min: 90000, max: 140000 },
    description: 'Design and implement scalable backend systems',
    postedAt: new Date('2024-01-20'),
    tags: ['Node.js', 'PostgreSQL', 'AWS']
  },
  {
    id: '3',
    title: 'UI/UX Designer',
    company: 'DesignStudio',
    location: 'Cape Town',
    type: 'part-time',
    salary: { min: 60000, max: 90000 },
    description: 'Create beautiful and intuitive user experiences',
    postedAt: new Date('2024-01-18'),
    tags: ['Figma', 'Design Systems', 'User Research']
  },
  {
    id: '4',
    title: 'Full Stack Developer',
    company: 'InnovateLab',
    location: 'Kampala',
    type: 'full-time',
    salary: { min: 100000, max: 150000 },
    description: 'Work on both frontend and backend technologies',
    postedAt: new Date('2024-01-22'),
    tags: ['React', 'Node.js', 'MongoDB']
  },
  {
    id: '5',
    title: 'DevOps Engineer',
    company: 'CloudFirst',
    location: 'Accra',
    type: 'remote',
    salary: { min: 110000, max: 160000 },
    description: 'Manage cloud infrastructure and deployment pipelines',
    postedAt: new Date('2024-01-25'),
    tags: ['Docker', 'Kubernetes', 'CI/CD']
  },
  {
    id: '6',
    title: 'Mobile Developer',
    company: 'AppMakers',
    location: 'Nairobi',
    type: 'full-time',
    salary: { min: 95000, max: 135000 },
    description: 'Build cross-platform mobile applications',
    postedAt: new Date('2024-01-12'),
    tags: ['React Native', 'Flutter', 'Mobile UI']
  },
  {
    id: '7',
    title: 'Data Scientist',
    company: 'DataDriven',
    location: 'Johannesburg',
    type: 'remote',
    salary: { min: 130000, max: 200000 },
    description: 'Analyze data and build machine learning models',
    postedAt: new Date('2024-01-28'),
    tags: ['Python', 'Machine Learning', 'SQL']
  },
  {
    id: '8',
    title: 'Product Manager',
    company: 'ProductCo',
    location: 'Lagos',
    type: 'full-time',
    salary: { min: 140000, max: 190000 },
    description: 'Lead product strategy and development',
    postedAt: new Date('2024-01-30'),
    tags: ['Strategy', 'Analytics', 'Agile']
  },
  {
    id: '9',
    title: 'Junior Frontend Developer',
    company: 'LearnTech',
    location: 'Dar es Salaam',
    type: 'part-time',
    salary: { min: 45000, max: 70000 },
    description: 'Start your career in frontend development',
    postedAt: new Date('2024-01-14'),
    tags: ['HTML', 'CSS', 'JavaScript']
  },
  {
    id: '10',
    title: 'Security Engineer',
    company: 'SecureNet',
    location: 'Kigali',
    type: 'remote',
    salary: { min: 115000, max: 170000 },
    description: 'Protect systems and data from security threats',
    postedAt: new Date('2024-01-26'),
    tags: ['Cybersecurity', 'Penetration Testing', 'Risk Assessment']
  }
];

export const LOCATIONS = [
  'All Locations',
  'Nairobi',
  'Lagos',
  'Cape Town',
  'Kampala',
  'Accra',
  'Johannesburg',
  'Dar es Salaam',
  'Kigali'
];