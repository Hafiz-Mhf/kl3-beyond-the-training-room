export const FICTIONAL_EMPLOYEE = {
  employeeId: 'DEMO001',
  fullName: 'Sample Employee',
  email: 'employee@example.com',
  division: 'Sample Division',
  supervisorName: 'Sample Supervisor',
  supervisorEmail: 'supervisor@example.com',
} as const;

export const COMMUNICATION_SAMPLE = {
  courseName: 'Communication Training',
  externalOtherProgramme: 'External Workplace Communication & Presentation Workshop',
  monthYear: 'August 2026',
  trainingDateDisplay: '18 August 2026',
  trainingDateInput: '08-18-2026',
  emailDate: '30 November 2026',
  deadlineDate: '2 December 2026',
  department: 'Sample Department',
  supervisorLabel: 'Immediate Supervisor',
  senderName: 'Hanisah Nabihah Azlan',
  senderAvatar: 'H',
  senderContactName: 'Hani',
  senderEmail: 'hanisahnabihah@mranti.my',
  senderSignatureName: 'Hanisah Nabihah (Hani)',
  senderTeam: 'Talent Development',
  senderDivision: 'Human Resource Division',
  recipientLabel: 'Employee',
  emailSubject: 'Kirkpatrick Level 3 Application - Self Assessment for Communication Training',
  safeJotformLinkLabel: 'Official KL3 Self-Assessment Jotform Link (provided in your email)',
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
  trainingDateCombinedLabel: 'Date of internal / external training / Tarikh Pembelajaran',
  trainingProgrammeCombinedLabel: 'Internal / External Learning Programme / Program Pembelajaran',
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
} as const;

export const SUPERVISOR_COPY = {
  emailSubject: 'A task is assigned to you.',
  emailSender: 'Jotform <noreply@mranti.my>',
  instruction:
    "Manager's Evaluation is assigned to you. Please complete this task within 3 days from receipt date.",
} as const;
