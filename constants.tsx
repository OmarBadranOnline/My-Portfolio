
import { Experience, Skill, Leadership } from './types';

export const SECTION_BRIEFINGS: Record<string, string> = {
  identity: "Omar Badran. Application Security, Networks & Governance, and Web Development. Secure Growth Hacker.",
  arsenal: "Core competencies in Security & GRC, Systems & Networking, and Full-stack Web Development.",
  deployment: "Professional timeline: Application Security Specialist, Programming Instructor, and Web Development roles.",
  leadership: "Leadership & Volunteering: CEO/Founder roles, Marketing Directorships, and Community Building.",
  uplink: "Connect for collaboration: Open for Application Security and Web Development opportunities."
};

export const EXPERIENCES: Experience[] = [
  {
    id: 'EXP-01',
    role: 'Application Security Specialist',
    company: 'Major Travel & Tourism Company',
    period: 'Current',
    description: [
      'Engineered and managed the end-to-end security architecture for a high-volume B2B flight booking system.',
      'Developed and implemented robust security protocols to encrypt sensitive financial data and protect against data leaks.',
      'Conducted continuous system monitoring and threat analysis to identify, report, and mitigate potential infrastructure vulnerabilities.'
    ],
    type: 'security'
  },
  {
    id: 'EXP-02',
    role: 'Programming Instructor',
    company: 'Eraa Soft Academy',
    period: 'Previous',
    description: [
        'Conducted intensive training courses on programming fundamentals and web development languages.',
        'Mentored students in debugging code and understanding core computer science concepts.'
    ],
    type: 'development'
  },
  {
    id: 'EXP-03',
    role: 'Marketing Specialist & Website Developer',
    company: 'TSC Elevate Your Work',
    period: 'Previous',
    description: [
      'Developed and managed client websites, optimizing code for user experience (UX) and loading performance.',
      'Implemented data-driven marketing campaigns that utilized web analytics to increase user engagement.'
    ],
    type: 'development'
  },
  {
    id: 'EXP-04',
    role: 'Head of Social Media & Website Manager',
    company: 'Elkheta Academy',
    period: 'Previous',
    description: [
      'Managed the official website’s backend and frontend content updates, ensuring 99.9% uptime.',
      'Grew the academy\'s social media presence through strategic content planning and audience analysis.'
    ],
    type: 'leadership'
  }
];

export const LEADERSHIP_ROLES: Leadership[] = [
  { role: 'CEO & Founder', organization: 'Online Now (Marketing Agency)' },
  { role: 'CEO & Founder', organization: 'Magara Academy' },
  { role: 'CEO & Founder', organization: 'TYW (Take Your Way)' },
  { role: 'Co-Founder', organization: 'Live In Mars' },
  { role: 'Marketing Manager', organization: 'Unit Enterprise' },
  { role: 'Marketing Director', organization: 'Wikistage E-JUST University' },
  { role: 'Marketing Specialist', organization: 'Bazouka Restaurants, Egyptian Carvo, FYA, SIC' },
  { role: 'Head of HR', organization: 'NHR Academy' },
  { role: 'Head of Graphic Design', organization: 'Science Giants' },
  { role: 'Head of Graphic Design', organization: 'How IT Was Invented Team' },
  { role: 'Speaker', organization: 'International Global Network (CONNECTAIK)' },
  { role: 'OC Member', organization: 'TEDx Zewail City' }
];

export const SKILLS: Skill[] = [
  {
    category: 'Security & GRC',
    items: ['App Security', 'Ethical Hacking', 'IT Governance', 'Risk Mgmt', 'Encryption', 'Vuln Assessment']
  },
  {
    category: 'Systems',
    items: ['Cloud Arch', 'Network Admin', 'Unix/Linux', 'Bash/Shell', 'Digital Logic']
  },
  {
    category: 'Programming',
    items: ['Python', 'C++', 'JavaScript', 'HTML', 'CSS']
  },
  {
      category: 'Web Dev',
      items: ['Content Dev', 'Site Mgmt', 'Performance Opt']
  },
  {
    category: 'Tools',
    items: ['Git/GitHub', 'Photoshop', 'UI/UX Design', 'Video Editing']
  },
  {
      category: 'Languages',
      items: ['Arabic (Native)', 'English (Fluent)', 'French (Intermediate)']
  }
];
