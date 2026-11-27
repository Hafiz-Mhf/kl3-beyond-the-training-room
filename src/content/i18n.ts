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
    musicToggleAria: string;
    musicUnavailableAria: string;
    musicUnavailableTitle: string;
  };
  scenesMeta: Record<SceneId, { title: string; shortLabel: string }>;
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
    subtitle: string;
    flipHint: string;
    flippedCounter: (count: number, total: number) => string;
    flipFrontCta: string;
    flipBackCta: string;
    windowTitle: string;
    windowNote: string;
    monthTapHint: string;
    pillars: readonly {
      id: string;
      step: string;
      title: string;
      prompt: string;
      guidance: string;
    }[];
    months: readonly {
      id: string;
      label: string;
      phase: string;
      detail: string;
    }[];
  };
  sc06: {
    leadText: string;
    accentText: string;
    subtitle: string;
    steps: readonly { id: 'email' | 'details' | 'questions' | 'handoff'; label: string }[];
    simBadge: string;
    noNetworkNote: string;
    emailFromLine: string;
    emailIntroPrefix: string;
    emailIntroSuffix: string;
    emailLoginNote: string;
    branchHint: string;
    internalBtn: string;
    externalBtn: string;
    optionalTag: string;
    honestyBannerLead: string;
    honestyBannerBody: string;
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
  sc07: {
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
  sc08: {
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
      sfxEnableAria: 'Enable sound effects',
      sfxMuteAria: 'Mute sound effects',
      musicToggleAria: 'Toggle background music',
      musicUnavailableAria: 'Background music track not added yet',
      musicUnavailableTitle: 'Music slot ready — add an approved track later',
    },
    scenesMeta: {
      SC01: { title: 'Beyond the Training Room', shortLabel: 'Start' },
      SC02: { title: 'The Learning Journey', shortLabel: 'Journey' },
      SC03: { title: 'Why KL3 Matters', shortLabel: 'Why KL3' },
      SC04: { title: 'Learning in Action', shortLabel: 'In Action' },
      SC05: { title: 'Your KL3 Assessment', shortLabel: '3 Questions' },
      SC06: { title: 'Employee POV', shortLabel: 'Employee' },
      SC07: { title: 'Supervisor POV', shortLabel: 'Supervisor' },
      SC08: { title: 'Make Learning Count', shortLabel: 'Wrap Up' },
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
      leadText: 'Training is just',
      accentText: 'the start.',
      subtitle:
        'Four simple steps turn a course into real impact at work. Tap any step to see what happens.',
      tapCue: 'Tap to view',
      activeCue: 'Viewing',
      stages: [
        {
          id: 'train',
          title: 'Train',
          summary: 'Pick up useful skills and ideas.',
          detail:
            'Attend your internal or external course and note the key takeaways that fit your daily role.',
        },
        {
          id: 'apply',
          title: 'Apply',
          summary: 'Try them out in real work.',
          detail:
            'Over the next few months, look for natural moments to use new methods, share tips, or smooth out tasks.',
        },
        {
          id: 'reflect',
          title: 'Reflect',
          summary: 'Share what actually happened.',
          detail:
            'Fill in a quick KL3 self-assessment on what you learned, used, and noticed — honest "No" answers are totally fine too.',
        },
        {
          id: 'validate',
          title: 'Validate',
          summary: 'Your supervisor reviews it.',
          detail:
            'Your immediate supervisor gets a quick notification to review your reflection and confirm workplace application.',
        },
      ],
    },
    sc03: {
      leadText: 'Knowing ≠',
      accentText: 'Doing.',
      subtitle:
        "KL3 isn't about memorizing slides — tap below to connect training to everyday work.",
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
      leadText: 'Pick your',
      accentText: 'next move.',
      subtitle:
        'Choose any workplace area below, then pick the move that shows real KL3 action on the job.',
      chooseMoveLabel: 'Choose one option below:',
      areaTapCue: 'Tap',
      areaActiveCue: 'Selected',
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
      leadText: '3 quick questions.',
      accentText: 'Honest answers only.',
      subtitle:
        'Flip any card to see what each question asks, then tap through the 1–3 month window below.',
      flipHint: 'Tap or press Enter on any card to flip',
      flippedCounter: (count, total) => `${count} of ${total} flipped`,
      flipFrontCta: 'Flip for quick tip',
      flipBackCta: 'Flip back',
      windowTitle: 'Evaluation Window: 1–3 Months',
      windowNote: 'Up to 6 months for more complex courses',
      monthTapHint: 'Tap each month to preview',
      pillars: [
        {
          id: 'learn',
          step: '01',
          title: 'Learn',
          prompt: 'What did you pick up?',
          guidance:
            'Jot down the main skills or knowledge you gained. Check the learning objectives in your KL3 email if you need a quick refresher.',
        },
        {
          id: 'apply',
          step: '02',
          title: 'Apply',
          prompt: 'Did you get to use it?',
          guidance:
            'Pick Yes and share a quick example if you used it at work. Pick No if the chance has not come up yet — just share why honestly.',
        },
        {
          id: 'impact',
          step: '03',
          title: 'Impact',
          prompt: 'Did it help your work?',
          guidance:
            'Share any real improvement in quality, speed, or readiness — or pick No honestly if you have not noticed a change yet.',
        },
      ],
      months: [
        {
          id: 'm1',
          label: 'Month 1',
          phase: 'Try It Out',
          detail:
            'Start testing new tips in real tasks and spot everyday moments where the training fits.',
        },
        {
          id: 'm2',
          label: 'Month 2',
          phase: 'Use It',
          detail:
            'Put skills into regular practice with your team, tidy up checklists, or solve daily hiccups.',
        },
        {
          id: 'm3',
          label: 'Month 3',
          phase: 'Reflect',
          detail:
            'Look back at what changed and share your honest KL3 reflection (up to 6 months for complex courses).',
        },
      ],
    },
    sc06: {
      leadText: 'Complete your',
      accentText: 'self-assessment',
      subtitle: 'Walk through the employee KL3 form with sample data — no typing needed.',
      steps: [
        { id: 'email', label: '1. Email' },
        { id: 'details', label: '2. Details & Course' },
        { id: 'questions', label: '3. 3 Questions' },
        { id: 'handoff', label: '4. Handoff' },
      ],
      simBadge: 'Interactive Simulation · Sample Data',
      noNetworkNote: 'Nothing is saved or sent',
      emailFromLine: 'From: Talent Development (Simulated) · Window: 1–3 months (up to 6 months for complex courses)',
      emailIntroPrefix: 'Sample course:',
      emailIntroSuffix:
        'Check your learning objectives below, then open the sample form to preview the three questions.',
      emailLoginNote:
        'In your real email, click the official Jotform link and log in or sign up to access your assigned form.',
      branchHint: '(try switching branch)',
      internalBtn: 'Internal Training',
      externalBtn: 'External Training',
      optionalTag: '(optional)',
      honestyBannerLead: 'Be honest —',
      honestyBannerBody:
        'both Yes and No are totally okay. Just share what really happened at work.',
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
      ctaHandoff: 'Continue to Supervisor POV',
    },
    sc07: {
      leadText: 'Understand supervisor',
      accentText: 'validation',
      subtitle: 'See how your supervisor receives and reviews the exact same reflection.',
      steps: [
        { id: 'notification', label: '1. Receive Task' },
        { id: 'review', label: '2. Review Response' },
        { id: 'responsibilities', label: '3. Supervisor Role' },
      ],
      simBadge: 'Supervisor POV Simulation · Same Sample Answers',
      conceptualTag: 'Preview only',
      slaBadge: '3-day window',
      viewTaskBtn: 'View Task',
      goToInboxBtn: 'Go to Inbox',
      goToInboxTitle: 'Local simulation only — tap View Task to preview the summary',
      emailHelper:
        'Tap View Task above to preview the submitted sample reflection carried over from SC06.',
      lockedHint: 'Click "View Task" above to continue',
      trainingFieldLabel: 'Training',
      q1SummaryLabel: 'Q1 · What They Learned',
      q2SummaryLabel: 'Q2 · Applied at Work:',
      q3SummaryLabel: 'Q3 · Helped Job Performance:',
      respHeading: 'Supervisor Validation Responsibilities',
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
    sc08: {
      leadText: 'Make Learning',
      accentText: 'Count.',
      subtitle: 'Every training is a chance to make daily work a little smoother and smarter.',
      pillars: ['Learn', 'Apply', 'Impact'],
      takeaways: [
        'KL3 looks at real action at work, not just attending a course.',
        'Both Yes and No are totally okay when explained honestly.',
        'Your quick reflection covers Learn, Apply, and Impact via your official email.',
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
      sfxEnableAria: 'Aktifkan kesan bunyi',
      sfxMuteAria: 'Senyapkan kesan bunyi',
      musicToggleAria: 'Tukar muzik latar',
      musicUnavailableAria: 'Muzik latar belum dimuat naik',
      musicUnavailableTitle: 'Slot muzik sedia — muat naik trek rasmi kemudian',
    },
    scenesMeta: {
      SC01: { title: 'Dari Teori ke Praktik', shortLabel: 'Mula' },
      SC02: { title: 'Perjalanan Pembelajaran', shortLabel: 'Perjalanan' },
      SC03: { title: 'Kenapa KL3 Penting', shortLabel: 'Kenapa KL3' },
      SC04: { title: 'Ilmu Dalam Tindakan', shortLabel: 'Tindakan' },
      SC05: { title: 'Penilaian KL3 Anda', shortLabel: '3 Soalan' },
      SC06: { title: 'Perspektif Staf', shortLabel: 'Staf' },
      SC07: { title: 'Perspektif Pengurus', shortLabel: 'Pengurus' },
      SC08: { title: 'Jadikan Ilmu Bermakna', shortLabel: 'Tamat' },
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
      leadText: 'Latihan baru',
      accentText: 'permulaan.',
      subtitle:
        'Empat langkah ringkas untuk tukar kursus jadi impak kerja sebenar. Klik mana-mana langkah untuk lihat.',
      tapCue: 'Klik untuk lihat',
      activeCue: 'Dipilih',
      stages: [
        {
          id: 'train',
          title: 'Belajar',
          summary: 'Dapat ilmu dan kemahiran baru.',
          detail:
            'Hadiri latihan dalaman atau luaran dan catat perkara penting yang relevan dengan tugas harian anda.',
        },
        {
          id: 'apply',
          title: 'Amalkan',
          summary: 'Cuba guna dalam kerja sebenar.',
          detail:
            'Dalam beberapa bulan selepas kursus, cari peluang biasa di pejabat untuk guna teknik baru atau kongsi dengan rakan.',
        },
        {
          id: 'reflect',
          title: 'Refleksi',
          summary: 'Kongsi apa yang benar-benar berlaku.',
          detail:
            'Lengkapkan penilaian kendiri KL3 tentang apa yang dipelajari dan diamalkan — jawapan "Tidak" pun okay kalau belum sempat guna.',
        },
        {
          id: 'validate',
          title: 'Semakan',
          summary: 'Pengurus semak dan sahkan.',
          detail:
            'Pengurus anda akan terima notifikasi ringkas untuk semak dan sahkan aplikasi ilmu di tempat kerja.',
        },
      ],
    },
    sc03: {
      leadText: 'Tahu ≠',
      accentText: 'Buat.',
      subtitle:
        'KL3 bukan sekadar hafal slaid — klik butang di bawah untuk sambung ilmu ke kerja sebenar.',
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
      leadText: 'Pilih langkah',
      accentText: 'kerja anda.',
      subtitle:
        'Pilih mana-mana bidang di bawah, kemudian pilih tindakan yang tunjukkan aplikasi KL3 sebenar.',
      chooseMoveLabel: 'Pilih satu tindakan di bawah:',
      areaTapCue: 'Klik',
      areaActiveCue: 'Dipilih',
      lockedHint: 'Pilih tindakan KL3 di atas untuk teruskan',
      successLead: 'Tepat sekali — inilah KL3 dalam tindakan.',
      idleHint: 'Pilih satu tindakan di atas untuk buka butang Teruskan (bidang lain pilihan saja).',
      areas: [
        {
          id: 'knowledge-sharing',
          title: 'Perkongsian Ilmu',
          tagline: 'Kongsi tips berguna dengan rakan sepasukan.',
          scenarioPrompt: 'Anda baru habis BOMBA Training tentang langkah kecemasan di pejabat.',
          passiveChoice: 'Simpan slaid kursus dalam folder peribadi saja.',
          transferChoice: 'Kongsikan laluan kecemasan dan peranan berkumpul dengan pasukan.',
          coachingTip:
            'Simpan nota tu bagus, tapi KL3 nak tengok tindakan sebenar di tempat kerja — cuba pilihan satu lagi.',
          example:
            'Contoh mudah: Buat taklimat ringkas kepada rakan sepasukan tentang laluan kecemasan selepas BOMBA Training.',
        },
        {
          id: 'work-improvement',
          title: 'Penambahbaikan Kerja',
          tagline: 'Mudahkan dan kemaskan tugasan harian.',
          scenarioPrompt: 'Anda belajar cara senarai semak yang lebih teratur semasa kursus.',
          passiveChoice: 'Teruskan cara lama saja sebab semua orang dah biasa.',
          transferChoice: 'Kemas kini senarai semak keselamatan atau kerja harian guna cara baru.',
          coachingTip:
            'Cara lama memang mudah, tapi KL3 lihat macam mana ilmu baru mantapkan kerja — cuba pilihan satu lagi.',
          example:
            'Contoh mudah: Kemas kini senarai semak keselamatan atau operasi berkala guna langkah baru dari latihan.',
        },
        {
          id: 'problem-solving',
          title: 'Penyelesaian Masalah',
          tagline: 'Guna teknik baru untuk selesai isu berulang.',
          scenarioPrompt: 'Ada isu kerja atau risiko keselamatan yang kerap berulang di unit anda.',
          passiveChoice: 'Elak isu tu diam-diam tanpa guna teknik yang baru dipelajari.',
          transferChoice: 'Guna kaedah latihan untuk kenal pasti punca dan cadangkan solusi.',
          coachingTip:
            'Mengelak isu tak selesaikan punca sebenar — cuba guna apa yang dipelajari.',
          example:
            'Contoh mudah: Kenal pasti punca kelewatan atau risiko semasa semakan rutin dan cadangkan penambahbaikan praktikal.',
        },
        {
          id: 'collaboration-innovation',
          title: 'Kolaborasi & Inovasi',
          tagline: 'Bawa idea segar bersama unit lain.',
          scenarioPrompt: 'Idea baru dari kursus anda boleh lancarkan kerjasama dengan unit sebelah.',
          passiveChoice: 'Simpan idea tu untuk kerja sendiri saja tanpa libatkan pasukan lain.',
          transferChoice: 'Bincang dengan unit lain untuk perkemas aliran kerja bersama.',
          coachingTip:
            'Impak pasukan bermula bila idea dikongsi — cuba langkah kolaborasi.',
          example:
            'Contoh mudah: Bekerjasama dengan rakan unit lain untuk tambah baik aliran kerja bersama atau latihan kecemasan.',
        },
      ],
    },
    sc05: {
      leadText: '3 soalan ringkas.',
      accentText: 'Jawab dengan jujur.',
      subtitle:
        'Pusing kad untuk lihat maksud setiap soalan, kemudian klik tempoh 1–3 bulan di bawah.',
      flipHint: 'Klik atau tekan Enter pada mana-mana kad untuk pusing',
      flippedCounter: (count, total) => `${count} daripada ${total} dibuka`,
      flipFrontCta: 'Pusing untuk tips',
      flipBackCta: 'Pusing semula',
      windowTitle: 'Tempoh Penilaian: 1–3 Bulan',
      windowNote: 'Sehingga 6 bulan bagi kursus yang lebih kompleks',
      monthTapHint: 'Klik setiap bulan untuk lihat',
      pillars: [
        {
          id: 'learn',
          step: '01',
          title: 'Belajar',
          prompt: 'Apa yang anda dapat?',
          guidance:
            'Ringkaskan ilmu atau kemahiran utama yang dipelajari. Rujuk objektif pembelajaran dalam e-mel KL3 anda kalau perlu.',
        },
        {
          id: 'apply',
          step: '02',
          title: 'Amalkan',
          prompt: 'Dah sempat guna?',
          guidance:
            'Pilih Ya dan kongsikan contoh ringkas jika dah guna di tempat kerja. Pilih Tidak jika belum ada peluang — nyatakan saja sebabnya dengan jujur.',
        },
        {
          id: 'impact',
          step: '03',
          title: 'Impak',
          prompt: 'Ada kesan pada kerja?',
          guidance:
            'Kongsikan peningkatan kualiti, kelancaran, atau kesiapsiagaan kerja — atau pilih Tidak secara jujur jika belum nampak perubahan.',
        },
      ],
      months: [
        {
          id: 'm1',
          label: 'Bulan 1',
          phase: 'Cuba Dulu',
          detail:
            'Mula cuba teknik baru dalam tugasan harian dan cari situasi kerja yang sesuai.',
        },
        {
          id: 'm2',
          label: 'Bulan 2',
          phase: 'Amalkan',
          detail:
            'Guna kemahiran secara konsisten bersama pasukan, kemas kini senarai semak, atau selesaikan isu kerja.',
        },
        {
          id: 'm3',
          label: 'Bulan 3',
          phase: 'Refleksi',
          detail:
            'Imbas semula apa yang bertambah baik dan isi refleksi KL3 anda dengan jujur (sehingga 6 bulan bagi kursus kompleks).',
        },
      ],
    },
    sc06: {
      leadText: 'Lengkapkan',
      accentText: 'penilaian kendiri',
      subtitle: 'Cuba aliran borang KL3 staf guna data contoh — tak perlu menaip.',
      steps: [
        { id: 'email', label: '1. E-mel' },
        { id: 'details', label: '2. Maklumat & Kursus' },
        { id: 'questions', label: '3. 3 Soalan' },
        { id: 'handoff', label: '4. Hantar' },
      ],
      simBadge: 'Simulasi Interaktif · Data Contoh',
      noNetworkNote: 'Tiada data disimpan atau dihantar',
      emailFromLine:
        'Daripada: Talent Development (Simulasi) · Tempoh: 1–3 bulan (sehingga 6 bulan bagi kursus kompleks)',
      emailIntroPrefix: 'Contoh kursus:',
      emailIntroSuffix:
        'Semak objektif pembelajaran di bawah, kemudian buka borang simulasi untuk lihat tiga soalan refleksi.',
      emailLoginNote:
        'Dalam e-mel sebenar, klik pautan Jotform rasmi dan log masuk atau daftar untuk akses borang anda.',
      branchHint: '(cuba tukar jenis kursus)',
      internalBtn: 'Latihan Dalaman',
      externalBtn: 'Latihan Luaran',
      optionalTag: '(pilihan)',
      honestyBannerLead: 'Jawab dengan jujur —',
      honestyBannerBody:
        'jawapan Ya atau Tidak dua-dua okay. Kongsikan saja situasi sebenar kerja anda.',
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
      ctaHandoff: 'Lihat Perspektif Pengurus',
    },
    sc07: {
      leadText: 'Fahami semakan',
      accentText: 'pengurus anda',
      subtitle: 'Lihat bagaimana pengurus anda terima dan semak jawapan yang sama.',
      steps: [
        { id: 'notification', label: '1. Terima Tugasan' },
        { id: 'review', label: '2. Semak Jawapan' },
        { id: 'responsibilities', label: '3. Peranan Pengurus' },
      ],
      simBadge: 'Simulasi Perspektif Pengurus · Jawapan Contoh Sama',
      conceptualTag: 'Pratonton konsep saja',
      slaBadge: 'Tempoh 3 hari',
      viewTaskBtn: 'View Task',
      goToInboxBtn: 'Go to Inbox',
      goToInboxTitle: 'Simulasi setempat saja — klik View Task untuk lihat ringkasan jawapan',
      emailHelper:
        'Klik View Task di atas untuk lihat ringkasan jawapan contoh yang dibawa dari langkah sebelum ini.',
      lockedHint: 'Klik "View Task" di atas untuk teruskan',
      trainingFieldLabel: 'Latihan',
      q1SummaryLabel: 'S1 · Ilmu Yang Dipelajari',
      q2SummaryLabel: 'S2 · Diamalkan di Tempat Kerja:',
      q3SummaryLabel: 'S3 · Bantu Prestasi Kerja:',
      respHeading: 'Tanggungjawab Pengesahan Pengurus',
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
    sc08: {
      leadText: 'Jadikan Ilmu',
      accentText: 'Bermakna.',
      subtitle:
        'Setiap latihan adalah peluang untuk mudahkan dan mantapkan cara kita bekerja.',
      pillars: ['Belajar', 'Amalkan', 'Impak'],
      takeaways: [
        'KL3 lihat tindakan sebenar di tempat kerja, bukan sekadar hadir kursus.',
        'Jawapan Ya atau Tidak dua-dua okay selagi diterangkan dengan jujur.',
        'Refleksi ringkas merangkumi Belajar, Amalkan, dan Impak melalui e-mel rasmi anda.',
        'Pengurus anda menyemak dan mengesahkan dalam tempoh 3 hari selepas diterima.',
      ],
      nextStepHeading: 'Sedia untuk penilaian rasmi anda?',
      nextStepBody:
        'Buka e-mel KL3 asal daripada Talent Development untuk akses pautan Jotform rasmi dan tarikh akhir. Semakan pengurus menyusul selepas anda menghantar borang.',
      disclaimer:
        'Menamatkan panduan interaktif ini tidak dikira sebagai penghantaran KL3 rasmi.',
      replayCta: 'Ulang Semula Panduan',
    },
  },
};

export function getCopy(locale: Locale): LocalizedCopy {
  return COPY[locale];
}

