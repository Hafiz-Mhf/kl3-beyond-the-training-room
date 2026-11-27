import type { ApplicationAreaId } from '../state/experienceTypes';

export const FICTIONAL_EMPLOYEE = {
  employeeId: 'DEMO001',
  fullName: 'Sample Employee',
  email: 'employee@example.com',
  division: 'Sample Division',
  supervisorName: 'Sample Supervisor',
  supervisorEmail: 'supervisor@example.com',
} as const;

export const BOMBA_SAMPLE = {
  courseName: 'BOMBA Training',
  internalDate: '08-11-2026',
  externalDate: '08-11-2026',
  displayDateRange: '11–13 August 2026',
  externalOtherProgramme: 'External Fire Safety & Emergency Response Workshop',
  evaluationWindow: '3 months after training (up to 6 months for complex programmes)',
  objectives: [
    'Understand fire safety principles, regulations and emergency response procedures.',
    'Apply practical firefighting techniques and safely operate fire safety equipment.',
    'Strengthen emergency preparedness and response capabilities to ensure workplace safety.',
  ],
  objectivesSummary:
    'Understand fire safety principles, apply practical firefighting techniques, and strengthen workplace emergency preparedness.',
} as const;

export const JOURNEY_STAGES = [
  {
    id: 'train',
    title: 'Train',
    summary: 'Gain new knowledge and skills.',
    detail:
      'Attend your internal or external training programme and capture the key competencies relevant to your role.',
  },
  {
    id: 'apply',
    title: 'Apply',
    summary: 'Start applying right after training.',
    detail:
      'Put your new knowledge and skills into practice immediately after training across the full 3-month workplace application window (up to 6 months for more complex programmes).',
  },
  {
    id: 'reflect',
    title: 'Reflect',
    summary: 'Receive your KL3 email after 3 months.',
    detail:
      'Three months after completing a training programme registered by Talent Development, open your KL3 email containing your learning objectives and share the changes you applied at work, big or small.',
  },
  {
    id: 'validate',
    title: 'Validate',
    summary: 'Your supervisor reviews your application.',
    detail:
      'Your immediate supervisor receives a task notification to confirm workplace demonstration and performance improvement.',
  },
] as const;

export const APPLICATION_AREAS: readonly {
  id: ApplicationAreaId;
  title: string;
  tagline: string;
  scenarioPrompt: string;
  passiveChoice: string;
  transferChoice: string;
  coachingTip: string;
  example: string;
}[] = [
  {
    id: 'knowledge-sharing',
    title: 'Knowledge Sharing',
    tagline: 'Share insights and learning with teammates.',
    scenarioPrompt: 'You just completed BOMBA Training on workplace evacuation steps.',
    passiveChoice: 'Save the training slides in a personal folder for later.',
    transferChoice: 'Brief teammates on floor evacuation routes and assembly steps.',
    coachingTip:
      'Saving notes helps recall, but KL3 looks for visible workplace action — try the transfer move.',
    example:
      'Hypothetical example: Brief your team on emergency evacuation procedures and assembly responsibilities after attending BOMBA Training.',
  },
  {
    id: 'work-improvement',
    title: 'Work Improvement',
    tagline: 'Boost day-to-day task efficiency and quality.',
    scenarioPrompt: 'You learned a structured checklist technique during your course.',
    passiveChoice: 'Keep using the old informal steps because everyone is used to them.',
    transferChoice: 'Update a recurring safety or workflow checklist with the new steps.',
    coachingTip:
      'Familiar habits feel easy, but KL3 measures how new skills improve everyday work — try the transfer move.',
    example:
      'Hypothetical example: Update a recurring workplace safety or operational checklist using structured steps learned in training.',
  },
  {
    id: 'problem-solving',
    title: 'Problem Solving',
    tagline: 'Apply structured concepts to decision-making.',
    scenarioPrompt: 'A recurring bottleneck or hazard shows up during routine operations.',
    passiveChoice: 'Work around the issue silently without applying the new framework.',
    transferChoice: 'Apply the training method to diagnose the root cause and propose a fix.',
    coachingTip:
      'Working around the issue leaves the root cause untouched — try applying what you learned.',
    example:
      'Hypothetical example: Identify a recurring process bottleneck or hazard during routine reviews and propose a practical fix.',
  },
  {
    id: 'collaboration-innovation',
    title: 'Collaboration & Innovation',
    tagline: 'Bring fresh ideas and strengthen cross-team work.',
    scenarioPrompt: 'Your new training insight could help another unit streamline handoffs.',
    passiveChoice: 'Keep the idea inside your own task list without involving other teams.',
    transferChoice: 'Partner with another unit to co-design a smoother shared workflow.',
    coachingTip:
      'Cross-team impact starts when ideas leave one desk — try the collaborative transfer move.',
    example:
      'Hypothetical example: Partner with colleagues from another unit to jointly refine a shared workflow or preparedness drill.',
  },
] as const;

export const JOTFORM_COPY = {
  formTitle: 'Level 3 Kirkpatrick Self Evaluation Form',
  formSubtitle: 'Borang penilaian Kirkpatrick Tahap 3',
  employeeIdLabel: 'Employee ID / Nombor ID Pekerja',
  fullNameLabel: 'Full Name / Nama Penuh',
  emailLabel: 'Your Email Address / Alamat Emel Anda',
  divisionLabel: 'Division / Divisyen',
  supervisorNameLabel: "Direct Supervisor's Name / Nama Penyelia Anda",
  supervisorEmailLabel: "Direct Supervisor's Email Address / Alamat Emel Penyelia Anda",
  trainingTypeLabel: 'Training Type / Jenis Kursus',
  internalDateLabel: 'Date of internal training / Tarikh Pembelajaran',
  internalProgrammeLabel: 'Internal Learning Programme / Program Pembelajaran',
  externalDateLabel: 'Date of external training / Tarikh Pembelajaran',
  externalProgrammeLabel: 'External Learning Programme / Program Pembelajaran',
  externalIfNotListedLabel: 'if not listed above',
  learningObjectivesLabel: 'Learning Objectives / Objektif Pembelajaran',
  q1Label:
    '1. What are the knowledge/skills/competencies that you have gained from the learning programme.',
  q2Label:
    '2. Have you demonstrated the knowledge and skills gained from the learning programme? / Adakah anda mengaplikasikan pengetahuan dan kemahiran yang dipelajari daripada program pembelajaran ini?',
  q3Label:
    '3. Has the learning programme helped improve your job performance? / Adakah program pembelajaran ini membantu meningkatkan prestasi kerja anda?',
  elaborateLabel: 'Elaborate for the above.',
  q1SampleResponse:
    'I learned fire safety principles, emergency evacuation procedures, and how to identify common workplace fire hazards.',
} as const;

export const YES_NO_ELABORATIONS = {
  q2: {
    yes: 'I reviewed our floor evacuation procedures and briefed teammates on assembly point responsibilities after training.',
    no: 'I have not yet had a scheduled safety drill or workplace situation to apply these skills; I plan to contribute during the next quarterly briefing.',
  },
  q3: {
    yes: 'I can identify potential fire hazards more confidently during routine workspace checks and safety walk-throughs.',
    no: 'I have not yet observed a measurable change in my daily job performance because my recent tasks have not involved emergency response duties.',
  },
} as const;

export const SUPERVISOR_COPY = {
  emailSubject: 'A task is assigned to you.',
  emailSender: 'Jotform <noreply@mranti.my>',
  instruction:
    "Manager's Evaluation is assigned to you. Please complete this task within 3 days from receipt date.",
  responsibilities: [
    {
      title: '1. Confirm Demonstration of Application',
      detail:
        'Validate whether the employee has demonstrated the knowledge and skills gained from training in their actual work.',
    },
    {
      title: '2. Validate Actual Performance Improvement',
      detail:
        'Confirm observable improvements in job performance, quality, efficiency, or preparedness — or note where opportunities are still upcoming.',
    },
  ],
  conceptualNote:
    'Actual manager evaluation controls and final approval buttons live inside the official Jotform task link and are intentionally shown conceptually here.',
} as const;

export const CLOSING_TAKEAWAYS = [
  'Start applying what you learned immediately after training across the 3-month window.',
  'Every change matters. Even small improvements in your behaviour or work practices count.',
  'After 3 months (up to 6 months for complex courses), open your KL3 email with learning objectives to reflect.',
  'Immediate supervisors review and validate within 3 days of receipt.',
] as const;
