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
    audioControlsAria: string;
    languageSwitcherAria: string;
    taglineAria: string;
    musicOffLabel: string;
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
    emailOnlySubtitle: string;
    emailHighlightsHeading: string;
    emailHighlights: readonly { label: string; text: string }[];
    sampleLinkNote: string;
    emailOnlyTransitionHeading: string;
    emailOnlyTransition: string;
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
    internalBtn: string;
    externalBtn: string;
    branchSwitchNote: string;
    optionalTag: string;
    objectivesPlaceholder: string;
    applicationBannerLead: string;
    applicationBannerBody: string;
    q2Placeholder: string;
    q3Placeholder: string;
    selectPromptNote: string;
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
    refBadge: string;
    enlargeBtn: string;
    imageZoomAria: string;
    scrollRegionAria: string;
    closeEnlargeAria: string;
    dialogAria: string;
    screenshotAlt: string;
    accessibleSummaryLabel: string;
    reminderTitle: string;
    reminderBody: string;
  };
  sc07: {
    leadText: string;
    accentText: string;
    subtitle: string;
    pillars: readonly [string, string, string];
    takeaways: readonly { title: string; detail: string }[];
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
      audioControlsAria: 'Audio controls',
      languageSwitcherAria: 'Language switcher',
      taglineAria: 'MRANTI corporate tagline',
      musicOffLabel: 'Off',
    },
    scenesMeta: {
      SC01: { title: 'Beyond the Training Room', shortLabel: 'Start', actLabel: 'Discover' },
      SC02: { title: 'The Learning Journey', shortLabel: 'Journey', actLabel: 'Discover' },
      SC03: { title: 'Why KL3 Matters', shortLabel: 'Why KL3', actLabel: 'Discover' },
      SC04: { title: 'Learning in Action', shortLabel: 'In Action', actLabel: 'Explore' },
      SC05: {
        title: 'Employee Self-Assessment',
        shortLabel: 'Employee Self-Assessment',
        actLabel: 'Preview',
      },
      SC06: {
        title: 'Supervisor Evaluation',
        shortLabel: 'Supervisor Evaluation',
        actLabel: 'Preview',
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
      tapCue: 'View',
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
            'After attending Communication Training, you share practical message-structuring tips with your teammates during a weekly team briefing.',
        },
        {
          id: 'work-improvement',
          title: 'Work Improvement',
          tagline: 'Make everyday workflows clearer and smoother.',
          example:
            "You apply what you learned during Communication Training to streamline your department's project update template for clearer handoffs.",
        },
        {
          id: 'problem-solving',
          title: 'Problem Solving',
          tagline: 'Use new skills to address workplace issues.',
          example:
            'Using active listening and clear framing from Communication Training, you resolve a recurring misunderstanding between teams on task priorities.',
        },
        {
          id: 'collaboration-innovation',
          title: 'Collaboration and Innovation',
          tagline: 'Work with colleagues to build better practices.',
          example:
            'You collaborate with colleagues to introduce a clearer cross-team check-in format using communication techniques gained from the training.',
        },
      ],
    },
    sc05: {
      leadText: 'Employee',
      accentText: 'Self-Assessment',
      subtitle:
        'Three months after completing a training programme registered by Talent Development, you will receive a KL3 self-assessment email from Talent Development. Explore the sample email and Jotform assessment below to understand what to expect.',
      emailOnlySubtitle:
        'Three months after completing a training programme registered by Talent Development, you will receive a KL3 self-assessment email from Talent Development. Below is a sample of the email you will receive.',
      emailHighlightsHeading: 'What to look out for in your KL3 email',
      emailHighlights: [
        {
          label: 'When it arrives',
          text: 'Sent about 3 months after completing registered training (up to 6 months for complex programmes).',
        },
        {
          label: 'Every change counts',
          text: 'Share the changes you have applied in your behaviour or work practices — even small improvements count.',
        },
        {
          label: 'Official Jotform link',
          text: 'Open the link in your actual email and log in or sign up to Jotform to submit.',
        },
      ],
      sampleLinkNote: 'Sample preview',
      emailOnlyTransitionHeading: 'Next step after receiving your email',
      emailOnlyTransition:
        'Complete your self-assessment through the Jotform link provided in your actual KL3 email. Once submitted, your immediate supervisor will receive an email notification to complete the evaluation.',
      tablistAria: 'Employee Self-Assessment preview sections',
      tabs: [
        { id: 'email', label: 'KL3 Email' },
        { id: 'jotform', label: 'Jotform Self-Assessment' },
      ],
      emailRefBadge: 'Sample Email · For Reference Only',
      emailLanguageNote: 'Sample dates · Original English email format',
      previewJotformCta: 'Preview Jotform Assessment',
      previewJotformHint: 'Opens the read-only Jotform preview right here — no live form or sign-in required.',
      jotformRefBadge: 'Interactive Preview · Nothing is saved or sent',
      jotformReadOnlyNote: 'Optional to explore',
      secEmployee: '1. Employee Information',
      secTraining: '2. Training Information',
      secObjectives: '3. Learning Objectives',
      secQuestions: '4. Self-Assessment Questions',
      internalBtn: 'Internal Training',
      externalBtn: 'External Training',
      branchSwitchNote: 'Optional: switch to see how External Training adds an extra field',
      optionalTag: '(optional)',
      objectivesPlaceholder:
        'Copied from your KL3 invitation email, where applicable for your registered programme.',
      applicationBannerLead: 'Every change matters, whether big or small.',
      applicationBannerBody:
        'Share the changes you have applied in your behaviour or work practices as a result of the training. Even small improvements count.',
      q2Placeholder: 'Tap Yes or No above to see an illustrative sample response.',
      q3Placeholder: 'Tap Yes or No above to see an illustrative sample response.',
      selectPromptNote: 'Optional: tap Yes or No to preview an illustrative response',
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
      subtitle:
        'Once the employee submits their self-assessment, the immediate supervisor will receive an email notification from Jotform to complete the evaluation.',
      refBadge: 'Sample Email Notification · For Reference Only',
      enlargeBtn: 'View full size',
      imageZoomAria: 'View supervisor email notification in full size',
      scrollRegionAria: 'Full-size supervisor email notification image',
      closeEnlargeAria: 'Close full-size email notification preview',
      dialogAria: 'Full-size supervisor email notification preview',
      screenshotAlt:
        "Anonymised Jotform email notification sent to the immediate supervisor with subject 'A task is assigned to you.', instructing: Manager's Evaluation is assigned to you. Please complete this task within 3 days from receipt date, with View Task and Go to Inbox buttons above the Level 3 Kirkpatrick Self Evaluation Form summary.",
      accessibleSummaryLabel: 'Notification summary',
      reminderTitle: 'Within 3 days',
      reminderBody:
        "The immediate supervisor should review the employee's self-assessment and complete the evaluation within three days of receiving the notification.",
    },
    sc07: {
      leadText: 'Make Learning',
      accentText: 'Count.',
      subtitle: 'Turn what you learn into meaningful improvements at work.',
      pillars: ['Learn', 'Apply', 'Impact'],
      takeaways: [
        {
          title: 'Apply immediately',
          detail: 'Start putting new skills into practice right after training.',
        },
        {
          title: 'Every change matters',
          detail: 'Even small improvements in your behaviour or work practices count.',
        },
        {
          title: 'Look out for your KL3 email',
          detail:
            'Sent 3 months after Talent Development-registered training (up to 6 months for more complex programmes).',
        },
        {
          title: 'Supervisor evaluation',
          detail:
            'Your immediate supervisor reviews and completes the evaluation within 3 days of receipt.',
        },
      ],
      nextStepHeading: 'Your next step',
      nextStepBody:
        'Open your original Talent Development KL3 email to access your official Jotform link and deadline. Your supervisor evaluation follows after you submit.',
      disclaimer:
        'Completing this guide does not count as official KL3 assessment completion.',
      replayCta: 'Restart Journey',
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
      audioControlsAria: 'Kawalan audio',
      languageSwitcherAria: 'Penukar bahasa',
      taglineAria: 'Slogan korporat MRANTI',
      musicOffLabel: 'Dimatikan',
    },
    scenesMeta: {
      SC01: { title: 'Dari Teori ke Praktik', shortLabel: 'Mula', actLabel: 'Kenali' },
      SC02: { title: 'Perjalanan Pembelajaran', shortLabel: 'Perjalanan', actLabel: 'Kenali' },
      SC03: { title: 'Kenapa KL3 Penting', shortLabel: 'Kenapa KL3', actLabel: 'Kenali' },
      SC04: { title: 'Ilmu Dalam Tindakan', shortLabel: 'Tindakan', actLabel: 'Teroka' },
      SC05: {
        title: 'Penilaian Kendiri Staf',
        shortLabel: 'Penilaian Kendiri Staf',
        actLabel: 'Pratonton',
      },
      SC06: {
        title: 'Penilaian oleh Pengurus',
        shortLabel: 'Penilaian Pengurus',
        actLabel: 'Pratonton',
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
      tapCue: 'Lihat',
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
          summary: 'Pengurus semak dalam tempoh 3 hari.',
          detail:
            'Selepas anda hantar, pengurus anda menerima notifikasi ringkas untuk semak dan sahkan aplikasi ilmu di tempat kerja dalam tempoh 3 hari.',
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
            'Selepas menghadiri Communication Training, anda berkongsi teknik penyampaian mesej yang jelas bersama rakan sepasukan semasa taklimat mingguan.',
        },
        {
          id: 'work-improvement',
          title: 'Penambahbaikan Kerja',
          tagline: 'Jadikan tugasan harian lebih jelas dan lancar.',
          example:
            'Anda mengaplikasikan ilmu daripada Communication Training untuk menambah baik templat kemas kini projek jabatan supaya penyerahan kerja lebih jelas.',
        },
        {
          id: 'problem-solving',
          title: 'Penyelesaian Masalah',
          tagline: 'Gunakan kemahiran baharu untuk tangani isu kerja.',
          example:
            'Menggunakan teknik mendengar secara aktif daripada Communication Training, anda menyelesaikan salah faham berulang antara pasukan tentang keutamaan tugasan.',
        },
        {
          id: 'collaboration-innovation',
          title: 'Kolaborasi dan Inovasi',
          tagline: 'Bekerjasama untuk menambah baik amalan kerja.',
          example:
            'Anda bekerjasama dengan rakan sekerja untuk memperkenalkan format semakan rentas pasukan yang lebih teratur hasil daripada latihan.',
        },
      ],
    },
    sc05: {
      leadText: 'Penilaian Kendiri',
      accentText: 'Staf',
      subtitle:
        'Tiga bulan selepas menamatkan program latihan yang didaftarkan oleh Talent Development, anda akan menerima e-mel penilaian kendiri KL3 daripada Talent Development. Terokai contoh e-mel dan penilaian Jotform di bawah untuk memahami proses penilaian tersebut.',
      emailOnlySubtitle:
        'Tiga bulan selepas menamatkan program latihan yang didaftarkan oleh Talent Development, anda akan menerima e-mel penilaian kendiri KL3 daripada Talent Development. Berikut merupakan contoh e-mel yang akan anda terima.',
      emailHighlightsHeading: 'Perkara utama dalam e-mel KL3 anda',
      emailHighlights: [
        {
          label: 'Masa diterima',
          text: 'Dihantar kira-kira 3 bulan selepas tamat latihan berdaftar (sehingga 6 bulan bagi kursus kompleks).',
        },
        {
          label: 'Setiap perubahan bermakna',
          text: 'Kongsikan perubahan dalam tingkah laku atau amalan kerja anda — penambahbaikan kecil juga diambil kira.',
        },
        {
          label: 'Pautan rasmi Jotform',
          text: 'Gunakan pautan dalam e-mel sebenar anda dan log masuk atau daftar Jotform untuk menghantar borang.',
        },
      ],
      sampleLinkNote: 'Contoh pratonton',
      emailOnlyTransitionHeading: 'Langkah seterusnya selepas menerima e-mel',
      emailOnlyTransition:
        'Lengkapkan penilaian kendiri anda melalui pautan Jotform yang disediakan dalam e-mel KL3 sebenar. Selepas dihantar, pengurus terdekat anda akan menerima e-mel pemberitahuan untuk melengkapkan penilaian.',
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
      internalBtn: 'Latihan Dalaman',
      externalBtn: 'Latihan Luaran',
      branchSwitchNote: 'Pilihan: tukar untuk lihat medan tambahan bagi Latihan Luaran',
      optionalTag: '(pilihan)',
      objectivesPlaceholder:
        'Disalin daripada e-mel jemputan KL3 anda, jika berkenaan bagi program berdaftar.',
      applicationBannerLead: 'Setiap perubahan bermakna, sama ada besar atau kecil.',
      applicationBannerBody:
        'Kongsikan perubahan yang telah anda laksanakan dalam tingkah laku atau amalan kerja hasil daripada latihan yang diikuti. Penambahbaikan kecil juga diambil kira.',
      q2Placeholder: 'Klik Yes atau No di atas untuk lihat contoh jawapan ilustrasi.',
      q3Placeholder: 'Klik Yes atau No di atas untuk lihat contoh jawapan ilustrasi.',
      selectPromptNote: 'Pilihan: klik Yes atau No untuk lihat contoh jawapan ilustrasi',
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
        'Selepas anda menghantar penilaian kendiri melalui Jotform sebenar, penilaian tersebut akan dihantar kepada pengurus terdekat anda untuk dinilai.',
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
      accentText: 'oleh Pengurus',
      subtitle:
        'Selepas pekerja menghantar penilaian kendiri, pengurus terdekat akan menerima e-mel pemberitahuan daripada Jotform untuk melengkapkan penilaian.',
      refBadge: 'Contoh E-mel Pemberitahuan · Untuk Rujukan Sahaja',
      enlargeBtn: 'Lihat saiz penuh',
      imageZoomAria: 'Lihat e-mel pemberitahuan pengurus dalam saiz penuh',
      scrollRegionAria: 'Paparan penuh gambar e-mel pemberitahuan pengurus',
      closeEnlargeAria: 'Tutup paparan penuh e-mel pemberitahuan',
      dialogAria: 'Paparan penuh e-mel pemberitahuan pengurus',
      screenshotAlt:
        "Tangkapan skrin tanpa nama bagi e-mel pemberitahuan Jotform kepada pengurus terdekat bertajuk 'A task is assigned to you.', dengan arahan: Manager's Evaluation is assigned to you. Please complete this task within 3 days from receipt date, bersama butang statik View Task dan Go to Inbox di atas ringkasan Level 3 Kirkpatrick Self Evaluation Form.",
      accessibleSummaryLabel: 'Ringkasan e-mel pemberitahuan',
      reminderTitle: 'Dalam tempoh 3 hari',
      reminderBody:
        'Pengurus terdekat perlu menyemak penilaian kendiri pekerja dan melengkapkan penilaian dalam tempoh tiga hari selepas menerima e-mel pemberitahuan.',
    },
    sc07: {
      leadText: 'Jadikan Ilmu',
      accentText: 'Bermakna.',
      subtitle:
        'Terjemahkan apa yang anda pelajari kepada penambahbaikan bermakna di tempat kerja.',
      pillars: ['Belajar', 'Amalkan', 'Impak'],
      takeaways: [
        {
          title: 'Amalkan segera',
          detail: 'Mula praktikkan kemahiran baharu sejurus selepas tamat latihan.',
        },
        {
          title: 'Setiap perubahan bermakna',
          detail:
            'Penambahbaikan kecil dalam tingkah laku atau amalan kerja anda juga diambil kira.',
        },
        {
          title: 'Nantikan e-mel KL3 anda',
          detail:
            'Dihantar 3 bulan selepas program latihan berdaftar di bawah Talent Development (sehingga 6 bulan bagi program lebih kompleks).',
        },
        {
          title: 'Penilaian pengurus',
          detail:
            'Pengurus terdekat anda menyemak dan melengkapkan penilaian dalam tempoh 3 hari selepas diterima.',
        },
      ],
      nextStepHeading: 'Langkah seterusnya',
      nextStepBody:
        'Buka e-mel KL3 asal daripada Talent Development untuk akses pautan Jotform rasmi dan tarikh akhir. Penilaian oleh pengurus menyusul selepas anda menghantar borang.',
      disclaimer: 'Menamatkan panduan interaktif ini tidak dikira sebagai penghantaran KL3 rasmi.',
      replayCta: 'Mulakan Semula',
    },
  },
};

export function getCopy(locale: Locale): LocalizedCopy {
  return COPY[locale];
}
