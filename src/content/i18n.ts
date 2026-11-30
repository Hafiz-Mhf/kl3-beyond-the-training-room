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
    chooseMoveLabel: string;
    areaTapCue: string;
    areaActiveCue: string;
    completedBadge: string;
    lockedHint: string;
    successLead: string;
    idleHint: string;
    areas: readonly {
      id: ApplicationAreaId;
      title: string;
      tagline: string;
      scenarioPrompt: string;
      passiveChoice: string;
      transferChoice: string;
      coachingTip: string;
      example: string;
    }[];
  };
  sc05: {
    leadText: string;
    accentText: string;
    subtitleLead: string;
    subtitleAction: string;
    steps: readonly { id: 'email' | 'details' | 'questions' | 'handoff'; label: string }[];
    simBadge: string;
    noNetworkNote: string;
    emailFromLine: string;
    windowBannerLead: string;
    windowBannerBody: string;
    emailIntroPrefix: string;
    emailIntroSuffix: string;
    emailLoginNote: string;
    branchHint: string;
    internalBtn: string;
    externalBtn: string;
    optionalTag: string;
    applicationBannerLead: string;
    applicationBannerBody: string;
    q1Guide: string;
    q2Guide: string;
    q3Guide: string;
    selectOneBadge: string;
    answeredBadge: string;
    lockedHint: string;
    yesBtn: string;
    noBtn: string;
    elaboratePlaceholder: string;
    q1Sample: string;
    elaborations: {
      q2: { yes: string; no: string };
      q3: { yes: string; no: string };
    };
    handoffTitle: string;
    handoffBody: (supervisorName: string) => string;
    summaryBranch: string;
    summaryQ2: string;
    summaryQ3: string;
    branchLabel: (type: 'internal' | 'external') => string;
    yesNoWord: (val: 'yes' | 'no' | null) => string;
    handoffDisclaimer: string;
    ctaEmail: string;
    ctaDetails: string;
    ctaQuestions: string;
    ctaHandoff: string;
  };
  sc06: {
    leadText: string;
    accentText: string;
    subtitle: string;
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
        title: 'Self-Assessment by Employee',
        shortLabel: 'Employee Self-Assessment',
        actLabel: 'Experience',
      },
      SC06: {
        title: 'Assessment by Supervisor',
        shortLabel: 'Supervisor Assessment',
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
      subtitle:
        'Choose a workplace area below, then pick the move that shows real KL3 action on the job.',
      chooseMoveLabel: 'Choose one option below:',
      areaTapCue: 'Tap',
      areaActiveCue: 'Selected',
      completedBadge: 'Done',
      lockedHint: 'Pick the KL3 move above to unlock',
      successLead: "Spot on — that's KL3 in action.",
      idleHint: 'Pick one option above to unlock Continue (trying other areas is optional).',
      areas: [
        {
          id: 'knowledge-sharing',
          title: 'Knowledge Sharing',
          tagline: 'Pass useful takeaways to your teammates.',
          scenarioPrompt: 'You just wrapped up BOMBA Training on workplace evacuation steps.',
          passiveChoice: 'Save the training slides in a personal folder for later.',
          transferChoice: 'Brief teammates on floor evacuation routes and assembly steps.',
          coachingTip:
            'Saving notes is handy, but KL3 looks for real action at work — try the other move.',
          example:
            'Sample idea: Give your team a quick rundown on evacuation routes and assembly roles after BOMBA Training.',
        },
        {
          id: 'work-improvement',
          title: 'Work Improvement',
          tagline: 'Make everyday tasks smoother and cleaner.',
          scenarioPrompt: 'You picked up a better checklist method during your course.',
          passiveChoice: 'Stick to the old informal steps because everyone is used to them.',
          transferChoice: 'Update a recurring safety or workflow checklist with the new steps.',
          coachingTip:
            'Old habits feel easy, but KL3 checks how new skills improve daily work — try the other move.',
          example:
            'Sample idea: Refresh a regular safety or team checklist using the clearer steps from training.',
        },
        {
          id: 'problem-solving',
          title: 'Problem Solving',
          tagline: 'Use new tools to fix recurring hiccups.',
          scenarioPrompt: 'A recurring bottleneck or safety gap pops up during routine work.',
          passiveChoice: 'Work around the hiccup quietly without using the new approach.',
          transferChoice: 'Use what you learned to find the root cause and suggest a fix.',
          coachingTip:
            'Working around it leaves the root issue untouched — try putting your training to work.',
          example:
            'Sample idea: Spot a recurring process hiccup or hazard during routine checks and propose a simple fix.',
        },
        {
          id: 'collaboration-innovation',
          title: 'Collaboration & Innovation',
          tagline: 'Bring fresh ideas across teams.',
          scenarioPrompt: 'Your new training insight could make handoffs easier for another unit.',
          passiveChoice: 'Keep the idea on your own to-do list without looping anyone in.',
          transferChoice: 'Team up with another unit to build a smoother shared workflow.',
          coachingTip:
            'Team impact starts when good ideas leave one desk — try the collaborative move.',
          example:
            'Sample idea: Team up with colleagues from another unit to polish a shared workflow or safety drill.',
        },
      ],
    },
    sc05: {
      leadText: 'Self-Assessment',
      accentText: 'by Employee',
      subtitleLead:
        'Three months after completing a training programme registered by Talent Development, you will receive a KL3 self-assessment email from Talent Development.',
      subtitleAction:
        'To better understand what the email looks like and how to complete your assessment, explore the interactive sample below.',
      steps: [
        { id: 'email', label: '1. Email' },
        { id: 'details', label: '2. Employee & Training Details' },
        { id: 'questions', label: '3. Assessment Questions' },
        { id: 'handoff', label: '4. Submission to Supervisor' },
      ],
      simBadge: 'Interactive Simulation · Sample Data',
      noNetworkNote: 'Nothing is saved or sent',
      emailFromLine:
        'From: Talent Development (Simulated) · Sent 3 months after completing registered training (up to 6 months for complex programmes)',
      windowBannerLead: 'Application timing:',
      windowBannerBody:
        'You can begin applying your learning immediately after training across the 3-month window (up to 6 months for more complex programmes).',
      emailIntroPrefix: 'Sample course:',
      emailIntroSuffix:
        'Review your learning objectives below as a quick refresher, then open the sample form.',
      emailLoginNote:
        'In your real email, click the official Jotform link and log in or sign up to access your assigned form.',
      branchHint: '(try switching branch)',
      internalBtn: 'Internal Training',
      externalBtn: 'External Training',
      optionalTag: '(optional)',
      applicationBannerLead: 'Every change matters, whether big or small.',
      applicationBannerBody:
        'Share the changes you have applied in your behaviour or work practices as a result of the training. Even small improvements count.',
      q1Guide:
        'Tip (Learn): Jot down the main skills or knowledge you gained during training — check the learning objectives in your KL3 email if you need a refresher.',
      q2Guide:
        'Tip (Apply): Select Yes to share any workplace behaviour or practice you applied since training — even small steps count — or select No if the opportunity has not come up yet.',
      q3Guide:
        'Tip (Impact): Select Yes to note any improvement in quality, workflow, or readiness, or select No if you have not observed a change yet.',
      selectOneBadge: 'Required · Pick one',
      answeredBadge: 'Selected',
      lockedHint: 'Answer Q2 & Q3 above to submit',
      yesBtn: 'Yes',
      noBtn: 'No',
      elaboratePlaceholder: 'Tap Yes or No above to preview a sample answer.',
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
      handoffTitle: 'Simulation Complete — No data was sent',
      handoffBody: (supervisorName) =>
        `In the real workflow, submitting the official Jotform automatically alerts your immediate supervisor (${supervisorName}) to review within 3 days.`,
      summaryBranch: 'Training Branch',
      summaryQ2: 'Q2 Applied at Work',
      summaryQ3: 'Q3 Helped Job Performance',
      branchLabel: (type) => (type === 'internal' ? 'Internal Training' : 'External Training'),
      yesNoWord: (val) => (val === 'yes' ? 'Yes' : val === 'no' ? 'No' : '—'),
      handoffDisclaimer:
        'Finishing this guide does not submit your official KL3 form. Head back to your Talent Development email to complete the real one.',
      ctaEmail: 'Open Simulated Form',
      ctaDetails: 'Next',
      ctaQuestions: 'Submit Simulation',
      ctaHandoff: 'Continue to Assessment by Supervisor',
    },
    sc06: {
      leadText: 'Assessment',
      accentText: 'by Supervisor',
      subtitle: 'See how your supervisor receives and reviews your submitted self-assessment.',
      steps: [
        { id: 'notification', label: '1. Email Notification' },
        { id: 'review', label: '2. Review Submission' },
        { id: 'responsibilities', label: '3. Supervisor Role' },
      ],
      simBadge: 'Supervisor Assessment Simulation · Same Sample Answers',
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
      respHeading: 'Supervisor Assessment Responsibilities',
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
        'Open your original Talent Development KL3 email to access your official Jotform link and deadline. Your supervisor validation follows after you submit.',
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
        title: 'Penilaian Kendiri oleh Staf',
        shortLabel: 'Penilaian Kendiri Staf',
        actLabel: 'Simulasi',
      },
      SC06: {
        title: 'Penilaian oleh Pengurus',
        shortLabel: 'Penilaian Pengurus',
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
      subtitle:
        'Pilih satu bidang kerja di bawah, kemudian pilih tindakan yang tunjukkan aplikasi KL3 sebenar.',
      chooseMoveLabel: 'Pilih satu tindakan di bawah:',
      areaTapCue: 'Klik',
      areaActiveCue: 'Dipilih',
      completedBadge: 'Selesai',
      lockedHint: 'Pilih tindakan KL3 di atas untuk teruskan',
      successLead: 'Tepat sekali — inilah KL3 dalam tindakan.',
      idleHint: 'Pilih satu tindakan di atas untuk buka butang Teruskan (bidang lain adalah pilihan sahaja).',
      areas: [
        {
          id: 'knowledge-sharing',
          title: 'Perkongsian Ilmu',
          tagline: 'Kongsi tips berguna dengan rakan sepasukan.',
          scenarioPrompt: 'Anda baru habis BOMBA Training tentang langkah kecemasan di pejabat.',
          passiveChoice: 'Simpan slaid kursus dalam folder peribadi sahaja.',
          transferChoice: 'Kongsikan laluan kecemasan dan peranan berkumpul dengan pasukan.',
          coachingTip:
            'Simpan nota itu bagus, tetapi KL3 menilai tindakan sebenar di tempat kerja — cuba pilihan satu lagi.',
          example:
            'Contoh mudah: Buat taklimat ringkas kepada rakan sepasukan tentang laluan kecemasan selepas BOMBA Training.',
        },
        {
          id: 'work-improvement',
          title: 'Penambahbaikan Kerja',
          tagline: 'Mudahkan dan kemaskan tugasan harian.',
          scenarioPrompt: 'Anda belajar cara senarai semak yang lebih teratur semasa kursus.',
          passiveChoice: 'Teruskan cara lama sahaja kerana semua orang sudah biasa.',
          transferChoice: 'Kemas kini senarai semak keselamatan atau kerja harian guna cara baru.',
          coachingTip:
            'Cara lama memang mudah, tetapi KL3 melihat bagaimana ilmu baharu memantapkan kerja — cuba pilihan satu lagi.',
          example:
            'Contoh mudah: Kemas kini senarai semak keselamatan atau operasi berkala guna langkah baru dari latihan.',
        },
        {
          id: 'problem-solving',
          title: 'Penyelesaian Masalah',
          tagline: 'Guna teknik baru untuk selesai isu berulang.',
          scenarioPrompt: 'Ada isu kerja atau risiko keselamatan yang kerap berulang di unit anda.',
          passiveChoice: 'Elak isu itu secara senyap tanpa menggunakan teknik yang baru dipelajari.',
          transferChoice: 'Guna kaedah latihan untuk kenal pasti punca dan cadangkan solusi.',
          coachingTip:
            'Mengelak isu tidak menyelesaikan punca sebenar — cuba gunakan apa yang dipelajari.',
          example:
            'Contoh mudah: Kenal pasti punca kelewatan atau risiko semasa semakan rutin dan cadangkan penambahbaikan praktikal.',
        },
        {
          id: 'collaboration-innovation',
          title: 'Kolaborasi & Inovasi',
          tagline: 'Bawa idea segar bersama unit lain.',
          scenarioPrompt: 'Idea baru dari kursus anda boleh lancarkan kerjasama dengan unit sebelah.',
          passiveChoice: 'Simpan idea itu untuk kerja sendiri sahaja tanpa melibatkan pasukan lain.',
          transferChoice: 'Bincang dengan unit lain untuk perkemas aliran kerja bersama.',
          coachingTip:
            'Impak pasukan bermula apabila idea dikongsi — cuba langkah kolaborasi.',
          example:
            'Contoh mudah: Bekerjasama dengan rakan unit lain untuk tambah baik aliran kerja bersama atau latihan kecemasan.',
        },
      ],
    },
    sc05: {
      leadText: 'Penilaian Kendiri',
      accentText: 'oleh Staf',
      subtitleLead:
        'Tiga bulan selepas menamatkan program latihan yang didaftarkan oleh Talent Development, anda akan menerima e-mel penilaian kendiri KL3 daripada Talent Development.',
      subtitleAction:
        'Untuk lebih memahami rupa e-mel tersebut dan cara melengkapkan penilaian anda, terokai simulasi interaktif di bawah.',
      steps: [
        { id: 'email', label: '1. E-mel' },
        { id: 'details', label: '2. Maklumat Staf & Latihan' },
        { id: 'questions', label: '3. Soalan Penilaian' },
        { id: 'handoff', label: '4. Penghantaran ke Pengurus' },
      ],
      simBadge: 'Simulasi Interaktif · Data Contoh',
      noNetworkNote: 'Tiada data disimpan atau dihantar',
      emailFromLine:
        'Daripada: Talent Development (Simulasi) · Dihantar 3 bulan selepas tamat latihan berdaftar (sehingga 6 bulan bagi kursus kompleks)',
      windowBannerLead: 'Tempoh aplikasi:',
      windowBannerBody:
        'Anda boleh mula guna ilmu latihan serta-merta selepas tamat kursus sepanjang tempoh 3 bulan (sehingga 6 bulan bagi program lebih kompleks).',
      emailIntroPrefix: 'Contoh kursus:',
      emailIntroSuffix:
        'Semak objektif pembelajaran di bawah sebagai rujukan ringkas, kemudian buka borang simulasi.',
      emailLoginNote:
        'Dalam e-mel sebenar, klik pautan Jotform rasmi dan log masuk atau daftar untuk akses borang anda.',
      branchHint: '(cuba tukar jenis kursus)',
      internalBtn: 'Latihan Dalaman',
      externalBtn: 'Latihan Luaran',
      optionalTag: '(pilihan)',
      applicationBannerLead: 'Setiap perubahan bermakna, sama ada besar atau kecil.',
      applicationBannerBody:
        'Kongsikan perubahan yang telah anda laksanakan dalam tingkah laku atau amalan kerja hasil daripada latihan yang diikuti. Penambahbaikan kecil juga diambil kira.',
      q1Guide:
        'Tips (Belajar): Ringkaskan ilmu atau kemahiran utama yang dipelajari semasa kursus — rujuk objektif pembelajaran dalam e-mel KL3 jika perlu.',
      q2Guide:
        'Tips (Amalkan): Pilih Ya untuk kongsikan sebarang tingkah laku atau amalan kerja yang diterapkan selepas latihan — langkah kecil pun bermakna — atau pilih Tidak jika belum berpeluang.',
      q3Guide:
        'Tips (Impak): Pilih Ya untuk catatkan sebarang peningkatan kualiti, aliran kerja, atau kesiapsiagaan, atau pilih Tidak jika belum nampak perubahan.',
      selectOneBadge: 'Wajib · Pilih satu',
      answeredBadge: 'Dipilih',
      lockedHint: 'Jawab S2 & S3 di atas untuk hantar',
      yesBtn: 'Yes / Ya',
      noBtn: 'No / Tidak',
      elaboratePlaceholder: 'Pilih Yes / Ya atau No / Tidak di atas untuk lihat contoh huraian.',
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
      handoffTitle: 'Simulasi Selesai — Tiada data dihantar',
      handoffBody: (supervisorName) =>
        `Dalam aliran sebenar, selepas anda hantar Jotform rasmi, pengurus anda (${supervisorName}) akan terima notifikasi automatik untuk semak dalam tempoh 3 hari.`,
      summaryBranch: 'Jenis Latihan',
      summaryQ2: 'S2 Diamalkan di Tempat Kerja',
      summaryQ3: 'S3 Bantu Prestasi Kerja',
      branchLabel: (type) => (type === 'internal' ? 'Latihan Dalaman' : 'Latihan Luaran'),
      yesNoWord: (val) => (val === 'yes' ? 'Ya' : val === 'no' ? 'Tidak' : '—'),
      handoffDisclaimer:
        'Menamatkan panduan ini bukan penghantaran KL3 rasmi. Sila kembali ke e-mel Talent Development asal anda untuk isi borang sebenar.',
      ctaEmail: 'Buka Borang Simulasi',
      ctaDetails: 'Seterusnya',
      ctaQuestions: 'Hantar Simulasi',
      ctaHandoff: 'Teruskan ke Penilaian Pengurus',
    },
    sc06: {
      leadText: 'Penilaian',
      accentText: 'oleh Pengurus',
      subtitle: 'Lihat bagaimana pengurus anda menerima dan menyemak penilaian kendiri yang dihantar.',
      steps: [
        { id: 'notification', label: '1. Notifikasi E-mel' },
        { id: 'review', label: '2. Semak Jawapan' },
        { id: 'responsibilities', label: '3. Peranan Pengurus' },
      ],
      simBadge: 'Simulasi Penilaian Pengurus · Jawapan Contoh Sama',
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
      respHeading: 'Tanggungjawab Penilaian Pengurus',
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
        'Medan penilaian pengurus yang sebenar berada dalam pautan tugasan Jotform rasmi dan dipaparkan secara konsep di sini.',
      ctaReview: 'Lihat Peranan Pengurus',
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
        'Pengurus anda menyemak dan mengesahkan dalam tempoh 3 hari selepas diterima.',
      ],
      nextStepHeading: 'Sedia untuk penilaian rasmi anda?',
      nextStepBody:
        'Buka e-mel KL3 asal daripada Talent Development untuk akses pautan Jotform rasmi dan tarikh akhir. Semakan pengurus menyusul selepas anda menghantar borang.',
      disclaimer: 'Menamatkan panduan interaktif ini tidak dikira sebagai penghantaran KL3 rasmi.',
      replayCta: 'Ulang Semula Panduan',
    },
  },
};

export function getCopy(locale: Locale): LocalizedCopy {
  return COPY[locale];
}
