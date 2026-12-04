import type { EducationData } from '../types/portfolio';

export const EDUCATION: EducationData = {
  degree: 'Bachelor of Technology (B.Tech)',
  field: 'Computer Science & Engineering',
  institution: 'Sanjivani University',
  location: 'Kopargaon, Maharashtra',
  expectedGraduation: '2027',
  overallCgpa: '7.00',
  cgpaMetrics: [
    {
      label: 'Overall CGPA',
      value: '7.00',
      sublabel: 'Cumulative Academic Standing',
    },
    {
      label: 'Second Year',
      value: '7.14',
      sublabel: 'Second Year CGPA',
    },
    {
      label: 'Third Year',
      value: '7.00',
      sublabel: 'Third Year CGPA',
    },
  ],
};
