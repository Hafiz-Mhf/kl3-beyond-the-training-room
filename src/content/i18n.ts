import type { ApplicationAreaId, Locale, SceneId } from '../state/experienceTypes';

export interface LocalizedCopy {
  shell: {
    skipToContent: string;
    homeAria: string;
    guideBadge: string;
    guideSubtitle: string;
    stepOf: (step: number, total: number) => string;
    progressNavLabel: string;
    back: string;
    continue: string;
    next: string;
    sfxLabel: string;
    musicLabel: string;
    sfxEnableAria: string;
    sfxMuteAria: string;
    musicPlayAria: string;
    musicMuteAria: string;
    musicToggleAria: string;
    musicIslandAria: string;
    musicIslandRegionAria: string;
    musicPrevAria: string;
    musicNextAria: string;
    musicVolumeAria: string;
    musicSeekAria: string;
    musicPlaylistAria: string;
    musicCloseAria: string;
    musicUnavailableAria: string;
    musicUnavailableTitle: string;
  };
  scenesMeta: Record<SceneId, { title: string; shortLabel: string; actLabel: string }>;
  sc01: {
    leadText: string;
    accentText: string;
    subtitle: string;
    cta: string;
    portalAria: string;
    gateOpenAria: string;
  };
  sc02: {
    leadText: string;
    accentText: string;
    subtitle: string;
    tapCue: string;
    activeCue: string;
    stages: readonly {
      id: string;
      title: string;
      summary: string;
      detail: string;
    }[];
  };
  sc03: {
    leadText: string;
    accentText: string;
    subtitle: string;
    trainingTitle: string;
    trainingSub: string;
    workplaceTitle: string;
    workplaceSub: string;
    connectBtn: string;
    promptIdle: string;
    lockedHint: string;
    definitionPrefix: string;
    definitionBody: string;
    bridgeConnectedAria: string;
    bridgeGapAria: string;
  };
  sc04: {
    leadText: string;
    accentText: string;
    subtitle: string;
    exampleLabel: string;
    areaTapCue: string;
    areaActiveCue: string;
    areas: readonly {
      id: ApplicationAreaId;
      title: string;
      tagline: string;
      example: string;
    }[];
  };
  sc05: {
    leadText: string;
    accentText: string;
    subtitle: string;
    tablistAria: string;
    tabs: readonly { id: 'email' | 'jotform'; label: string }[];
    emailRefBadge: string;
    emailLanguageNote: string;
    previewJotformCta: string;
    previewJotformHint: string;
    jotformRefBadge: string;
    jotformReadOnlyNote: string;
    secEmployee: string;
    secTraining: string;
    secObjectives: string;
    secQuestions: string;
    trainingTypeValue: string;
    externalDiffLead: string;
    externalDiffBody: string;
    objectivesPlaceholder: string;
    applicationBannerLead: string;
    applicationBannerBody: string;
    q1Placeholder: string;
    q2Placeholder: string;
    q3Placeholder: string;
    selectPromptNote: string;
    showSampleBtn: string;
    hideSampleBtn: string;
    illustrativeBadge: string;
    illustrativeBadgeChoice: (val: 'yes' | 'no') => string;
    commSamples: {
      q1: string;
      q2: { yes: string; no: string };
      q3: { yes: string; no: string };
    };
    yesBtn: string;
    noBtn: string;
    handoffHeading: string;
    handoffBody: string;
    handoffNote: string;
    /* Preserved display helpers consumed by untouched SC06SupervisorSim */
    q1Sample: string;
    elaborations: {
      q2: { yes: string; no: string };
      q3: { yes: string; no: string };
    };
    branchLabel: (type: 'internal' | 'external') => string;
    yesNoWord: (val: 'yes' | 'no' | null) => string;
  };
  sc06: {
    leadText: string;
    accentText: string;
    subtitle: string;
    stepsAria: string;
    steps: readonly { id: 'notification' | 'review' | 'responsibilities'; label: string }[];
    simBadge: string;
    conceptualTag: string;
    slaBadge: string;
    viewTaskBtn: string;
    goToInboxBtn: string;
    goToInboxTitle: string;
    emailHelper: string;
    lockedHint: string;
    trainingFieldLabel: string;
    q1SummaryLabel: string;
    q2SummaryLabel: string;
    q3SummaryLabel: string;
    respHeading: string;
    responsibilities: readonly { title: string; detail: string }[];
    conceptualNote: string;
    ctaReview: string;
    ctaResp: string;
  };
  sc07: {
    leadText: string;
    accentText: string;
    subtitle: string;
    pillars: readonly [string, string, string];
    takeaways: readonly string[];
    nextStepHeading: string;
    nextStepBody: string;
    disclaimer: string;
    replayCta: string;
  };
}

export const COPY: Record<Locale, LocalizedCopy> = {
  en: {
    shell: {
      skipToContent: 'Skip to content',
      homeAria: 'MRANTI 30 Years — Return to home page',
      guideBadge: 'KL3 Quick Guide',
      guideSubtitle: 'Quick Guide',
      stepOf: (step, total) => `Step ${step} of ${total}`,
      progressNavLabel: 'Experience progress',
      back: 'Back',
      continue: 'Continue',
      next: 'Next',
      sfxLabel: 'SFX',
      musicLabel: 'Music',
      sfxEnableAria: 'SFX — Enable sound effects',
      sfxMuteAria: 'SFX — Mute sound effects',
      musicPlayAria: 'Play background music',
      musicMuteAria: 'Mute background music',
      musicToggleAria: 'Toggle background music',
      musicIslandAria: 'Open music player',
      musicIslandRegionAria: 'Background music player',
      musicPrevAria: 'Previous track',
      musicNextAria: 'Next track',
      musicVolumeAria: 'Music volume',
      musicSeekAria: 'Seek track position',
      musicPlaylistAria: 'Select background track',
      musicCloseAria: 'Close music player',
      musicUnavailableAria: 'Background music track not added yet',
      musicUnavailableTitle: 'Music slot ready — add an approved track later',
    },
    scenesMeta: {
      SC01: { title: 'Beyond the Training Room', shortLabel: 'Start', actLabel: 'Discover' },
      SC02: { title: 'The Learning Journey', shortLabel: 'Journey', actLabel: 'Discover' },
      SC03: { title: 'Why KL3 Matters', shortLabel: 'Why KL3', actLabel: 'Discover' },
      SC04: { title: 'Learning in Action', shortLabel: 'In Action', actLabel: 'Explore' },
      SC05: {
        title: 'Employee Self-Assessment',
        shortLabel: 'Employee Self-Assessment',
        actLabel: 'Experience',
      },
      SC06: {
        title: 'Supervisor Evaluation',
        shortLabel: 'Supervisor Evaluation',
        actLabel: 'Experience',
      },
      SC07: { title: 'Make Learning Count', shortLabel: 'Wrap Up', actLabel: 'Closing' },
    },
    sc01: {
      leadText: 'Beyond the',
      accentText: 'Training Room',
      subtitle:
        "Finished your training? Great — now let's see how what you learned actually helps your day-to-day work.",
      cta: 'Begin Your Journey',
      portalAria: 'Luminous interactive portal leading from training into everyday workplace impact',
      gateOpenAria: 'Open interactive KL3 gate',
    },
    sc02: {
      leadText: 'The Learning',
      accentText: 'Journey',
      subtitle:
        'Kirkpatrick Level 3 (KL3) checks how you apply training on the job — start right after your course across the 3-month window before your KL3 email arrives.',
      tapCue: 'Tap to view',
      activeCue: 'Viewing',
      stages: [
        {
          id: 'train',
          title: 'Train',
          summary: 'Gain knowledge & skills in training.',
          detail:
            'Attend your internal or external course and pick up the core knowledge, skills, and competencies for your role.',
        },
        {
          id: 'apply',
          title: 'Apply',
          summary: 'Start right after training (3-month window).',
          detail:
            'Begin applying what you learned immediately after training. The full 3-month post-training window (up to 6 months for more complex programmes) is your time to put new skills into daily work.',
        },
        {
          id: 'reflect',
          title: 'Reflect',
          summary: 'Receive your KL3 email after 3 months.',
          detail:
            'Three months after completing a training programme registered by Talent Development, you receive your KL3 self-assessment email containing your learning objectives — reflect on the changes you applied at work, big or small.',
        },
        {
          id: 'validate',
          title: 'Validate',
          summary: 'Your supervisor reviews within 3 days.',
          detail:
            'Once you submit, your immediate supervisor receives a quick task notification to review your reflection and confirm workplace application within 3 days.',
        },
      ],
    },
    sc03: {
      leadText: 'Why KL3',
      accentText: 'Matters',
      subtitle: 'Knowing ≠ Doing — tap below to connect training to everyday work.',
      trainingTitle: 'Training',
      trainingSub: 'New skills & ideas',
      workplaceTitle: 'Workplace',
      workplaceSub: 'Real action on the job',
      connectBtn: 'Connect Learning to Work',
      promptIdle: 'Tap Connect Learning to Work above to see how KL3 bridges the gap.',
      lockedHint: 'Click "Connect Learning to Work" above to continue',
      definitionPrefix: 'Kirkpatrick Level 3 (KL3)',
      definitionBody:
        'simply checks whether you actually got to use what you learned from training in your day-to-day work.',
      bridgeConnectedAria: 'Glowing suspension bridge connecting Training to Workplace',
      bridgeGapAria: 'Unconnected gap between Training and Workplace',
    },
    sc04: {
      leadText: 'Learning in',
      accentText: 'Action',
      subtitle: 'Learning can be demonstrated in various ways such as the following:',
      exampleLabel: 'Workplace Application Example',
      areaTapCue: 'View',
      areaActiveCue: 'Selected',
      areas: [
        {
          id: 'knowledge-sharing',
          title: 'Knowledge Sharing',
          tagline: 'Share useful takeaways with teammates.',
          example:
            'After attending BOMBA Training, you share the correct emergency evacuation procedures with your teammates during a team briefing.',
        },
        {
          id: 'work-improvement',
          title: 'Work Improvement',
          tagline: 'Make everyday workflows clearer and safer.',
          example:
            "You apply what you learned during BOMBA Training to improve your department's emergency evacuation checklist.",
        },
        {
          id: 'problem-solving',
          title: 'Problem Solving',
          tagline: 'Use new skills to address workplace issues.',
          example:
            'Using knowledge gained from BOMBA Training, you identify an obstruction along an emergency evacuation route and take appropriate action to address the issue.',
        },
        {
          id: 'collaboration-innovation',
          title: 'Collaboration and Innovation',
          tagline: 'Work with colleagues to build better practices.',
          example:
            'You collaborate with colleagues to improve workplace emergency preparedness by developing better evacuation procedures using knowledge gained from the training.',
        },
      ],
    },
    sc05: {
      leadText: 'Employee',
      accentText: 'Self-Assessment',
      subtitle:
        'Three months after completing a training programme registered by Talent Development, you will receive a KL3 self-assessment email from Talent Development. Explore the sample email and Jotform assessment below to understand what to expect.',
      tablistAria: 'Employee Self-Assessment preview sections',
      tabs: [
        { id: 'email', label: 'KL3 Email' },
        { id: 'jotform', label: 'Jotform Self-Assessment' },
      ],
      emailRefBadge: 'Sample Email · For Reference Only',
      emailLanguageNote: 'Historical sample dates · Original English email format',
      previewJotformCta: 'Preview Jotform Assessment',
      previewJotformHint: 'Opens the read-only Jotform preview right here — no live form or sign-in required.',
      jotformRefBadge: 'Interactive Preview · Nothing is saved or sent',
      jotformReadOnlyNote: 'Optional to explore',
      secEmployee: '1. Employee Information',
      secTraining: '2. Training Information',
      secObjectives: '3. Learning Objectives',
      secQuestions: '4. Self-Assessment Questions',
      trainingTypeValue: 'Internal Training / External Training',
      externalDiffLead: 'Internal vs. External Training:',
      externalDiffBody:
        'Both paths ask for training date, programme name, and learning objectives. External Training also includes an optional "if not listed above" field when your course is not in the dropdown.',
      objectivesPlaceholder:
        'Copied from your KL3 invitation email, where applicable for your registered programme.',
      applicationBannerLead: 'Every change matters, whether big or small.',
      applicationBannerBody:
        'Share the changes you have applied in your behaviour or work practices as a result of the training. Even small improvements count.',
      q1Placeholder:
        'Briefly list the main knowledge, skills, or competencies you gained from the training.',
      q2Placeholder:
        'Select Yes or No above to explore an illustrative sample response for this question.',
      q3Placeholder:
        'Select Yes or No above to explore an illustrative sample response for this question.',
      selectPromptNote: 'Optional: tap Yes or No to preview how this question works',
      showSampleBtn: 'Show sample response',
      hideSampleBtn: 'Hide sample response',
      illustrativeBadge: 'Illustrative example · Communication Training',
      illustrativeBadgeChoice: (val) =>
        `Illustrative example (${val === 'yes' ? 'Yes' : 'No'}) · Communication Training`,
      commSamples: {
        q1: 'I learned structured listening, concise message framing, and practical ways to align updates clearly across teams.',
        q2: {
          yes: 'I started using concise bullet-point summaries during weekly team updates so action items and owners are clear right away.',
          no: 'I have not led a cross-team briefing since the course yet, so I plan to apply the structured framing during our next project review.',
        },
        q3: {
          yes: 'Team follow-ups require fewer clarification emails and meeting handoffs run more smoothly.',
          no: 'I have not observed a measurable change in my daily tasks yet, as my recent work has been mostly independent desk analysis.',
        },
      },
      yesBtn: 'Yes',
      noBtn: 'No',
      handoffHeading: 'What happens after you submit?',
      handoffBody:
        'Once you submit your self-assessment through the actual Jotform, it will be forwarded to your immediate supervisor for evaluation.',
      handoffNote: 'This preview does not collect or submit any information.',
      q1Sample:
        'I learned key fire safety basics, evacuation steps, and how to spot everyday fire hazards around the office.',
      elaborations: {
        q2: {
          yes: 'I went through our floor evacuation plan and gave teammates a quick briefing on assembly steps.',
          no: 'We have not had a safety drill or situation to use this yet — I plan to join and contribute at the next quarterly briefing.',
        },
        q3: {
          yes: 'I feel more confident spotting potential fire hazards during regular workspace checks.',
          no: 'I have not seen a change in daily work yet since my recent tasks have not involved emergency response duties.',
        },
      },
      branchLabel: (type) => (type === 'internal' ? 'Internal Training' : 'External Training'),
      yesNoWord: (val) => (val === 'yes' ? 'Yes' : val === 'no' ? 'No' : '—'),
    },
    sc06: {
      leadText: 'Supervisor',
      accentText: 'Evaluation',
      subtitle: 'See how your supervisor receives and evaluates your submitted self-assessment.',
      stepsAria: 'Supervisor evaluation simulation steps',
      steps: [
        { id: 'notification', label: '1. Email Notification' },
        { id: 'review', label: '2. Review Submission' },
        { id: 'responsibilities', label: '3. Supervisor Role' },
      ],
      simBadge: 'Supervisor Evaluation Simulation · Same Sample Answers',
      conceptualTag: 'Preview only',
      slaBadge: '3-day window',
      viewTaskBtn: 'View Task',
      goToInboxBtn: 'Go to Inbox',
      goToInboxTitle: 'Local simulation only — tap View Task to preview the summary',
      emailHelper:
        'Tap View Task above to preview the submitted sample reflection carried over from your employee walkthrough.',
      lockedHint: 'Click "View Task" above to continue',
      trainingFieldLabel: 'Training',
      q1SummaryLabel: 'Q1 · What They Learned',
      q2SummaryLabel: 'Q2 · Applied at Work:',
      q3SummaryLabel: 'Q3 · Helped Job Performance:',
      respHeading: 'Supervisor Evaluation Responsibilities',
      responsibilities: [
        {
          title: '1. Confirm Workplace Application',
          detail:
            'Check whether the staff member had the chance to put their training skills into practice on the job.',
        },
        {
          title: '2. Confirm Real Work Improvement',
          detail:
            'Validate noticeable improvements in quality, speed, or readiness — or note when opportunities are still coming up.',
        },
      ],
      conceptualNote:
        'The actual manager evaluation fields live inside the official Jotform task link and are kept conceptual here.',
      ctaReview: 'Review Responsibilities',
      ctaResp: 'Continue',
    },
    sc07: {
      leadText: 'Make Learning',
      accentText: 'Count.',
      subtitle: 'Every training is a chance to make daily work a little smoother and smarter.',
      pillars: ['Learn', 'Apply', 'Impact'],
      takeaways: [
        'Start applying what you learned immediately after training across the 3-month window.',
        'Every change matters. Even small improvements in your behaviour or work practices count.',
        'After 3 months (up to 6 months for complex courses), open your KL3 email with learning objectives to reflect.',
        'Immediate supervisors review and validate within 3 days of receipt.',
      ],
      nextStepHeading: 'Ready for your official assessment?',
      nextStepBody:
        'Open your original Talent Development KL3 email to access your official Jotform link and deadline. Your supervisor evaluation follows after you submit.',
      disclaimer:
        'Completing this guide does not count as official KL3 assessment completion.',
      replayCta: 'Replay Experience',
    },
  },
  ms: {
    shell: {
      skipToContent: 'Terus ke kandungan',
      homeAria: 'MRANTI 30 Years — Kembali ke halaman utama',
      guideBadge: 'Panduan Ringkas KL3',
      guideSubtitle: 'Panduan Ringkas',
      stepOf: (step, total) => `Langkah ${step} / ${total}`,
      progressNavLabel: 'Kemajuan panduan',
      back: 'Kembali',
      continue: 'Teruskan',
      next: 'Seterusnya',
      sfxLabel: 'Bunyi',
      musicLabel: 'Muzik',
      sfxEnableAria: 'Bunyi — Aktifkan kesan bunyi',
      sfxMuteAria: 'Bunyi — Senyapkan kesan bunyi',
      musicPlayAria: 'Mainkan muzik latar',
      musicMuteAria: 'Senyapkan muzik latar',
      musicToggleAria: 'Tukar muzik latar',
      musicIslandAria: 'Buka pemain muzik',
      musicIslandRegionAria: 'Pemain muzik latar',
      musicPrevAria: 'Lagu sebelumnya',
      musicNextAria: 'Lagu seterusnya',
      musicVolumeAria: 'Kelantangan muzik',
      musicSeekAria: 'Laras kedudukan lagu',
      musicPlaylistAria: 'Pilih lagu latar',
      musicCloseAria: 'Tutup pemain muzik',
      musicUnavailableAria: 'Muzik latar belum dimuat naik',
      musicUnavailableTitle: 'Slot muzik sedia — muat naik trek rasmi kemudian',
    },
    scenesMeta: {
      SC01: { title: 'Dari Teori ke Praktik', shortLabel: 'Mula', actLabel: 'Kenali' },
      SC02: { title: 'Perjalanan Pembelajaran', shortLabel: 'Perjalanan', actLabel: 'Kenali' },
      SC03: { title: 'Kenapa KL3 Penting', shortLabel: 'Kenapa KL3', actLabel: 'Kenali' },
      SC04: { title: 'Ilmu Dalam Tindakan', shortLabel: 'Tindakan', actLabel: 'Teroka' },
      SC05: {
        title: 'Penilaian Kendiri Staf',
        shortLabel: 'Penilaian Kendiri Staf',
        actLabel: 'Simulasi',
      },
      SC06: {
        title: 'Penilaian oleh Penyelia',
        shortLabel: 'Penilaian Penyelia',
        actLabel: 'Simulasi',
      },
      SC07: { title: 'Jadikan Ilmu Bermakna', shortLabel: 'Tamat', actLabel: 'Penutup' },
    },
    sc01: {
      leadText: 'Dari Teori',
      accentText: 'ke Praktik',
      subtitle:
        'Dah habis kursus? Bagus — jom tengok macam mana ilmu yang dipelajari bantu kerja harian anda.',
      cta: 'Mula Sekarang',
      portalAria: 'Portal cahaya interaktif menuju impak kerja harian selepas latihan',
      gateOpenAria: 'Buka pintu interaktif KL3',
    },
    sc02: {
      leadText: 'Perjalanan',
      accentText: 'Pembelajaran',
      subtitle:
        'Kirkpatrick Tahap 3 (KL3) melihat bagaimana anda amalkan ilmu latihan di tempat kerja — mula serta-merta sepanjang tempoh 3 bulan sebelum e-mel KL3 anda tiba.',
      tapCue: 'Klik untuk lihat',
      activeCue: 'Dipilih',
      stages: [
        {
          id: 'train',
          title: 'Belajar',
          summary: 'Dapat ilmu & kemahiran semasa kursus.',
          detail:
            'Hadiri latihan dalaman atau luaran dan pelajari ilmu, kemahiran serta kompetensi teras yang relevan dengan tugas anda.',
        },
        {
          id: 'apply',
          title: 'Amalkan',
          summary: 'Mula sejurus selepas kursus (tempoh 3 bulan).',
          detail:
            'Anda boleh mula guna ilmu latihan serta-merta selepas tamat kursus. Sepanjang tempoh 3 bulan (sehingga 6 bulan bagi kursus lebih kompleks) adalah ruang untuk mempraktikkannya di tempat kerja.',
        },
        {
          id: 'reflect',
          title: 'Refleksi',
          summary: 'Terima e-mel KL3 selepas 3 bulan.',
          detail:
            'Tiga bulan selepas menamatkan program latihan yang didaftarkan oleh Talent Development, anda akan menerima e-mel penilaian kendiri KL3 beserta objektif pembelajaran — kongsikan perubahan yang telah anda amalkan di tempat kerja, sama ada besar atau kecil.',
        },
        {
          id: 'validate',
          title: 'Semakan',
          summary: 'Penyelia semak dalam tempoh 3 hari.',
          detail:
            'Selepas anda hantar, penyelia anda menerima notifikasi ringkas untuk semak dan sahkan aplikasi ilmu di tempat kerja dalam tempoh 3 hari.',
        },
      ],
    },
    sc03: {
      leadText: 'Kenapa KL3',
      accentText: 'Penting',
      subtitle: 'Tahu ≠ Buat — klik butang di bawah untuk sambung ilmu ke kerja sebenar.',
      trainingTitle: 'Latihan',
      trainingSub: 'Ilmu & kemahiran baru',
      workplaceTitle: 'Tempat Kerja',
      workplaceSub: 'Tindakan sebenar di pejabat',
      connectBtn: 'Sambung Ilmu ke Kerja',
      promptIdle: 'Klik Sambung Ilmu ke Kerja di atas untuk lihat fungsi sebenar KL3.',
      lockedHint: 'Klik "Sambung Ilmu ke Kerja" di atas untuk teruskan',
      definitionPrefix: 'Kirkpatrick Tahap 3 (KL3)',
      definitionBody:
        'tengok macam mana anda benar-benar guna ilmu dan kemahiran latihan dalam tugasan harian.',
      bridgeConnectedAria: 'Jambatan bercahaya menyambungkan Latihan ke Tempat Kerja',
      bridgeGapAria: 'Jurang antara Latihan dan Tempat Kerja belum disambung',
    },
    sc04: {
      leadText: 'Ilmu Dalam',
      accentText: 'Tindakan',
      subtitle: 'Pembelajaran boleh ditunjukkan melalui pelbagai cara seperti berikut:',
      exampleLabel: 'Contoh Aplikasi di Tempat Kerja',
      areaTapCue: 'Lihat',
      areaActiveCue: 'Dipilih',
      areas: [
        {
          id: 'knowledge-sharing',
          title: 'Perkongsian Ilmu',
          tagline: 'Kongsi ilmu berguna dengan rakan sepasukan.',
          example:
            'Selepas menghadiri Latihan BOMBA, anda berkongsi prosedur evakuasi kecemasan yang betul bersama rakan sepasukan semasa taklimat pasukan.',
        },
        {
          id: 'work-improvement',
          title: 'Penambahbaikan Kerja',
          tagline: 'Jadikan tugasan harian lebih teratur dan selamat.',
          example:
            'Anda mengaplikasikan ilmu daripada Latihan BOMBA untuk menambah baik senarai semak evakuasi kecemasan jabatan anda.',
        },
        {
          id: 'problem-solving',
          title: 'Penyelesaian Masalah',
          tagline: 'Gunakan kemahiran baharu untuk tangani isu kerja.',
          example:
            'Menggunakan pengetahuan daripada Latihan BOMBA, anda mengenal pasti halangan di laluan evakuasi kecemasan dan mengambil tindakan sewajarnya untuk mengatasinya.',
        },
        {
          id: 'collaboration-innovation',
          title: 'Kolaborasi dan Inovasi',
          tagline: 'Bekerjasama untuk menambah baik amalan kerja.',
          example:
            'Anda bekerjasama dengan rakan sekerja untuk meningkatkan kesiapsiagaan kecemasan di tempat kerja dengan membangunkan prosedur evakuasi yang lebih baik hasil daripada latihan.',
        },
      ],
    },
    sc05: {
      leadText: 'Penilaian Kendiri',
      accentText: 'Staf',
      subtitle:
        'Tiga bulan selepas menamatkan program latihan yang didaftarkan oleh Talent Development, anda akan menerima e-mel penilaian kendiri KL3 daripada Talent Development. Terokai contoh e-mel dan penilaian Jotform di bawah untuk memahami proses penilaian tersebut.',
      tablistAria: 'Bahagian pratonton Penilaian Kendiri Staf',
      tabs: [
        { id: 'email', label: 'E-mel KL3' },
        { id: 'jotform', label: 'Penilaian Kendiri Jotform' },
      ],
      emailRefBadge: 'Contoh E-mel · Untuk Rujukan Sahaja',
      emailLanguageNote: 'Tarikh contoh · E-mel rasmi dihantar dalam Bahasa Inggeris',
      previewJotformCta: 'Lihat Contoh Penilaian Jotform',
      previewJotformHint: 'Membuka pratonton borang Jotform baca sahaja di sini — tiada pautan rasmi atau log masuk diperlukan.',
      jotformRefBadge: 'Pratonton Interaktif · Tiada data disimpan atau dihantar',
      jotformReadOnlyNote: 'Pilihan untuk diterokai',
      secEmployee: '1. Maklumat Staf',
      secTraining: '2. Maklumat Latihan',
      secObjectives: '3. Objektif Pembelajaran',
      secQuestions: '4. Soalan Penilaian Kendiri',
      trainingTypeValue: 'Latihan Dalaman / Latihan Luaran',
      externalDiffLead: 'Latihan Dalaman vs. Luaran:',
      externalDiffBody:
        'Kedua-duanya memerlukan tarikh latihan, nama program, dan objektif pembelajaran. Latihan Luaran turut menyediakan medan pilihan "if not listed above" jika kursus tiada dalam senarai.',
      objectivesPlaceholder:
        'Disalin daripada e-mel jemputan KL3 anda, jika berkenaan bagi program berdaftar.',
      applicationBannerLead: 'Setiap perubahan bermakna, sama ada besar atau kecil.',
      applicationBannerBody:
        'Kongsikan perubahan yang telah anda laksanakan dalam tingkah laku atau amalan kerja hasil daripada latihan yang diikuti. Penambahbaikan kecil juga diambil kira.',
      q1Placeholder:
        'Nyatakan secara ringkas ilmu, kemahiran, atau kompetensi utama yang diperoleh daripada latihan.',
      q2Placeholder:
        'Pilih Yes atau No di atas untuk melihat contoh jawapan ilustrasi bagi soalan ini.',
      q3Placeholder:
        'Pilih Yes atau No di atas untuk melihat contoh jawapan ilustrasi bagi soalan ini.',
      selectPromptNote: 'Pilihan: klik Yes atau No untuk lihat cara soalan ini berfungsi',
      showSampleBtn: 'Lihat contoh jawapan',
      hideSampleBtn: 'Sembunyikan contoh jawapan',
      illustrativeBadge: 'Contoh ilustrasi · Communication Training',
      illustrativeBadgeChoice: (val) =>
        `Contoh ilustrasi (${val === 'yes' ? 'Yes / Ya' : 'No / Tidak'}) · Communication Training`,
      commSamples: {
        q1: 'Saya mempelajari teknik mendengar secara berstruktur, penyampaian mesej yang ringkas, serta cara menyelaras maklumat dengan lebih jelas bersama pasukan.',
        q2: {
          yes: 'Saya mula menggunakan ringkasan perkara utama semasa mesyuarat mingguan supaya tindakan susulan dan tanggungjawab setiap ahli lebih jelas.',
          no: 'Saya belum berpeluang mengendalikan taklimat rentas pasukan sejak kursus tamat, dan merancang untuk mempraktikkannya pada semakan projek akan datang.',
        },
        q3: {
          yes: 'Susulan tugasan pasukan memerlukan kurang e-mel penjelasan dan penyerahan kerja selepas mesyuarat berjalan lebih lancar.',
          no: 'Belum terdapat perubahan ketara pada tugasan harian buat masa ini kerana kerja terkini lebih tertumpu kepada analisis individu.',
        },
      },
      yesBtn: 'Yes',
      noBtn: 'No',
      handoffHeading: 'Apa berlaku selepas penghantaran?',
      handoffBody:
        'Selepas anda menghantar penilaian kendiri melalui Jotform sebenar, penilaian tersebut akan dihantar kepada penyelia terdekat anda untuk dinilai.',
      handoffNote: 'Pratonton ini tidak mengumpul atau menghantar sebarang maklumat.',
      q1Sample:
        'Saya pelajari asas keselamatan kebakaran, langkah evakuasi kecemasan, dan cara kenal pasti risiko kebakaran di pejabat.',
      elaborations: {
        q2: {
          yes: 'Saya semak semula pelan evakuasi tingkat kami dan beri penerangan ringkas kepada rakan sepasukan tentang lokasi berkumpul.',
          no: 'Belum ada latihan kecemasan atau situasi sebenar untuk guna lagi — saya rancang untuk turut serta pada taklimat suku tahun seterusnya.',
        },
        q3: {
          yes: 'Saya lebih yakin untuk kenal pasti potensi bahaya kebakaran semasa semakan ruang kerja harian.',
          no: 'Belum nampak perubahan ketara pada kerja harian buat masa ini sebab tugasan terkini belum melibatkan prosedur kecemasan.',
        },
      },
      branchLabel: (type) => (type === 'internal' ? 'Latihan Dalaman' : 'Latihan Luaran'),
      yesNoWord: (val) => (val === 'yes' ? 'Ya' : val === 'no' ? 'Tidak' : '—'),
    },
    sc06: {
      leadText: 'Penilaian',
      accentText: 'oleh Penyelia',
      subtitle: 'Lihat bagaimana penyelia anda menerima dan menilai penilaian kendiri yang dihantar.',
      stepsAria: 'Langkah simulasi penilaian oleh penyelia',
      steps: [
        { id: 'notification', label: '1. Notifikasi E-mel' },
        { id: 'review', label: '2. Semak Jawapan' },
        { id: 'responsibilities', label: '3. Peranan Penyelia' },
      ],
      simBadge: 'Simulasi Penilaian Penyelia · Jawapan Contoh Sama',
      conceptualTag: 'Pratonton konsep sahaja',
      slaBadge: 'Tempoh 3 hari',
      viewTaskBtn: 'View Task',
      goToInboxBtn: 'Go to Inbox',
      goToInboxTitle: 'Simulasi setempat sahaja — klik View Task untuk lihat ringkasan jawapan',
      emailHelper:
        'Klik View Task di atas untuk lihat ringkasan jawapan contoh yang dibawa dari simulasi staf sebelum ini.',
      lockedHint: 'Klik "View Task" di atas untuk teruskan',
      trainingFieldLabel: 'Latihan',
      q1SummaryLabel: 'S1 · Ilmu Yang Dipelajari',
      q2SummaryLabel: 'S2 · Diamalkan di Tempat Kerja:',
      q3SummaryLabel: 'S3 · Bantu Prestasi Kerja:',
      respHeading: 'Tanggungjawab Penilaian oleh Penyelia',
      responsibilities: [
        {
          title: '1. Sahkan Aplikasi di Tempat Kerja',
          detail:
            'Semak sama ada staf berpeluang mempraktikkan ilmu dan kemahiran latihan dalam tugasan sebenar.',
        },
        {
          title: '2. Sahkan Peningkatan Prestasi Kerja',
          detail:
            'Sahkan peningkatan kualiti, kelancaran, atau kesiapsiagaan kerja — atau ambil maklum jika peluang aplikasi masih mendatang.',
        },
      ],
      conceptualNote:
        'Medan penilaian penyelia yang sebenar berada dalam pautan tugasan Jotform rasmi dan dipaparkan secara konsep di sini.',
      ctaReview: 'Lihat Peranan Penyelia',
      ctaResp: 'Teruskan',
    },
    sc07: {
      leadText: 'Jadikan Ilmu',
      accentText: 'Bermakna.',
      subtitle: 'Setiap latihan adalah peluang untuk mudahkan dan mantapkan cara kita bekerja.',
      pillars: ['Belajar', 'Amalkan', 'Impak'],
      takeaways: [
        'Mula amalkan ilmu sejurus selepas latihan sepanjang tempoh aplikasi 3 bulan.',
        'Setiap perubahan bermakna. Penambahbaikan kecil dalam tingkah laku atau amalan kerja anda juga diambil kira.',
        'Selepas 3 bulan (sehingga 6 bulan bagi kursus kompleks), buka e-mel KL3 bersama objektif pembelajaran untuk refleksi.',
        'Penyelia anda menyemak dan mengesahkan dalam tempoh 3 hari selepas diterima.',
      ],
      nextStepHeading: 'Sedia untuk penilaian rasmi anda?',
      nextStepBody:
        'Buka e-mel KL3 asal daripada Talent Development untuk akses pautan Jotform rasmi dan tarikh akhir. Penilaian oleh penyelia menyusul selepas anda menghantar borang.',
      disclaimer: 'Menamatkan panduan interaktif ini tidak dikira sebagai penghantaran KL3 rasmi.',
      replayCta: 'Ulang Semula Panduan',
    },
  },
};

export function getCopy(locale: Locale): LocalizedCopy {
  return COPY[locale];
}
