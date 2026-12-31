export interface KreatoResource {
  id: string;
  index: string;
  title: string;
  category: 'Kit & Bundle' | 'Projects' | 'Tools & Labs' | 'Career' | 'Free Map';
  summary: string;
  spineColor: string;
  labelColor: string;
  format: string;
}

/**
 * Curated listing of resources available on Jay Porwal's Kreato storefront:
 * https://kreato.co.in/its-jayporwal
 *
 * Intentionally omits prices and stock claims — visitors always view live details on Kreato.
 */
export const kreatoResources: KreatoResource[] = [
  {
    id: 'job-ready-kit',
    index: '01',
    title: 'DevOps Job-Ready Kit',
    category: 'Kit & Bundle',
    summary: 'Structured preparation material focused on turning DevOps fundamentals into interview readiness.',
    spineColor: '#C86D51',
    labelColor: 'rgba(255,94,58,0.14)',
    format: 'Digital Kit',
  },
  {
    id: 'zero-to-hero',
    index: '02',
    title: 'Learn DevOps — Zero to Hero',
    category: 'Kit & Bundle',
    summary: 'Step-by-step learning companion guiding beginners from foundational concepts to deployment workflows.',
    spineColor: '#C44D7D',
    labelColor: 'rgba(255,77,141,0.14)',
    format: 'Learning Guide',
  },
  {
    id: 'interview-ready',
    index: '03',
    title: 'DevOps Career & Get Interview Ready',
    category: 'Career',
    summary: 'Practical career preparation guide built for freshers and early-career DevOps aspirants.',
    spineColor: '#8DA399',
    labelColor: 'rgba(255,182,39,0.2)',
    format: 'Career Guide',
  },
  {
    id: 'complete-bundle',
    index: '04',
    title: 'Complete DevOps Career Bundle',
    category: 'Kit & Bundle',
    summary: 'Combined collection bringing together core learning guides, projects, and job-prep resources.',
    spineColor: '#11131C',
    labelColor: 'rgba(17,19,28,0.08)',
    format: 'Resource Bundle',
  },
  {
    id: '10-projects',
    index: '05',
    title: '10 Real-World DevOps Projects',
    category: 'Projects',
    summary: 'Build, debug, and deploy practical projects designed to strengthen real portfolio proof.',
    spineColor: '#2B5F56',
    labelColor: 'rgba(20,184,138,0.14)',
    format: 'Project Guide',
  },
  {
    id: 'linux-apache',
    index: '06',
    title: 'Linux & Apache DevOps Starter Pack',
    category: 'Tools & Labs',
    summary: 'Hands-on starter guide covering essential Linux server tasks and Apache web hosting.',
    spineColor: '#8DA399',
    labelColor: 'rgba(255,182,39,0.2)',
    format: 'Starter Pack',
  },
  {
    id: 'project-to-job',
    index: '07',
    title: 'DevOps Project to Job Blueprint',
    category: 'Career',
    summary: 'Framework for presenting hands-on projects clearly on resumes and in technical interviews.',
    spineColor: '#C86D51',
    labelColor: 'rgba(255,94,58,0.14)',
    format: 'Blueprint',
  },
  {
    id: 'skill-test-book',
    index: '08',
    title: 'DevOps Skill Test Book',
    category: 'Career',
    summary: 'Practice workbook designed to test core troubleshooting and DevOps reasoning.',
    spineColor: '#C44D7D',
    labelColor: 'rgba(255,77,141,0.14)',
    format: 'Workbook',
  },
  {
    id: 'aws-starter',
    index: '09',
    title: 'AWS Starter Lab Pack',
    category: 'Tools & Labs',
    summary: 'Guided cloud labs for getting hands-on with foundational AWS services and setups.',
    spineColor: '#8DA399',
    labelColor: 'rgba(255,182,39,0.2)',
    format: 'Lab Pack',
  },
  {
    id: 'jenkins-workflows',
    index: '10',
    title: 'Jenkins Practical Workflows',
    category: 'Tools & Labs',
    summary: 'Practical guide walking through CI/CD pipelines and automated build workflows in Jenkins.',
    spineColor: '#2B5F56',
    labelColor: 'rgba(20,184,138,0.14)',
    format: 'Workflow Guide',
  },
  {
    id: 'docker-handbook',
    index: '11',
    title: 'Docker Complete Handbook',
    category: 'Tools & Labs',
    summary: 'Structured containerization handbook covering images, containers, and practical DevOps usage.',
    spineColor: '#2B5F56',
    labelColor: 'rgba(20,184,138,0.14)',
    format: 'Handbook',
  },
  {
    id: 'free-learning-map',
    index: '12',
    title: 'Free DevOps & Cloud Learning Map',
    category: 'Free Map',
    summary: 'Free starting roadmap to help students organize what to learn first in DevOps and Cloud.',
    spineColor: '#2B5F56',
    labelColor: 'rgba(20,184,138,0.16)',
    format: 'Free Roadmap',
  },
];
