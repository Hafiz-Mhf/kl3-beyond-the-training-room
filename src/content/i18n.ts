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
  model: {
    leadText: string;
    accentText: string;
    subtitle: string;
    focusBadge: string;
    examplePrefix: string;
    levels: readonly {
      number: number;
      levelLabel: string;
      title: string;
      question: string;
      description: string;
      example: string;
      isFocus?: boolean;
    }[];
    mrantiHeading: string;
    mrantiBody1: string;
    mrantiBody2: string;
  };
  sc02: {
    leadText: string;
    accentText: string;
    introParagraphs: readonly {
      before: string;
      emphasis: string;
      after: string;
    }[];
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
      MODEL: {
        title: 'The Kirkpatrick Model',
        shortLabel: 'Kirkpatrick Model',
        actLabel: 'Discover',
      },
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
        "Completed your training? Great — now let's see how you can apply your learning to your day-to-day work.",
      cta: 'Begin Your Journey',
      portalAria: 'Luminous interactive portal leading from training into everyday workplace impact',
      gateOpenAria: 'Open interactive KL3 gate',
    },
    model: {
      leadText: 'The Kirkpatrick',
      accentText: 'Model',
      subtitle:
        'A four-level framework for evaluating training effectiveness, from the learning experience to workplace application and organisational results.',
      focusBadge: 'Our focus',
      examplePrefix: 'Example',
      levels: [
        {
          number: 1,
          levelLabel: 'Level 1',
          title: 'Reaction',
          question: 'How satisfied were you with the training?',
          description:
            'Measures your satisfaction, engagement and the relevance of the training.',
          example: 'You found the Communication Training relevant to your work.',
        },
        {
          number: 2,
          levelLabel: 'Level 2',
          title: 'Learning',
          question: 'What did you learn?',
          description: 'Measures the knowledge, skills and competencies gained during training.',
          example: 'You learned active listening and effective communication techniques.',
        },
        {
          number: 3,
          levelLabel: 'Level 3',
          title: 'Behaviour',
          question: 'How have you applied your learning at work?',
          description:
            'Measures the application of learning and observable behavioural changes after training.',
          example: 'You apply active listening techniques to improve team discussions.',
          isFocus: true,
        },
        {
          number: 4,
          levelLabel: 'Level 4',
          title: 'Results',
          question: 'What impact did the training have?',
          description:
            'Measures the contribution of training to business or organisational outcomes.',
          example:
            'Improved communication contributes to fewer coordination errors across teams.',
        },
      ],
      mrantiHeading: 'Level 3 at MRANTI',
      mrantiBody1:
        'At MRANTI, we adopt Level 3 to measure staff learning achievement through the application of acquired knowledge, skills and competencies, as well as observable behavioural changes in the workplace.',
      mrantiBody2:
        'Through employee self-assessment and immediate supervisor validation, Kirkpatrick Level 3 (KL3) helps us understand how learning translates into improved work performance and meaningful organisational impact.',
    },
    sc02: {
      leadText: 'The Learning',
      accentText: 'Journey',
      introParagraphs: [
        {
          before:
            'At MRANTI, Kirkpatrick Level 3 (KL3) measures your on-the-job learning application over a ',
          emphasis: '3-month period',
          after: ' following formal training.',
        },
        {
          before: 'You will receive a ',
          emphasis: 'KL3 self-assessment email',
          after:
            ' to reflect on your learning application and the resulting behavioural changes at work.',
        },
      ],
      tapCue: 'View',
      activeCue: 'Viewing',
      stages: [
        {
          id: 'train',
          title: 'Train',
          summary: 'Half day – 5 days',
          detail:
            'Attend an internal or external training programme registered through Talent Development, Human Resource Division, and acquire relevant knowledge, skills and competencies in line with your learning objectives.',
        },
        {
          id: 'apply',
          title: 'Apply',
          summary: '1–3 months',
          detail:
            'Start applying what you have learned immediately after completing your training. Use this 3-month period to practise and put your new knowledge and skills into your daily work. A longer evaluation window of up to 6 months may apply to more complex training programmes.',
        },
        {
          id: 'reflect',
          title: 'Reflect',
          summary: '1–3 days',
          detail:
            'Three months after completing your training, you will receive a KL3 self-assessment email from the Talent Development team. Reflect on the changes you have made at work, big or small, and complete your KL3 self-assessment.',
        },
        {
          id: 'validate',
          title: 'Validate',
          summary: '1–2 days',
          detail:
            'Upon submission of your KL3 self-assessment, your immediate supervisor will receive a Jotform notification to review and validate your learning application and behavioural changes within 3 days.',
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
            "You apply what you learned during Communication Training to streamline your department's project update template, ensuring clearer handovers.",
        },
        {
          id: 'problem-solving',
          title: 'Problem Solving',
          tagline: 'Use new skills to address workplace issues.',
          example:
            'Using active listening and clear framing techniques from Communication Training, you resolve a recurring misunderstanding between teams regarding task priorities.',
        },
        {
          id: 'collaboration-innovation',
          title: 'Collaboration & Innovation',
          tagline: 'Work with colleagues to build better practices.',
          example:
            'You collaborate with colleagues to introduce a new cross-team check-in format, applying the communication techniques learned to improve how teams share updates.',
        },
      ],
    },
    sc05: {
      leadText: 'Employee',
      accentText: 'Self-Assessment',
      subtitle:
        'Three months post-training, you are now due for your KL3 self-assessment for your Talent Development-registered training programme. Look out for the KL3 notification email from the Talent Development team, and explore the sample email and Jotform assessment below.',
      emailOnlySubtitle:
        'Three months post-training, you are now due for your KL3 self-assessment for your Talent Development-registered training programme. Look out for the KL3 notification email from the Talent Development team, as shown in the sample below.',
      emailHighlightsHeading: 'What to look out for in your KL3 email notification',
      emailHighlights: [
        {
          label: 'When it arrives',
          text: 'Check the email for details of the training you attended, the Jotform link and the deadline for your KL3 self-assessment.',
        },
        {
          label: 'Every change counts',
          text: 'Share the changes you have applied in your behaviour or work practices in Jotform — even small improvements count.',
        },
        {
          label: 'Official Jotform link',
          text: 'Open the Jotform link provided in your email. Log in or sign up to complete and submit your KL3 self-assessment.',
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
        'Your on-the-job learning application and behavioural changes will now be validated by your immediate supervisor. A Jotform email notification will be sent to your supervisor to complete the evaluation process, as shown below.',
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
        'Your immediate supervisor should review and validate your KL3 self-assessment within 3 days of receiving the Jotform notification to complete the KL3 assessment process.',
    },
    sc07: {
      leadText: 'Make Learning',
      accentText: 'Count.',
      subtitle:
        'Turn what you learn into meaningful improvements at work. Measure your learning application and behavioural changes through the KL3 assessment.',
      pillars: ['Learn', 'Apply', 'Impact'],
      takeaways: [
        {
          title: 'Apply immediately',
          detail: 'Start putting your new knowledge and skills into practice right after training.',
        },
        {
          title: 'Every change matters',
          detail:
            'Even small improvements in your behaviour or work practices resulting from the training you attended count.',
        },
        {
          title: 'Assess your learning application',
          detail:
            'Check your inbox for the KL3 self-assessment email from the Talent Development team after training.',
        },
        {
          title: 'Supervisor evaluation',
          detail:
            'Your immediate supervisor reviews and validates your learning application and behavioural changes to complete the KL3 assessment process.',
        },
      ],
      nextStepHeading: 'Your next step',
      nextStepBody:
        'Open your KL3 notification email from the Talent Development team to access the official Jotform link and submission deadline. After you submit your self-assessment, your immediate supervisor will complete the evaluation to finalise the KL3 assessment process.',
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
      MODEL: {
        title: 'Model Kirkpatrick',
        shortLabel: 'Model Kirkpatrick',
        actLabel: 'Kenali',
      },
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
      SC07: { title: 'Jadikan Pembelajaran Bermakna', shortLabel: 'Tamat', actLabel: 'Penutup' },
    },
    sc01: {
      leadText: 'Dari Teori',
      accentText: 'ke Praktik',
      subtitle:
        'Sudah menamatkan latihan? Bagus — kini mari lihat bagaimana anda boleh mengaplikasikan pembelajaran dalam tugasan harian anda.',
      cta: 'Mula Sekarang',
      portalAria: 'Portal cahaya interaktif menuju impak kerja harian selepas latihan',
      gateOpenAria: 'Buka pintu interaktif KL3',
    },
    model: {
      leadText: 'Model',
      accentText: 'Kirkpatrick',
      subtitle:
        'Model Kirkpatrick ialah rangka kerja empat tahap untuk menilai keberkesanan latihan, daripada pengalaman pembelajaran hingga aplikasi di tempat kerja dan hasil organisasi.',
      focusBadge: 'Fokus kita',
      examplePrefix: 'Contoh',
      levels: [
        {
          number: 1,
          levelLabel: 'Tahap 1',
          title: 'Reaksi',
          question: 'Sejauh manakah anda berpuas hati dengan latihan tersebut?',
          description: 'Mengukur kepuasan, penglibatan dan kerelevanan latihan bagi anda.',
          example: 'Anda mendapati Latihan Komunikasi relevan dengan tugasan anda.',
        },
        {
          number: 2,
          levelLabel: 'Tahap 2',
          title: 'Pembelajaran',
          question: 'Apakah yang anda pelajari?',
          description: 'Mengukur pengetahuan, kemahiran dan kompetensi yang diperoleh semasa latihan.',
          example: 'Anda mempelajari teknik mendengar secara aktif dan komunikasi yang berkesan.',
        },
        {
          number: 3,
          levelLabel: 'Tahap 3',
          title: 'Tingkah Laku',
          question: 'Bagaimanakah anda mengaplikasikan pembelajaran di tempat kerja?',
          description:
            'Mengukur aplikasi pembelajaran dan perubahan tingkah laku yang dapat diperhatikan selepas latihan.',
          example:
            'Anda mengamalkan teknik mendengar secara aktif untuk menambah baik perbincangan pasukan.',
          isFocus: true,
        },
        {
          number: 4,
          levelLabel: 'Tahap 4',
          title: 'Hasil',
          question: 'Apakah impak latihan tersebut?',
          description: 'Mengukur sumbangan latihan kepada hasil perniagaan atau organisasi.',
          example:
            'Komunikasi yang lebih baik menyumbang kepada pengurangan kesilapan penyelarasan antara pasukan.',
        },
      ],
      mrantiHeading: 'Tahap 3 di MRANTI',
      mrantiBody1:
        'Di MRANTI, kami mengamalkan Tahap 3 untuk mengukur pencapaian pembelajaran warga kerja melalui aplikasi pengetahuan, kemahiran dan kompetensi yang diperoleh, serta perubahan tingkah laku yang dapat diperhatikan di tempat kerja.',
      mrantiBody2:
        'Melalui penilaian kendiri staf dan pengesahan oleh pengurus, Kirkpatrick Tahap 3 (KL3) membantu kita memahami bagaimana pembelajaran diterjemahkan kepada peningkatan prestasi kerja dan impak organisasi yang bermakna.',
    },
    sc02: {
      leadText: 'Perjalanan',
      accentText: 'Pembelajaran',
      introParagraphs: [
        {
          before:
            'Di MRANTI, Kirkpatrick Tahap 3 (KL3) mengukur aplikasi pembelajaran anda di tempat kerja dalam ',
          emphasis: 'tempoh 3 bulan',
          after: ' selepas latihan rasmi.',
        },
        {
          before: 'Anda akan menerima ',
          emphasis: 'e-mel penilaian kendiri KL3',
          after:
            ' untuk membuat refleksi terhadap aplikasi pembelajaran dan perubahan tingkah laku yang terhasil di tempat kerja.',
        },
      ],
      tapCue: 'Lihat',
      activeCue: 'Dipilih',
      stages: [
        {
          id: 'train',
          title: 'Latihan',
          summary: 'Separuh hari – 5 hari',
          detail:
            'Hadiri program latihan dalaman atau luaran yang didaftarkan melalui Talent Development, Bahagian Sumber Manusia, dan peroleh pengetahuan, kemahiran serta kompetensi yang relevan selaras dengan objektif pembelajaran anda.',
        },
        {
          id: 'apply',
          title: 'Aplikasi',
          summary: '1–3 bulan',
          detail:
            'Mula mengaplikasikan pembelajaran sebaik sahaja tamat latihan. Gunakan tempoh 3 bulan ini untuk mempraktikkan pengetahuan dan kemahiran baharu dalam tugasan harian anda. Tempoh penilaian sehingga 6 bulan mungkin terpakai bagi program latihan yang lebih kompleks.',
        },
        {
          id: 'reflect',
          title: 'Refleksi',
          summary: '1–3 hari',
          detail:
            'Tiga bulan selepas menamatkan latihan, anda akan menerima e-mel penilaian kendiri KL3 daripada pasukan Talent Development. Buat refleksi terhadap perubahan yang telah anda lakukan di tempat kerja, sama ada besar atau kecil, dan lengkapkan penilaian kendiri KL3 anda.',
        },
        {
          id: 'validate',
          title: 'Pengesahan',
          summary: '1–2 hari',
          detail:
            'Selepas anda menghantar penilaian kendiri KL3, pengurus anda akan menerima notifikasi Jotform untuk menyemak dan mengesahkan aplikasi pembelajaran serta perubahan tingkah laku anda dalam tempoh 3 hari.',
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
          title: 'Perkongsian Pengetahuan',
          tagline: 'Kongsi ilmu berguna dengan rakan sepasukan.',
          example:
            'Selepas menghadiri Latihan Komunikasi, anda berkongsi panduan praktikal untuk menyusun mesej dengan rakan sepasukan semasa taklimat mingguan.',
        },
        {
          id: 'work-improvement',
          title: 'Penambahbaikan Kerja',
          tagline: 'Jadikan tugasan harian lebih jelas dan lancar.',
          example:
            'Anda mengaplikasikan pembelajaran daripada Latihan Komunikasi untuk menambah baik templat kemas kini projek jabatan agar penyerahan tugas lebih jelas.',
        },
        {
          id: 'problem-solving',
          title: 'Penyelesaian Masalah',
          tagline: 'Gunakan kemahiran baharu untuk tangani isu kerja.',
          example:
            'Dengan menggunakan teknik mendengar secara aktif dan penyampaian mesej yang jelas daripada Latihan Komunikasi, anda menyelesaikan salah faham berulang antara pasukan mengenai keutamaan tugas.',
        },
        {
          id: 'collaboration-innovation',
          title: 'Kerjasama & Inovasi',
          tagline: 'Bekerjasama untuk menambah baik amalan kerja.',
          example:
            'Anda bekerjasama dengan rakan sekerja untuk memperkenalkan format sesi semakan antara pasukan yang baharu, dengan mengaplikasikan teknik komunikasi yang dipelajari bagi menambah baik cara pasukan berkongsi perkembangan kerja.',
        },
      ],
    },
    sc05: {
      leadText: 'Penilaian Kendiri',
      accentText: 'Staf',
      subtitle:
        'Tiga bulan selepas latihan, tiba masanya untuk melengkapkan penilaian kendiri KL3 anda bagi program latihan yang didaftarkan melalui Talent Development. Semak peti masuk anda untuk e-mel notifikasi KL3 daripada pasukan Talent Development dan terokai contoh e-mel serta penilaian Jotform di bawah.',
      emailOnlySubtitle:
        'Tiga bulan selepas latihan, tiba masanya untuk melengkapkan penilaian kendiri KL3 anda bagi program latihan yang didaftarkan melalui Talent Development. Semak peti masuk anda untuk e-mel notifikasi KL3 daripada pasukan Talent Development, seperti contoh di bawah.',
      emailHighlightsHeading: 'Perkara yang perlu diberi perhatian dalam e-mel notifikasi KL3 anda',
      emailHighlights: [
        {
          label: 'Apabila e-mel diterima',
          text: 'Semak butiran latihan yang anda hadiri, pautan Jotform dan tarikh akhir penilaian kendiri KL3 anda.',
        },
        {
          label: 'Setiap perubahan bermakna',
          text: 'Kongsikan perubahan tingkah laku atau amalan kerja yang telah anda lakukan dalam Jotform — penambahbaikan kecil juga diambil kira.',
        },
        {
          label: 'Pautan rasmi Jotform',
          text: 'Buka pautan Jotform dalam e-mel anda. Log masuk atau daftar akaun untuk melengkapkan dan menghantar penilaian kendiri KL3 anda.',
        },
      ],
      sampleLinkNote: 'Contoh pratonton',
      emailOnlyTransitionHeading: 'Langkah seterusnya selepas menerima e-mel',
      emailOnlyTransition:
        'Lengkapkan penilaian kendiri anda melalui pautan Jotform yang disediakan dalam e-mel KL3 sebenar. Selepas dihantar, pengurus anda akan menerima e-mel pemberitahuan untuk melengkapkan penilaian.',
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
        'Selepas anda menghantar penilaian kendiri melalui Jotform sebenar, penilaian tersebut akan dihantar kepada pengurus anda untuk dinilai.',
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
        'Aplikasi pembelajaran dan perubahan tingkah laku anda di tempat kerja kini akan disahkan oleh pengurus anda. E-mel notifikasi Jotform akan dihantar kepada pengurus anda untuk melengkapkan proses penilaian, seperti contoh di bawah.',
      refBadge: 'Contoh E-mel Pemberitahuan · Untuk Rujukan Sahaja',
      enlargeBtn: 'Lihat saiz penuh',
      imageZoomAria: 'Lihat e-mel pemberitahuan pengurus dalam saiz penuh',
      scrollRegionAria: 'Paparan penuh gambar e-mel pemberitahuan pengurus',
      closeEnlargeAria: 'Tutup paparan penuh e-mel pemberitahuan',
      dialogAria: 'Paparan penuh e-mel pemberitahuan pengurus',
      screenshotAlt:
        "Tangkapan skrin tanpa nama bagi e-mel pemberitahuan Jotform kepada pengurus bertajuk 'A task is assigned to you.', dengan arahan: Manager's Evaluation is assigned to you. Please complete this task within 3 days from receipt date, bersama butang statik View Task dan Go to Inbox di atas ringkasan Level 3 Kirkpatrick Self Evaluation Form.",
      accessibleSummaryLabel: 'Ringkasan e-mel pemberitahuan',
      reminderTitle: 'Dalam tempoh 3 hari',
      reminderBody:
        'Pengurus anda perlu menyemak dan mengesahkan penilaian kendiri KL3 anda dalam tempoh 3 hari selepas menerima notifikasi Jotform bagi melengkapkan proses penilaian KL3.',
    },
    sc07: {
      leadText: 'Jadikan Pembelajaran',
      accentText: 'Bermakna.',
      subtitle:
        'Terjemahkan pembelajaran anda kepada penambahbaikan yang bermakna di tempat kerja. Ukur aplikasi pembelajaran dan perubahan tingkah laku anda melalui penilaian KL3.',
      pillars: ['Belajar', 'Amalkan', 'Impak'],
      takeaways: [
        {
          title: 'Aplikasikan dengan segera',
          detail: 'Mula mempraktikkan pengetahuan dan kemahiran baharu sebaik sahaja tamat latihan.',
        },
        {
          title: 'Setiap perubahan bermakna',
          detail:
            'Penambahbaikan kecil dalam tingkah laku atau amalan kerja hasil latihan yang anda hadiri juga diambil kira.',
        },
        {
          title: 'Nilai aplikasi pembelajaran anda',
          detail:
            'Semak peti masuk anda untuk e-mel penilaian kendiri KL3 daripada pasukan Talent Development selepas latihan.',
        },
        {
          title: 'Penilaian pengurus',
          detail:
            'Pengurus anda menyemak dan mengesahkan aplikasi pembelajaran serta perubahan tingkah laku anda bagi melengkapkan proses penilaian KL3.',
        },
      ],
      nextStepHeading: 'Langkah seterusnya',
      nextStepBody:
        'Buka e-mel notifikasi KL3 daripada pasukan Talent Development untuk mendapatkan pautan rasmi Jotform dan tarikh akhir penghantaran. Selepas anda menghantar penilaian kendiri, pengurus anda akan melengkapkan penilaian bagi memuktamadkan proses penilaian KL3.',
      disclaimer:
        'Melengkapkan panduan ini tidak bermaksud anda telah melengkapkan penilaian rasmi KL3.',
      replayCta: 'Mulakan Semula',
    },
  },
};

export function getCopy(locale: Locale): LocalizedCopy {
  return COPY[locale];
}
