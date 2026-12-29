// Experience and education shown on the home page.
// Keep work descriptions at resume level of detail.

export interface Role {
  when: string;
  role: string;
  org: string;
  place?: string;
  note: string;
}

export interface School {
  when: string;
  school: string;
  credential: string;
  detail?: string;
}

export const EXPERIENCE: Role[] = [
  {
    when: 'May 2023 – Present',
    role: 'Manufacturing Technician',
    org: 'RTX (Raytheon)',
    place: 'Goleta, CA',
    note: 'Hands-on manufacturing work under strict safety and quality requirements.',
  },
  {
    when: '2026',
    role: 'REACH Intern',
    org: 'Vandenberg Space Force Base',
    note: 'Completed an internship at Vandenberg SFB through REACH.',
  },
  {
    when: 'Jul 2022 – May 2023',
    role: 'Quality Assurance Technician',
    org: 'Seymour Duncan',
    place: 'Santa Barbara, CA',
    note: 'Tested, troubleshot and repaired PCBA assemblies, investigated quality issues, and verified vendor materials against spec.',
  },
  {
    when: 'Aug 2021 – Jul 2022',
    role: 'Production Lead',
    org: 'Seymour Duncan',
    place: 'Santa Barbara, CA',
    note: 'Led assembly for teams of 10–20, coordinating work orders and quality at 450+ pickups per shift.',
  },
  {
    when: 'May 2021 – Aug 2021',
    role: 'Assembler',
    org: 'Seymour Duncan',
    place: 'Santa Barbara, CA',
    note: 'Built around 400 guitar pickups a night on the assembly line. Learned to solder here.',
  },
];

export const EDUCATION: School[] = [
  {
    when: 'Expected 2028',
    school: 'Santa Barbara City College',
    credential: 'AS-T, Computer Science',
    detail: 'GPA 3.57',
  },
  {
    when: 'Sept 2021',
    school: 'UCLA Extension',
    credential: 'Full Stack Developer Certificate',
    detail: 'GPA 4.0',
  },
];
