'use strict';

/* ══════════════════════════════════════
   LANGUAGE STATE
══════════════════════════════════════ */
let currentLang = localStorage.getItem('detective_lang') || 'en';

/* ══════════════════════════════════════
   I18N — UI STRINGS
══════════════════════════════════════ */
const I18N = {
  en: {
    classified: 'CLASSIFIED',
    splashTagline: 'Five cases. Five murders. One detective.',
    selectCase: 'SELECT CASE',
    howToPlay: 'HOW TO PLAY',
    footer: 'Cairo Metropolitan Police Department · Homicide Division',
    footer2: 'Cairo Metropolitan Police Department · 2024',
    caseSelectTitle: 'ACTIVE CASE FILES',
    caseSelectSub: 'Choose your investigation. Each case takes 30–60 minutes.',
    back: 'BACK',
    instructionsTitle: 'DETECTIVE BRIEFING',
    howToPlayTitle: 'HOW TO INVESTIGATE',
    understood: 'UNDERSTOOD — START',
    hudCase: 'CASE',
    hudIntel: 'INTEL',
    navScene: '🏛 SCENE',
    navEvidence: '🗂 EVIDENCE',
    navSuspects: '👤 SUSPECTS',
    navTimeline: '⏱ TIMELINE',
    navAccuse: '⚖ ACCUSE',
    sceneTitle: 'CRIME SCENE',
    sceneSub: 'Tap a location to search it. New clues will appear in Evidence.',
    logHeader: "DETECTIVE'S LOG",
    evidenceTitle: 'EVIDENCE VAULT',
    evidenceSub: 'Tap evidence to read it. Some unlock by interrogating suspects.',
    evidencePlaceholder: 'Select a piece of evidence to examine it.',
    suspectsTitle: 'SUSPECT DOSSIERS',
    suspectsSub: 'Tap a suspect, then ask questions to expose lies.',
    suspectsPlaceholder: 'Select a suspect to begin interrogation.',
    timelineTitle: 'TIMELINE',
    timelineSub: 'Events unlock as you investigate. Find the gaps in time.',
    accuseTitle: 'MAKE YOUR ACCUSATION',
    accuseSub: 'Pick a suspect, then select how the crime was committed.',
    selectMethod: 'SELECT THE METHOD',
    submitAccusation: 'SUBMIT ACCUSATION',
    closeCase: 'CLOSE CASE',
    nextCase: 'NEXT CASE →',
    langSwitch: 'العربية',
    statusClear: 'CLEAR',
    statusSuspicious: 'SUSPICIOUS',
    statusExposed: 'EXPOSED',
    labelBackground: 'Background',
    labelAlibi: 'Alibi',
    labelMotive: 'Motive',
    labelContradiction: 'Contradiction',
    labelContradictPending: '— Investigate further',
    labelAskQuestion: 'ASK A QUESTION',
    labelNew: 'NEW',
    labelLocked: 'LOCKED',
    labelLinksTo: 'Links to',
    labelSearched: '✓ SEARCHED',
    labelLeads: 'LEAD',
    labelLeadsPlural: 'LEADS',
    labelInvestUnlock: '🔒 Investigate to unlock',
    labelContradetected: '⚠ CONTRADICTION DETECTED',
    toastAlreadySearched: (name) => `Already searched: ${name}`,
    toastSearched: (name) => `Searched: ${name}`,
    toastNewEvidence: (names) => `🗂 New evidence: ${names}`,
    toastEvidenceUnlocked: (name) => `🗂 Evidence unlocked: ${name}`,
    toastContradiction: (name) => `⚠ Contradiction exposed: ${name}`,
    toastSelectBoth: 'Select a suspect AND a method first.',
    intelLow: (pct) => `⚠ Gather more clues before accusing. Current intel: <strong style="color:var(--accent)">${pct}%</strong>. Keep investigating.`,
    intelOk: (pct) => `Intel level: <strong style="color:var(--accent)">${pct}%</strong>. Now pick a suspect and a method.`,
    resetConfirm: 'Exit to case select? Your progress on this case will be lost.',
    logInterrogation: (name, q) => `[Interrogation] ${name}: "${q}"`,
    caseCompleted: 'COMPLETED',
    caseLocked: 'LOCKED',
    caseAvailable: 'AVAILABLE',
    victimFile: 'VICTIM FILE',
    beginInvestigation: 'BEGIN INVESTIGATION',
    continueCase: 'CONTINUE CASE',
    splashTitle: 'CAIRO<br><span>HOMICIDE</span>',
    howtoSteps: [
      { icon: '🏛', title: 'Step 1 — Search the Scene', text: 'Go to SCENE and tap each location. This unlocks evidence and reveals timeline events.' },
      { icon: '👤', title: 'Step 2 — Interrogate Suspects', text: 'Go to SUSPECTS, pick someone, and ask questions. Catch them in lies to unlock more clues.' },
      { icon: '🗂', title: 'Step 3 — Review Evidence', text: 'Check EVIDENCE to read clues collected from the scene and interrogations.' },
      { icon: '⏱', title: 'Step 4 — Build the Timeline', text: 'TIMELINE fills in as you investigate. Look for gaps and contradictions in time.' },
      { icon: '⚖', title: 'Step 5 — Make Your Accusation', text: 'When intel reaches 40%+, go to ACCUSE. Pick the right suspect AND the right method.' },
    ],
    howtoTips: [
      '💡 Your INTEL % (top right) tracks overall progress.',
      '💡 Red badge on EVIDENCE = new clues waiting.',
      '💡 EXPOSED suspects have contradictions proven.',
      '💡 Wrong accusation = case unsolved. Take your time.',
    ],
  },
  ar: {
    classified: 'سري للغاية',
    splashTagline: 'خمس قضايا. خمس جرائم قتل. محقق واحد.',
    selectCase: 'اختر قضية',
    howToPlay: 'كيف تلعب',
    footer: 'قسم شرطة القاهرة الكبرى · قسم جرائم القتل',
    footer2: 'قسم شرطة القاهرة الكبرى · ٢٠٢٤',
    caseSelectTitle: 'ملفات القضايا النشطة',
    caseSelectSub: 'اختر تحقيقك. كل قضية تستغرق ٣٠-٦٠ دقيقة.',
    back: 'رجوع',
    instructionsTitle: 'إحاطة المحقق',
    howToPlayTitle: 'كيف تحقق',
    understood: 'فهمت — ابدأ',
    hudCase: 'القضية',
    hudIntel: 'المعلومات',
    navScene: '🏛 المشهد',
    navEvidence: '🗂 الأدلة',
    navSuspects: '👤 المشتبه بهم',
    navTimeline: '⏱ الجدول الزمني',
    navAccuse: '⚖ الاتهام',
    sceneTitle: 'مسرح الجريمة',
    sceneSub: 'اضغط على موقع لتفتيشه. الأدلة الجديدة ستظهر في قسم الأدلة.',
    logHeader: 'سجل المحقق',
    evidenceTitle: 'خزنة الأدلة',
    evidenceSub: 'اضغط على الدليل لقراءته. بعضها يُفتح عبر استجواب المشتبه بهم.',
    evidencePlaceholder: 'اختر دليلاً لفحصه.',
    suspectsTitle: 'ملفات المشتبه بهم',
    suspectsSub: 'اختر مشتبهاً به واطرح أسئلة لكشف كذبه.',
    suspectsPlaceholder: 'اختر مشتبهاً به لبدء الاستجواب.',
    timelineTitle: 'الجدول الزمني',
    timelineSub: 'تُكشف الأحداث تدريجياً مع التحقيق. ابحث عن الثغرات الزمنية.',
    accuseTitle: 'وجِّه اتهامك',
    accuseSub: 'اختر المشتبه به، ثم اختر كيف ارتكب الجريمة.',
    selectMethod: 'حدد طريقة الجريمة',
    submitAccusation: 'تقديم الاتهام',
    closeCase: 'إغلاق القضية',
    nextCase: 'القضية التالية →',
    langSwitch: 'English',
    statusClear: 'بريء',
    statusSuspicious: 'مشتبه به',
    statusExposed: 'مكشوف',
    labelBackground: 'الخلفية',
    labelAlibi: 'الحجة الدفاعية',
    labelMotive: 'الدافع',
    labelContradiction: 'التناقض',
    labelContradictPending: '— واصل التحقيق',
    labelAskQuestion: 'اطرح سؤالاً',
    labelNew: 'جديد',
    labelLocked: 'مقفل',
    labelLinksTo: 'مرتبط بـ',
    labelSearched: '✓ تم التفتيش',
    labelLeads: 'خيط',
    labelLeadsPlural: 'خيوط',
    labelInvestUnlock: '🔒 حقق أكثر لفتح هذا',
    labelContradetected: '⚠ تم اكتشاف تناقض',
    toastAlreadySearched: (name) => `تم تفتيش هذا المكان بالفعل: ${name}`,
    toastSearched: (name) => `تم تفتيش: ${name}`,
    toastNewEvidence: (names) => `🗂 دليل جديد: ${names}`,
    toastEvidenceUnlocked: (name) => `🗂 تم فتح دليل: ${name}`,
    toastContradiction: (name) => `⚠ تم كشف تناقض: ${name}`,
    toastSelectBoth: 'اختر مشتبهاً به وطريقة الجريمة أولاً.',
    intelLow: (pct) => `⚠ تحتاج إلى مزيد من الأدلة قبل الاتهام. مستوى المعلومات: <strong style="color:var(--accent)">${pct}%</strong>. واصل التحقيق.`,
    intelOk: (pct) => `مستوى المعلومات: <strong style="color:var(--accent)">${pct}%</strong>. الآن اختر المشتبه به والطريقة.`,
    resetConfirm: 'الخروج لاختيار القضية؟ سيُفقد تقدمك في هذه القضية.',
    logInterrogation: (name, q) => `[استجواب] ${name}: "${q}"`,
    caseCompleted: 'مكتملة',
    caseLocked: 'مقفلة',
    caseAvailable: 'متاحة',
    victimFile: 'ملف الضحية',
    beginInvestigation: 'ابدأ التحقيق',
    continueCase: 'متابعة القضية',
    splashTitle: 'قسم<br><span>جرائم القتل</span>',
    howtoSteps: [
      { icon: '🏛', title: 'الخطوة ١ — فتّش مسرح الجريمة', text: 'اذهب إلى المشهد واضغط على كل موقع. هذا يفتح الأدلة ويكشف أحداث الجدول الزمني.' },
      { icon: '👤', title: 'الخطوة ٢ — استجوب المشتبه بهم', text: 'اذهب إلى المشتبه بهم، اختر شخصاً واطرح أسئلة. اكشف كذبه لفتح المزيد من الأدلة.' },
      { icon: '🗂', title: 'الخطوة ٣ — راجع الأدلة', text: 'تحقق من الأدلة لقراءة الخيوط التي جمعتها من المشهد والاستجوابات.' },
      { icon: '⏱', title: 'الخطوة ٤ — ابنِ الجدول الزمني', text: 'يمتلئ الجدول الزمني مع التحقيق. ابحث عن الثغرات والتناقضات في الوقت.' },
      { icon: '⚖', title: 'الخطوة ٥ — وجِّه اتهامك', text: 'عندما تصل المعلومات إلى ٤٠٪ أو أكثر، اذهب إلى الاتهام. اختر المشتبه الصحيح والطريقة الصحيحة.' },
    ],
    howtoTips: [
      '💡 نسبة المعلومات (أعلى اليمين) تتبع تقدمك الإجمالي.',
      '💡 الشارة الحمراء على الأدلة = خيوط جديدة تنتظرك.',
      '💡 المشتبه المكشوف تم إثبات تناقضه.',
      '💡 الاتهام الخاطئ = القضية غير محلولة. خذ وقتك.',
    ],
  },
};

/* ══════════════════════════════════════
   ALL 5 CASES — ENGLISH
══════════════════════════════════════ */

const ALL_CASES_EN = [

/* ─────────────── CASE 001 ─────────────── */
{
  id: 'case_001',
  number: '001',
  title: 'The El-Sayed Affair',
  subtitle: 'HOMICIDE · LOCKED ROOM',
  tagline: 'A locked room. Four suspects. One truth buried in lies.',
  victim: {
    name: 'Karim El-Sayed',
    age: 52,
    occupation: 'Pharmaceutical Executive & Founder',
    photo: '👔',
    story: `Karim El-Sayed built his pharmaceutical empire from nothing. For 20 years, he ran one of Cairo's most successful drug distribution networks — legally. Respected, feared, and quietly ruthless, he had few real friends and many enemies with reasons to smile at his death.\n\nOn the night of March 14th, 2024, Karim locked himself inside his private study at the family mansion. Staff heard nothing unusual. At 9:15 PM, housemaid Fatma heard a crash. She found Karim slumped over his desk, the door still locked from the inside.\n\nToxicology confirmed Aconitine — a rare, physician-restricted poison. The locked room was not the mystery. Someone had reached him before he locked the door.`,
    cause: 'Aconitine poisoning',
    time: '9:15 PM · March 14th, 2024',
    location: 'El-Sayed Family Mansion, Zamalek',
  },
  locations: [
    { id: 'study',         name: 'Private Study',    icon: '📚', hint: 'The locked room where Karim was found.',          log: 'Dimly lit. Chemical odor lingers. Broken glass near the overturned chair. Karim\'s laptop glows — an unsent email to Legal Affairs.' },
    { id: 'kitchen',       name: 'Kitchen',           icon: '🍷', hint: 'Where the drinks were prepared that evening.',    log: 'Staff confirm Karim always used the tall crystal glass in the upper cabinet. Someone had access before he arrived.' },
    { id: 'garden',        name: 'Garden',            icon: '🌿', hint: 'Isolated. Omar claimed to be here on a call.',   log: 'No sign of a phone to the ear. Just pacing marks in the gravel. Omar\'s alibi begins to unravel.' },
    { id: 'guest_room',    name: 'Guest Room',        icon: '🛏', hint: 'Laila\'s room for the weekend.',                 log: 'A half-written letter on the bedside table — addressed to Karim. "I need you to know I never stopped—". It trails off.' },
    { id: 'office',        name: 'Office',            icon: '💼', hint: 'Nadia\'s workspace. Financial records here.',    log: 'Meticulously organized. But the security timestamp on Nadia\'s monitor says she left at 8:50 PM — not 9:20 as claimed.' },
    { id: 'security_room', name: 'Security Room',     icon: '📷', hint: 'Camera feeds. Some have blind spots.',           log: 'Grainy but telling. Camera 4 (east corridor) has a 12-minute delay. Whoever poisoned the drink knew which camera to avoid.' },
    { id: 'entrance_hall', name: 'Entrance Hall',     icon: '🚪', hint: 'Where guests arrive and depart.',               log: 'Dr. Youssef\'s medical bag — abandoned near the coat rack in haste. One vial slot is conspicuously empty.' },
    { id: 'lab',           name: 'Forensic Lab',      icon: '🧪', hint: 'Toxicology results.',                           log: 'Aconitine — plant-derived alkaloid. Fatal within 30 minutes. Restricted to licensed physicians only.' },
  ],
  evidence: [
    { id: 1, name: 'Shattered Glass',           icon: '🥂', location: 'Study',         details: 'Crystal glass, shattered. Traces of a colorless compound coat the inside. Partial fingerprint on rim — does not match Karim El-Sayed.', tags: ['PHYSICAL', 'TOXIN TRACE', 'FINGERPRINT'], locked: false, links: ['Dr. Youssef Adel', 'Kitchen'] },
    { id: 2, name: 'Toxicology Report',         icon: '📋', location: 'Forensic Lab',  details: 'Compound: Aconitine. Rare alkaloid. Effects begin 10–15 min post-ingestion. Restricted to licensed medical professionals. Anomalies in Dr. Youssef\'s prescribing history.', tags: ['FORENSIC', 'MEDICAL', 'CLASSIFIED'], locked: true, links: ['Dr. Youssef Adel'] },
    { id: 3, name: 'Security Footage',          icon: '📹', location: 'Security Room', details: 'Cam 1 (kitchen): Unidentified figure near drinks cabinet at 8:53 PM — face obscured. Cam 4 (east corridor): 12-minute delay. Cam 7 (entrance): Dr. Youssef\'s vehicle exits at 9:10 PM — 25 min after his claimed departure.', tags: ['VIDEO', 'TIMESTAMP', 'KEY EVIDENCE'], locked: true, links: ['Dr. Youssef Adel', 'Nadia Hassan'] },
    { id: 4, name: 'Email Draft (Unsent)',       icon: '📧', location: 'Study Laptop',  details: 'Draft to Legal Affairs: "I have documentation proving Dr. Adel supplies controlled substances to unlicensed distributors. I intend to forward this to authorities by Monday." Timestamp: 8:47 PM.', tags: ['DIGITAL', 'MOTIVE', 'CRITICAL'], locked: false, links: ['Dr. Youssef Adel'] },
    { id: 5, name: "Dr. Youssef's Medical Bag", icon: '🧳', location: 'Entrance Hall', details: 'Standard physician\'s bag. Three vials in foam insert — one slot empty. Slot dimensions match a 10ml pharmaceutical vial. Lab matched residue to Aconitine.', tags: ['PHYSICAL', 'CRITICAL', 'TOXIN LINK'], locked: false, links: ['Dr. Youssef Adel'] },
    { id: 6, name: 'Phone Records (Omar)',       icon: '📱', location: 'Digital Evidence', details: 'Omar Khaled\'s records for 8:00–9:30 PM: zero calls. Data usage: nil. His claim of being on a call in the garden is false.', tags: ['DIGITAL', 'ALIBI BREACH'], locked: true, links: ['Omar Khaled'] },
    { id: 7, name: 'Financial Records',          icon: '📊', location: 'Office',        details: 'EGP 1.2M routed to three offshore accounts over 18 months. Karim flagged the anomaly — a confrontation was scheduled for the following morning.', tags: ['FINANCIAL', 'MOTIVE'], locked: true, links: ['Nadia Hassan'] },
    { id: 8, name: 'Witness Statement (Fatma)',  icon: '📝', location: 'Interview Room', details: '"I saw Mrs. Laila walking near the study door around nine. She stood there for two minutes but didn\'t knock." Laila claimed she never left her room.', tags: ['TESTIMONY', 'ALIBI BREACH'], locked: true, links: ['Laila Mansour'] },
  ],
  suspects: [
    {
      id: 'nadia', name: 'Nadia Hassan', role: 'Personal Assistant', icon: '👩‍💼',
      background: 'Worked with Karim for 5 years. Trusted with financial documents and daily scheduling.',
      motive: 'Karim discovered her embezzlement of EGP 1.2M and planned to report her that morning.',
      alibi: 'Claims she stayed in the office from 7 PM until the body was discovered.',
      contradiction: 'Security footage places her outside the office at 8:50 PM. Fingerprints do NOT match the glass.',
      status: 'suspicious',
      questions: [
        { id: 'n1', question: 'Where were you between 8:45 and 9:15 PM?', answer: 'I stayed in the office the whole time! I was organizing next week\'s files.', isLie: true, unlocks: null, contradict: false },
        { id: 'n2', question: 'The camera shows you leaving the office at 8:50 PM.', answer: 'Okay… I stepped out for water. Five minutes. That\'s it.', isLie: false, unlocks: 7, contradict: true },
        { id: 'n3', question: 'Did you touch Karim\'s drink at any point?', answer: "I didn't touch his drink. Check my fingerprints.", isLie: false, unlocks: null, contradict: false },
        { id: 'n4', question: 'Tell me about the offshore accounts.', answer: '[Long silence.] You found those. Karim was going to destroy me. But I didn\'t kill him.', isLie: false, unlocks: null, contradict: false },
      ],
    },
    {
      id: 'omar', name: 'Omar Khaled', role: 'Business Partner', icon: '👨‍💼',
      background: 'Co-founded the pharmaceutical company with Karim 12 years ago. Facing personal bankruptcy.',
      motive: 'Karim held voting power to remove him from the board, ending his career.',
      alibi: 'Claims he was on a long phone call in the garden from 8:40 to 9:10 PM.',
      contradiction: 'Phone records show zero call activity during that window.',
      status: 'suspicious',
      questions: [
        { id: 'o1', question: 'Who were you calling in the garden?', answer: 'My lawyer. We\'ve been on calls every night this week.', isLie: true, unlocks: null, contradict: false },
        { id: 'o2', question: 'Phone records show no calls were made.', answer: '[Rubs face.] Fine. I wasn\'t calling anyone. I needed air. I was panicking about the board meeting.', isLie: false, unlocks: 6, contradict: true },
        { id: 'o3', question: 'Did you have access to Karim\'s drinks?', answer: "You think I'd poison my own partner? I wanted him off the board, not dead.", isLie: false, unlocks: null, contradict: false },
        { id: 'o4', question: 'Do you know anything about Dr. Youssef?', answer: 'Karim was nervous around him lately. Said he\'d "found something". That\'s all I know.', isLie: false, unlocks: 4, contradict: false },
      ],
    },
    {
      id: 'laila', name: 'Laila Mansour', role: 'Ex-Wife', icon: '👩',
      background: 'Divorced from Karim two years ago. Removed from his will shortly before his death.',
      motive: 'Removed from will. Attempted reconciliation days prior — rejected.',
      alibi: 'Claims she stayed in the guest room all evening.',
      contradiction: 'Housemaid Fatma saw her near the study door at 9:00 PM.',
      status: 'suspicious',
      questions: [
        { id: 'l1', question: 'Did you leave the guest room last night?', answer: 'No. I read and went to sleep early. I had nothing to say to Karim.', isLie: true, unlocks: null, contradict: false },
        { id: 'l2', question: 'A witness saw you near the study at 9 PM.', answer: 'Yes… I went near the study. I wanted to talk to him one last time. I couldn\'t knock. So I left.', isLie: false, unlocks: 8, contradict: true },
        { id: 'l3', question: 'You were removed from his will. Were you angry?', answer: 'Of course. But there\'s a difference between anger and murder.', isLie: false, unlocks: null, contradict: false },
        { id: 'l4', question: 'Did you attempt reconciliation recently?', answer: '[Quietly.] Three days ago. He said it was over. I accepted it.', isLie: false, unlocks: null, contradict: false },
      ],
    },
    {
      id: 'youssef', name: 'Dr. Youssef Adel', role: 'Family Doctor', icon: '👨‍⚕️',
      background: "Karim's personal physician for 8 years. Deep access to Karim's medical routine and habits.",
      motive: "Karim was hours from exposing Dr. Youssef's black-market pharmaceutical operation.",
      alibi: 'Claims he left the mansion at 8:45 PM for another appointment.',
      contradiction: 'Security footage shows his vehicle leaving at 9:10 PM. Missing vial matches Aconitine.',
      status: 'clean',
      questions: [
        { id: 'y1', question: 'What time did you leave the mansion?', answer: 'Around 8:45. I had another patient. Ask my receptionist.', isLie: true, unlocks: null, contradict: false },
        { id: 'y2', question: 'Security footage shows your car leaving at 9:10 PM.', answer: '[Stiffens.] The cameras here are unreliable. You said yourself there are timestamp issues.', isLie: true, unlocks: 3, contradict: true },
        { id: 'y3', question: 'A vial is missing from your medical bag.', answer: 'That proves nothing. I carry many compounds. One could have fallen out.', isLie: true, unlocks: 5, contradict: false },
        { id: 'y4', question: 'We found the email Karim was about to send about you.', answer: '[Long pause.] …You don\'t understand what he was about to do to me. My career. He had no right.', isLie: false, unlocks: 2, contradict: false },
        { id: 'y5', question: 'Did you add the poison to his drink?', answer: 'I want a lawyer. Right now.', isLie: false, unlocks: null, contradict: false },
      ],
    },
  ],
  timeline: [
    { time: '8:30 PM', event: 'All suspects confirmed inside the El-Sayed mansion.',                   note: null, revealed: true, critical: false },
    { time: '8:45 PM', event: 'Dr. Youssef claims to have departed.',                                  note: '⚠ This is a lie — confirmed by footage.', revealed: true, critical: false },
    { time: '8:47 PM', event: 'Karim begins composing email to Legal Affairs re: Dr. Youssef.',         note: null, revealed: false, critical: false },
    { time: '8:50 PM', event: 'Nadia leaves the office.',                                               note: 'Contradicts her alibi.', revealed: false, critical: false },
    { time: '8:53 PM', event: 'Unidentified figure enters kitchen — glass cabinet accessed.',            note: '🔑 Poison introduced here.', revealed: false, critical: true },
    { time: '8:55 PM', event: "Karim's drink prepared and taken to study.",                             note: null, revealed: false, critical: false },
    { time: '9:00 PM', event: 'Karim enters study. Locks door from inside.',                            note: 'He believed he was safe.', revealed: true, critical: false },
    { time: '9:00 PM', event: 'Laila spotted near study door by housemaid Fatma.',                      note: null, revealed: false, critical: false },
    { time: '9:05 PM', event: 'Aconitine poisoning reaches critical phase.',                            note: 'Karim begins to lose consciousness.', revealed: false, critical: true },
    { time: '9:10 PM', event: "Dr. Youssef's vehicle exits mansion gate.",                              note: '🔑 25 minutes after claimed departure.', revealed: false, critical: true },
    { time: '9:15 PM', event: 'Housemaid Fatma hears crash. Discovers Karim slumped over desk.',        note: 'Emergency services called immediately.', revealed: true, critical: false },
  ],
  locationUnlocks: { security_room: [3], lab: [2], garden: [6], office: [7], guest_room: [8] },
  timelineUnlocks: { office: [3], security_room: [1, 4, 9], kitchen: [4, 5], lab: [8], guest_room: [7], study: [2] },
  initialTimeline: [0, 6, 10],
  methods: [
    { id: 'poison_kitchen', text: 'Poison introduced in the kitchen before Karim took his drink.' },
    { id: 'poison_study',   text: 'Poison placed directly in the study while Karim was inside.' },
    { id: 'poison_dinner',  text: 'Poison administered earlier at dinner.' },
  ],
  endings: {
    'youssef|poison_kitchen': { type: 'correct', stamp: 'CASE CLOSED', title: 'Justice Served', nextCase: true, body: ['Your accusation was <strong>correct on every count.</strong>', 'Dr. Youssef Adel introduced Aconitine into Karim\'s glass in the kitchen at 8:53 PM, then delayed his departure to confirm the effect. Confronted with footage, the missing vial, and the email — he confessed.', 'Karim El-Sayed\'s exposé was published posthumously. Three distribution networks were dismantled.', '— Cairo Homicide Division closes Case № 001.'] },
    'youssef|poison_study':   { type: 'partial', stamp: 'PARTIALLY CORRECT', title: 'Right Killer, Wrong Moment', nextCase: true, body: ['You identified <strong>Dr. Youssef</strong> correctly — but the method detail was off.', 'The poison was introduced in the kitchen, not the study. The prosecution was weakened.', 'A near miss, Detective. The truth was within reach.'] },
    'youssef|poison_dinner':  { type: 'partial', stamp: 'PARTIALLY CORRECT', title: 'Right Killer, Wrong Moment', nextCase: true, body: ['You identified <strong>Dr. Youssef</strong> correctly — but the method detail was off.', 'The poison entered via the drink cabinet in the kitchen at 8:53 PM, not at dinner.', 'A near miss, Detective. The truth was within reach.'] },
    'nadia|any': { type: 'wrong', stamp: 'WRONG SUSPECT', title: 'An Innocent Framed', nextCase: false, body: ['Nadia Hassan was <strong>not the killer.</strong>', 'While she embezzled funds and lied about her alibi, fingerprint analysis conclusively excluded her from the poisoning.', 'The real killer — Dr. Youssef — slipped away in the chaos of a wrongful arrest.'] },
    'omar|any':  { type: 'wrong', stamp: 'WRONG SUSPECT', title: 'Motive Without Method', nextCase: false, body: ['Omar Khaled had motive, but <strong>no means to obtain Aconitine</strong>.', "Omar's lies were about panic, not murder. He was cleared.", 'The real killer — Dr. Youssef — fled Egypt before a second warrant was issued.'] },
    'laila|any': { type: 'wrong', stamp: 'WRONG SUSPECT', title: 'Grief Mistaken for Guilt', nextCase: false, body: ['Laila was near the study — but <strong>never inside it.</strong>', 'No access to the toxin. No medical knowledge. No presence in the kitchen at the critical window.', 'She was detained, traumatized, and later fully exonerated.'] },
  },
},

/* ─────────────── CASE 002 ─────────────── */
{
  id: 'case_002',
  number: '002',
  title: 'The Nile Suite',
  subtitle: 'HOMICIDE · HOTEL ROOM',
  tagline: 'Room 1404. Checked in alone. Didn\'t check out.',
  victim: {
    name: 'Hana Bishara',
    age: 38,
    occupation: 'Investigative Journalist',
    photo: '📰',
    story: `Hana Bishara had a gift for finding secrets that powerful people wanted buried. In twelve years of investigative journalism, she had toppled a minister, exposed a land deal worth billions, and made enemies in every Cairo high-rise.\n\nShe checked into the Nile Grand Hotel on the night of October 3rd, 2024, under a false name — a habit she'd developed after receiving threats. She ordered room service at 10 PM. At 7 AM, housekeeping found her dead. The door had been double-bolted from the inside. The window was latched shut. Her laptop was missing.\n\nThe cause of death: suffocation. No signs of a struggle. Someone she trusted got very close — and left no trace they were ever there.`,
    cause: 'Suffocation (pillow, no struggle)',
    time: '10 PM–3 AM · October 3rd–4th, 2024',
    location: 'Nile Grand Hotel, Room 1404, Cairo',
  },
  locations: [
    { id: 'room_1404',     name: 'Room 1404',        icon: '🛏', hint: 'The crime scene. No signs of forced entry.',      log: 'Perfectly made bed on one side — she never slept. The other pillow is displaced. A faint perfume lingers near the window. Room service tray still on the table, barely touched.' },
    { id: 'lobby',         name: 'Hotel Lobby',      icon: '🏨', hint: 'The concierge saw something.',                    log: 'Concierge Ahmad confirms: "A woman matching Mrs. Bishara\'s description met a man in the bar at 9:45 PM. Tall, gray jacket, spoke quietly. He took the elevator at 10:05 PM."' },
    { id: 'bar',           name: 'Hotel Bar',        icon: '🍸', hint: 'Her last known public appearance.',               log: 'Bartender remembers two glasses — champagne and whisky. Hana was nervous, checking her phone. The man paid cash. CCTV angle shows his back only.' },
    { id: 'stairwell',     name: 'Stairwell B',      icon: '🚶', hint: 'Bypasses the elevator cameras.',                  log: 'Scuff marks on step 6 of floor 14. Dust disturbed. Someone came and left this way — avoiding every camera on that floor.' },
    { id: 'parking',       name: 'Parking Garage',   icon: '🚗', hint: 'Exit route. One camera was offline.',            log: 'Camera 3 (east exit) went offline at 10:02 PM — 3 minutes before the visitor took the elevator. It came back online at 10:51 PM. Too convenient.' },
    { id: 'server_room',   name: 'IT / Server Room', icon: '💻', hint: 'The hotel\'s network logs are here.',             log: 'Hotel IT records: someone accessed the hotel\'s CCTV control panel at 9:58 PM from a staff terminal. The session was guest Wi-Fi authenticated — room 1412.' },
    { id: 'room_1412',     name: 'Room 1412',        icon: '🔑', hint: 'Occupied by a conference guest.',                log: 'Room 1412 was booked under "Tarek Nassar — Conference Delegate." He left at 6 AM. His keycard was also used at 10:01 PM to open a utility closet on floor 14.' },
    { id: 'hana_office',   name: 'Hana\'s Office',   icon: '📁', hint: 'Her editor held onto her files.',                log: 'Hana\'s editor produces a sealed envelope left "in case of emergency." Inside: a USB drive. Contents: partial transcripts of recorded calls implicating a senior official in a construction scandal.' },
  ],
  evidence: [
    { id: 1, name: 'Displaced Pillow',         icon: '🛌', location: 'Room 1404',     details: 'The right pillow shows compression patterns consistent with suffocation used as a weapon. No fibers from the suspect. No DNA — gloves were used.', tags: ['PHYSICAL', 'WEAPON', 'FORENSIC'], locked: false, links: ['Room 1404'] },
    { id: 2, name: 'USB Drive (Hana\'s Files)', icon: '💾', location: "Hana's Office", details: 'Partial audio transcripts: a senior official authorizing illegal construction permits. One voice matches public recordings of Minister Farouk Saber. Three sources named — two are already dead.', tags: ['DIGITAL', 'MOTIVE', 'CRITICAL'], locked: false, links: ['Minister Farouk Saber'] },
    { id: 3, name: 'CCTV Log (Server Room)',   icon: '📹', location: 'IT / Server Room', details: 'System accessed at 9:58 PM via guest Wi-Fi from room 1412. Camera 3 (parking east exit) manually disabled. Restored at 10:51 PM. Login used the hotel admin default password — not staff.', tags: ['DIGITAL', 'TAMPERING', 'KEY EVIDENCE'], locked: true, links: ['Room 1412', 'Tarek Nassar'] },
    { id: 4, name: 'Keycard Log (1412)',       icon: '🗝', location: 'Room 1412',      details: 'Tarek Nassar\'s keycard accessed: Room 1412 (check-in, 3 PM), Utility Closet 14B (10:01 PM), Room 1404 — wait. The log shows a 10:06 PM access attempt on Room 1404. Access granted.', tags: ['DIGITAL', 'CRITICAL', 'ENTRY PROOF'], locked: true, links: ['Tarek Nassar'] },
    { id: 5, name: 'Bar Tab Receipt',         icon: '🧾', location: 'Hotel Bar',       details: 'Cash payment. Two drinks. Time: 9:43 PM. Bartender\'s description: "Tall, 50s, gray blazer, signet ring on left hand." Matches description of Tarek Nassar given by lobby concierge.', tags: ['PHYSICAL', 'WITNESS', 'IDENTIFICATION'], locked: false, links: ['Tarek Nassar', 'Hotel Bar'] },
    { id: 6, name: 'Perfume Trace (Room)',     icon: '🌸', location: 'Room 1404',      details: 'Forensics identified an aftershave compound — cedar and oud. It is not a product available in Egypt. Matches a Swiss brand sold exclusively in duty-free. Tarek Nassar returned from Geneva 48 hours earlier.', tags: ['FORENSIC', 'TRACE EVIDENCE'], locked: true, links: ['Tarek Nassar'] },
    { id: 7, name: 'Phone Records (Hana)',     icon: '📱', location: 'Digital Evidence', details: 'Last call made at 9:37 PM to an unregistered number. Call lasted 4 minutes. The number was registered to a burner SIM. Cell tower data places the receiving phone 300m from the hotel at 9:37 PM.', tags: ['DIGITAL', 'LAST CONTACT'], locked: true, links: ['Tarek Nassar'] },
    { id: 8, name: 'Stairwell Scuff Mark',    icon: '👟', location: 'Stairwell B',     details: 'Size 44 shoe. Partial tread pattern consistent with Italian leather dress shoes. Tarek Nassar\'s wardrobe (searched with warrant) contains one pair: size 44, Italian.', tags: ['PHYSICAL', 'TRACE', 'SHOE MATCH'], locked: true, links: ['Tarek Nassar'] },
  ],
  suspects: [
    {
      id: 'tarek', name: 'Tarek Nassar', role: 'Senior Government Aide', icon: '👔',
      background: 'Chief of staff to Minister Farouk Saber. Known fixer. Untouchable — until now.',
      motive: 'Hana\'s recordings would destroy his minister and expose Tarek as the architect of the fraud.',
      alibi: 'Claims he was in his room (1412) all evening, reviewing conference documents.',
      contradiction: 'Keycard log shows Room 1404 access at 10:06 PM. Perfume traces match his brand. Stairwell scuff mark fits his shoe.',
      status: 'clean',
      questions: [
        { id: 't1', question: 'Did you know Hana Bishara?', answer: 'I\'ve read her work. Aggressive reporting. I had no personal relationship with her.', isLie: true, unlocks: null, contradict: false },
        { id: 't2', question: 'A witness saw you meet a woman matching her description at the bar.', answer: '[Pause.] I had a drink with someone. A contact. I don\'t recall her name.', isLie: true, unlocks: 5, contradict: false },
        { id: 't3', question: 'Your keycard accessed a utility closet on floor 14 at 10:01 PM.', answer: 'I was looking for the ice machine. I got confused. These hotel floors all look the same.', isLie: true, unlocks: 4, contradict: true },
        { id: 't4', question: 'The server room log shows room 1412 Wi-Fi accessing CCTV controls.', answer: 'That\'s absurd. I don\'t know how to operate hotel infrastructure.', isLie: true, unlocks: 3, contradict: false },
        { id: 't5', question: 'Hana had recordings of Minister Saber. Were you protecting him?', answer: '[Long silence.] I want a lawyer.', isLie: false, unlocks: 2, contradict: false },
      ],
    },
    {
      id: 'farouk', name: 'Minister Farouk Saber', role: 'Cabinet Minister', icon: '🏛',
      background: 'Senior cabinet minister. Under growing pressure due to construction scandal rumors.',
      motive: 'Hana\'s USB drive contains audio recordings that would end his career and possibly land him in prison.',
      alibi: 'Claims he was at a state dinner all evening, confirmed by six staff members.',
      contradiction: 'His alibi holds — he was at the dinner. But he gave the order.',
      status: 'suspicious',
      questions: [
        { id: 'f1', question: 'Were you aware Hana Bishara was investigating you?', answer: 'Journalists investigate everything. I have nothing to hide.', isLie: true, unlocks: null, contradict: false },
        { id: 'f2', question: 'We have recordings of your voice authorizing illegal permits.', answer: '[Controlled.] Audio can be fabricated. My lawyers will address this.', isLie: false, unlocks: 2, contradict: false },
        { id: 'f3', question: 'Did you direct anyone to stop her investigation?', answer: 'I direct no violence. That is a serious accusation.', isLie: true, unlocks: null, contradict: false },
        { id: 'f4', question: 'Tarek Nassar reports directly to you. Where was he that night?', answer: 'Tarek handles his own schedule. I don\'t track my staff hourly.', isLie: false, unlocks: 7, contradict: false },
      ],
    },
    {
      id: 'rania', name: 'Rania Bishara', role: 'Younger Sister', icon: '👩',
      background: "Hana's estranged younger sister. Had a bitter falling-out over their late father's inheritance.",
      motive: 'Hana controlled access to a family property worth EGP 4M. With Hana dead, Rania inherits.',
      alibi: 'Claims she was at a friend\'s apartment in Maadi from 7 PM onwards.',
      contradiction: 'Her phone pings a cell tower 2km from the hotel at 11 PM.',
      status: 'suspicious',
      questions: [
        { id: 'r1', question: 'When did you last speak to Hana?', answer: 'Two weeks ago. We argued about the property. Same argument as always.', isLie: false, unlocks: null, contradict: false },
        { id: 'r2', question: 'Your phone was 2km from the hotel at 11 PM.', answer: 'I drove past. I thought about going to see her. I changed my mind.', isLie: false, unlocks: null, contradict: true },
        { id: 'r3', question: 'You stand to inherit a property worth EGP 4M.', answer: 'I know how this looks. But I didn\'t need her dead. I needed her signature.', isLie: false, unlocks: null, contradict: false },
        { id: 'r4', question: 'Did you know she was at the hotel that night?', answer: 'No. She always used false names. I wouldn\'t even know where to look.', isLie: false, unlocks: null, contradict: false },
      ],
    },
    {
      id: 'ahmad', name: 'Concierge Ahmad', role: 'Hotel Concierge', icon: '🛎',
      background: 'On duty that entire evening. Has worked at the Nile Grand for 11 years.',
      motive: 'None apparent — but someone tipped the killer off about Hana\'s false name and room number.',
      alibi: 'Was at the concierge desk the entire evening — verified by multiple guests.',
      contradiction: 'He told a caller at 9:51 PM that "the journalist in 1404" was in. He breached her cover.',
      status: 'clean',
      questions: [
        { id: 'a1', question: 'Did anyone ask about the guest in room 1404?', answer: 'I receive many inquiries. I follow protocol — guest privacy is paramount.', isLie: true, unlocks: null, contradict: false },
        { id: 'a2', question: 'Phone records show a call received at 9:51 PM. What was said?', answer: '[Visibly shaken.] Someone asked if a journalist was staying here. I said I couldn\'t confirm names. But I said "1404" by accident. I panicked and hung up.', isLie: false, unlocks: null, contradict: true },
        { id: 'a3', question: 'Who was the caller?', answer: 'I don\'t know. They didn\'t identify themselves. Male voice. Confident. Like someone used to being answered.', isLie: false, unlocks: 7, contradict: false },
        { id: 'a4', question: 'You could have warned her.', answer: '[Long pause.] Yes. I could have. I\'ll have to live with that.', isLie: false, unlocks: null, contradict: false },
      ],
    },
  ],
  timeline: [
    { time: '3:00 PM', event: 'Hana Bishara checks into Room 1404 under false name.',                  note: 'Paid cash. No ID shown.', revealed: true, critical: false },
    { time: '9:43 PM', event: 'Hana meets a man at the hotel bar. Two drinks ordered.',                note: null, revealed: true, critical: false },
    { time: '9:51 PM', event: 'Concierge Ahmad receives an inquiry call about "the journalist."',      note: '⚠ He accidentally confirms Room 1404.', revealed: false, critical: true },
    { time: '9:58 PM', event: 'Someone accesses hotel CCTV system from Room 1412 Wi-Fi.',             note: 'Camera 3 (parking east) manually disabled.', revealed: false, critical: true },
    { time: '10:01 PM', event: 'Tarek Nassar\'s keycard opens Utility Closet 14B.',                   note: null, revealed: false, critical: false },
    { time: '10:05 PM', event: 'Elevator records: someone goes up to floor 14.',                       note: null, revealed: true, critical: false },
    { time: '10:06 PM', event: 'Keycard access granted to Room 1404.',                                 note: '🔑 Tarek Nassar\'s card. Hana let him in.', revealed: false, critical: true },
    { time: '10:45 PM', event: 'Stairwell B used to exit floor 14.',                                  note: 'Bypasses all elevator cameras.', revealed: false, critical: false },
    { time: '10:51 PM', event: 'Hotel CCTV system restored.',                                         note: null, revealed: false, critical: false },
    { time: '7:00 AM', event: 'Housekeeping discovers Hana unresponsive in Room 1404.',               note: 'Door double-bolted from inside. Window latched.', revealed: true, critical: false },
  ],
  locationUnlocks: { server_room: [3], room_1412: [4], stairwell: [8], bar: [5], hana_office: [2] },
  timelineUnlocks: { server_room: [3, 4, 8], room_1412: [2, 6], lobby: [1, 5], parking: [3, 7], bar: [1] },
  initialTimeline: [0, 1, 5, 9],
  methods: [
    { id: 'suffocate_room',   text: 'Tarek entered Room 1404 and suffocated Hana while she slept.' },
    { id: 'hired_killer',     text: 'Minister Saber hired an unknown third party to kill her.' },
    { id: 'sister_arranged',  text: 'Rania arranged the murder to claim the inheritance.' },
  ],
  endings: {
    'tarek|suffocate_room': { type: 'correct', stamp: 'CASE CLOSED', title: 'Justice Served', nextCase: true, body: ['Your accusation was <strong>correct.</strong>', 'Tarek Nassar entered Room 1404 using a cloned keycard. Hana knew him — she let her guard down. He suffocated her with a pillow and left via the stairwell, camera disabled.', 'Confronted with keycard logs, the CCTV tampering trace, and his footprint — he confessed. Minister Farouk Saber was arrested 72 hours later.', '— Cairo Homicide Division closes Case № 002.'] },
    'farouk|hired_killer':   { type: 'partial', stamp: 'PARTIALLY CORRECT', title: 'The Architect, Not the Hand', nextCase: true, body: ['Minister Saber gave the order — but <strong>Tarek Nassar carried it out personally.</strong>', 'You named the right network but the wrong actor. The prosecution continued with Tarek as primary defendant.', 'Farouk Saber was eventually charged as an accessory. A near miss, Detective.'] },
    'rania|any':             { type: 'wrong', stamp: 'WRONG SUSPECT', title: 'Grief Compounded', nextCase: false, body: ['Rania Bishara was near the hotel — but <strong>never inside it.</strong>', 'She had motive, but no means, no access, and no knowledge of Hana\'s false name or room.', 'The real killer — Tarek Nassar — walked free. Rania was detained and traumatized unnecessarily.'] },
    'ahmad|any':             { type: 'wrong', stamp: 'WRONG SUSPECT', title: 'Guilt Is Not Murder', nextCase: false, body: ['Ahmad\'s slip gave the killer Hana\'s room number — but <strong>he did not kill her.</strong>', 'His error enabled the murder. He was suspended and charged with negligent disclosure.', 'Tarek Nassar was never arrested. The case went cold.'] },
  },
},

/* ─────────────── CASE 003 ─────────────── */
{
  id: 'case_003',
  number: '003',
  title: 'The Inheritance',
  subtitle: 'HOMICIDE · FAMILY VILLA',
  tagline: 'The old man had three children. Now he has none.',
  victim: {
    name: 'Ibrahim Al-Rashidi',
    age: 78,
    occupation: 'Retired Judge & Land Baron',
    photo: '⚖️',
    story: `Ibrahim Al-Rashidi spent 40 years on the bench, issuing verdicts that shaped Cairo\'s legal landscape. After retirement, he accumulated significant land holdings — valued at over EGP 50 million at his death.\n\nHe had three children: Yasmine (eldest), Sami (middle), and Dalia (youngest). All three had spent years managing pieces of the estate. All three believed they were the rightful heir. Two weeks before his death, Ibrahim summoned his lawyer and changed his will — secretly. No one knew who had been named sole beneficiary.\n\nOn November 8th, 2024, Ibrahim\'s evening tea was laced with a lethal dose of digitalis — a heart medication he was already prescribed. At midnight, his heart stopped. The doctor who arrived first certified natural causes. It was only on the family lawyer\'s insistence that a second autopsy was ordered. The overdose was unmistakable.`,
    cause: 'Digitalis overdose (mimicked cardiac arrest)',
    time: 'Midnight · November 8th, 2024',
    location: 'Al-Rashidi Family Villa, Heliopolis',
  },
  locations: [
    { id: 'study_rashidi',  name: 'Ibrahim\'s Study',  icon: '📜', hint: 'The will is kept here — in theory.',            log: 'Heavy bookshelves, legal tomes. The safe is open — and empty. Someone accessed it before you arrived. A notarized letter from lawyer Hafez Masoud sits on the desk, dated November 1st.' },
    { id: 'kitchen_r',     name: 'Kitchen',            icon: '☕', hint: 'The evening tea was prepared here.',            log: 'The housekeeper Umm Samir prepared the tea at 9:30 PM as usual. She stepped away twice — to answer the door and to take a phone call. Either gap is enough.' },
    { id: 'yasmine_room',  name: 'Yasmine\'s Room',    icon: '💄', hint: 'The eldest daughter. Cool and composed.',       log: 'Yasmine\'s room reveals a phone call log left open on her laptop — a call to lawyer Hafez Masoud two days before the death. Her medication cabinet contains a variety of prescription drugs.' },
    { id: 'sami_workshop', name: 'Sami\'s Workshop',   icon: '🔧', hint: 'The middle son. Mechanical, private.',          log: 'Sami\'s workshop. Among the clutter: a mortar and pestle with faint white powder residue. Forensics later confirmed the compound matches digitalis.', },
    { id: 'garden_r',      name: 'Garden',             icon: '🌳', hint: 'Where Dalia claims she was.',                   log: 'Garden is undisturbed. But the security light near the east gate did not trigger — the motion sensor was taped over. This was premeditated.' },
    { id: 'lawyers_office',name: 'Lawyer\'s Office',   icon: '🏛', hint: 'Hafez Masoud holds the sealed will.',           log: 'Hafez Masoud opens the sealed envelope. Ibrahim\'s final will names Dalia Al-Rashidi as sole beneficiary — a complete reversal of his previous will, which split the estate three ways.' },
    { id: 'pharmacy',      name: 'Local Pharmacy',     icon: '💊', hint: 'Ibrahim\'s medications were dispensed here.',   log: 'Pharmacy records show Ibrahim\'s digitalis prescription: one 0.25mg tablet per day. Toxicology found 12x the therapeutic dose in his blood. Someone sourced extra tablets.' },
    { id: 'safe_room',     name: 'Safe Room',          icon: '🔒', hint: 'The household safe.',                           log: 'Safe was opened at 11:15 PM — after Ibrahim died. The access code was entered correctly on the first try. Only Ibrahim and one other person knew that code: his eldest daughter Yasmine.' },
  ],
  evidence: [
    { id: 1, name: 'Toxicology (Ibrahim)',    icon: '📋', location: 'Forensic Lab',    details: 'Digitalis blood level: 12x therapeutic dose. Time of ingestion: estimated 9:30–10:00 PM. Cardiac arrest followed approximately 2 hours later. This was not accidental.', tags: ['FORENSIC', 'CRITICAL', 'MEDICAL'], locked: false, links: ['Kitchen', 'Sami'] },
    { id: 2, name: 'Final Will (Sealed)',      icon: '📜', location: "Lawyer's Office", details: 'Dated November 1st, 2024. Sole beneficiary: Dalia Al-Rashidi. Previous will split estate three ways. Change was made without informing Yasmine or Sami. Dalia claims she knew nothing of the change.', tags: ['LEGAL', 'MOTIVE', 'CRITICAL'], locked: false, links: ['Dalia Al-Rashidi', "Lawyer's Office"] },
    { id: 3, name: 'Mortar & Pestle Residue', icon: '🔬', location: "Sami's Workshop", details: 'White powder residue. Forensic analysis: digitalis compound. Consistent with grinding prescription tablets. Sami claims it was used for a herbal remedy — but no herbals are stored in the workshop.', tags: ['PHYSICAL', 'CRITICAL', 'MURDER WEAPON'], locked: true, links: ['Sami Al-Rashidi'] },
    { id: 4, name: 'Safe Access Log',          icon: '🔒', location: 'Safe Room',       details: 'Safe opened at 11:15 PM, November 8th. Code entered correctly. Security system logs the entry. Only two people knew the code: Ibrahim (deceased) and Yasmine Al-Rashidi.', tags: ['DIGITAL', 'KEY EVIDENCE'], locked: true, links: ['Yasmine Al-Rashidi'] },
    { id: 5, name: 'Phone Call Log (Yasmine)', icon: '📱', location: "Yasmine's Room",  details: 'Call to Hafez Masoud (lawyer) at 2:30 PM, November 6th. Duration: 22 minutes. Yasmine claims she called to "check on the estate paperwork." The lawyer confirms she asked specifically who had been named beneficiary.', tags: ['DIGITAL', 'MOTIVE'], locked: false, links: ['Yasmine Al-Rashidi'] },
    { id: 6, name: 'Pharmacy Purchase Record', icon: '💊', location: 'Local Pharmacy',  details: 'On November 5th, three days before the death, an additional 30-tablet digitalis prescription was filled — against Ibrahim\'s name but picked up by someone else. Pharmacist\'s description: "Middle-aged man, glasses."', tags: ['PHYSICAL', 'PREMEDITATION'], locked: true, links: ['Sami Al-Rashidi'] },
    { id: 7, name: 'Housekeeper Statement',    icon: '📝', location: 'Interview Room',  details: '"Mr. Sami came to the kitchen at 9:40 PM while the tea was steeping. He said he was looking for sugar. He was there less than a minute." The tea was prepared without sugar — Ibrahim was diabetic.', tags: ['TESTIMONY', 'CRITICAL'], locked: true, links: ['Sami Al-Rashidi'] },
    { id: 8, name: 'Motion Sensor Tape',       icon: '📸', location: 'Garden',          details: 'A strip of electrical tape was found covering the east gate motion sensor. Fresh adhesive — applied recently. Dalia claims she was in the garden. If the sensor was taped, she either wasn\'t there — or taped it herself.', tags: ['PHYSICAL', 'PREMEDITATION'], locked: true, links: ['Dalia Al-Rashidi'] },
  ],
  suspects: [
    {
      id: 'yasmine', name: 'Yasmine Al-Rashidi', role: 'Eldest Daughter', icon: '👩‍💼',
      background: 'Lawyer by training. Managed her father\'s legal affairs for 15 years. Expected to inherit.',
      motive: 'Discovered she was excluded from the new will. Accessed the safe after death.',
      alibi: 'Claims she was reading in her room from 9 PM until the alarm was raised.',
      contradiction: 'Safe access log proves she opened it at 11:15 PM — she lied about knowing the code.',
      status: 'suspicious',
      questions: [
        { id: 'ys1', question: 'Where were you between 9 and midnight?', answer: 'In my room. Reading. I heard nothing until the housekeeper screamed.', isLie: false, unlocks: null, contradict: false },
        { id: 'ys2', question: 'You called your father\'s lawyer two days before his death.', answer: 'I manage his legal affairs. It was routine.', isLie: true, unlocks: 5, contradict: false },
        { id: 'ys3', question: 'The safe was opened at 11:15 PM. Only you knew the code.', answer: '[Stiffens.] Father may have told others. I didn\'t open it that night.', isLie: true, unlocks: 4, contradict: true },
        { id: 'ys4', question: 'What were you looking for in the safe?', answer: '[Long pause.] The will. I needed to know. I didn\'t kill him. I just needed to know what he\'d done.', isLie: false, unlocks: 2, contradict: false },
      ],
    },
    {
      id: 'sami', name: 'Sami Al-Rashidi', role: 'Middle Son', icon: '👨‍🔧',
      background: 'Engineer. Quietly managed the physical estate properties. Felt overlooked by his father.',
      motive: 'Fear of being disinherited. Purchased extra digitalis tablets 3 days before the death.',
      alibi: 'Claims he was in his workshop from 9 PM until midnight.',
      contradiction: 'Housekeeper saw him in the kitchen at 9:40 PM. Mortar and pestle found with digitalis residue.',
      status: 'suspicious',
      questions: [
        { id: 'sm1', question: 'Were you in your workshop all evening?', answer: 'Yes. I had repairs to do. I didn\'t come out until I heard the commotion.', isLie: true, unlocks: null, contradict: false },
        { id: 'sm2', question: 'The housekeeper saw you in the kitchen at 9:40 PM.', answer: 'I needed sugar. I forgot Father didn\'t use it. I left immediately.', isLie: true, unlocks: 7, contradict: true },
        { id: 'sm3', question: 'We found digitalis residue in your mortar and pestle.', answer: '[Silence.] That was for a herbal preparation. My own.', isLie: true, unlocks: 3, contradict: false },
        { id: 'sm4', question: 'A pharmacist matching your description filled a digitalis prescription three days ago.', answer: '[Stands.] I want a lawyer. Now.', isLie: false, unlocks: 6, contradict: false },
      ],
    },
    {
      id: 'dalia', name: 'Dalia Al-Rashidi', role: 'Youngest Daughter', icon: '👧',
      background: 'Artist. The quietest of the three. Claimed to have the closest relationship with Ibrahim.',
      motive: 'Named sole heir — but claims she didn\'t know. If she did know, her motive flips.',
      alibi: 'Claims she was in the garden from 9 PM reading by the fountain.',
      contradiction: 'East gate motion sensor was taped over — either she wasn\'t there, or she taped it.',
      status: 'suspicious',
      questions: [
        { id: 'd1', question: 'Were you in the garden all evening?', answer: 'Yes. I find the garden peaceful. I read there most nights.', isLie: false, unlocks: null, contradict: false },
        { id: 'd2', question: 'Did you know you were the sole beneficiary?', answer: 'I had no idea. Father never discussed it with me. I\'m as shocked as everyone.', isLie: false, unlocks: 2, contradict: false },
        { id: 'd3', question: 'The east gate motion sensor was taped over.', answer: 'I didn\'t tape anything. I never go near that gate. Someone else was in the garden.', isLie: false, unlocks: 8, contradict: true },
        { id: 'd4', question: 'Did you see or hear anything suspicious that night?', answer: 'I heard footsteps near the kitchen at one point. And a clink — like glass on ceramic. I thought it was Umm Samir.', isLie: false, unlocks: 7, contradict: false },
      ],
    },
    {
      id: 'hafez', name: 'Hafez Masoud', role: 'Family Lawyer', icon: '⚖️',
      background: 'Ibrahim\'s trusted lawyer for 30 years. Drafted every version of the will.',
      motive: 'None apparent — but he knew about the will change and told no one.',
      alibi: 'Was at his home office until 11 PM reviewing documents.',
      contradiction: 'He received a call from Yasmine on November 6th asking about the beneficiary. He claims he said nothing — but the call lasted 22 minutes.',
      status: 'clean',
      questions: [
        { id: 'hf1', question: 'Did you tell Yasmine who was named in the new will?', answer: 'I am bound by attorney-client privilege. I revealed nothing.', isLie: true, unlocks: null, contradict: false },
        { id: 'hf2', question: 'The call lasted 22 minutes. That\'s a long nothing.', answer: '[Measured.] I confirmed only that a change had been made. I did not name the beneficiary.', isLie: false, unlocks: 5, contradict: true },
        { id: 'hf3', question: 'Why didn\'t you call police when the safe was accessed after death?', answer: 'I didn\'t know it had been accessed. I was home.', isLie: false, unlocks: null, contradict: false },
        { id: 'hf4', question: 'Who else knew a will change had been made?', answer: 'Yasmine knew a change had occurred. The contents — only Ibrahim and I knew.', isLie: false, unlocks: 4, contradict: false },
      ],
    },
  ],
  timeline: [
    { time: '9:30 PM', event: 'Housekeeper Umm Samir prepares Ibrahim\'s evening tea.',                note: 'Stepped away twice during preparation.', revealed: true, critical: false },
    { time: '9:40 PM', event: 'Sami observed in kitchen while tea is steeping.',                       note: '⚠ He claims he was in his workshop.', revealed: false, critical: true },
    { time: '10:00 PM', event: 'Ibrahim drinks his tea. Retires to his bedroom.',                      note: null, revealed: true, critical: false },
    { time: '10:15 PM', event: 'Yasmine seen in the hallway near the kitchen.',                        note: null, revealed: false, critical: false },
    { time: '11:00 PM', event: 'Ibrahim\'s heart stops. Digitalis overdose takes effect.',             note: '🔑 Death occurs.', revealed: false, critical: true },
    { time: '11:10 PM', event: 'Housekeeper discovers Ibrahim unresponsive.',                          note: null, revealed: true, critical: false },
    { time: '11:15 PM', event: 'Household safe accessed — code entered correctly.',                    note: '🔑 Only Yasmine knew this code.', revealed: false, critical: true },
    { time: '11:30 PM', event: 'Family doctor arrives, certifies apparent cardiac arrest.',             note: 'No foul play suspected at this stage.', revealed: true, critical: false },
    { time: 'NEXT DAY', event: 'Family lawyer demands second autopsy. Overdose confirmed.',            note: 'Investigation opened.', revealed: true, critical: false },
  ],
  locationUnlocks: { sami_workshop: [3], safe_room: [4], pharmacy: [6], garden_r: [8] },
  timelineUnlocks: { kitchen_r: [1, 2], sami_workshop: [2, 3], safe_room: [6], yasmine_room: [3, 4], lawyers_office: [1] },
  initialTimeline: [0, 2, 5, 7, 8],
  methods: [
    { id: 'sami_tea',     text: 'Sami ground up digitalis tablets and added them to Ibrahim\'s tea.' },
    { id: 'yasmine_tea',  text: 'Yasmine poisoned the tea after learning she was excluded from the will.' },
    { id: 'dalia_pills',  text: 'Dalia secretly obtained extra tablets and administered them at dinner.' },
  ],
  endings: {
    'sami|sami_tea':     { type: 'correct', stamp: 'CASE CLOSED', title: 'Justice Served', nextCase: true, body: ['Your accusation was <strong>correct.</strong>', 'Sami Al-Rashidi ground 30 digitalis tablets over several days, then introduced the compound into his father\'s tea at 9:40 PM while the housekeeper was away.', 'He did not know who the new will named. He gambled — and lost his father\'s estate, his freedom, and everything else.', '— Cairo Homicide Division closes Case № 003.'] },
    'yasmine|yasmine_tea':{ type: 'wrong', stamp: 'WRONG SUSPECT', title: 'Grief Without Murder', nextCase: false, body: ['Yasmine accessed the safe and lied — but <strong>she did not poison the tea.</strong>', 'She was in her room at the time of poisoning. The safe access was theft of information, not murder.', 'Sami Al-Rashidi was the killer. Yasmine was charged with evidence tampering.'] },
    'dalia|dalia_pills':  { type: 'wrong', stamp: 'WRONG SUSPECT', title: 'The Innocent Heir', nextCase: false, body: ['Dalia was in the garden — confirmed by a second witness (a neighbor who heard her humming).', 'She did not tape the sensor — Sami did, hoping to frame her.', 'Dalia was exonerated. She inherited nothing she wanted — only grief.'] },
    'hafez|any':          { type: 'wrong', stamp: 'WRONG SUSPECT', title: 'Wrong Verdict', nextCase: false, body: ['Hafez Masoud disclosed partial information to Yasmine — a professional breach.', 'But he did not administer the poison. He had no access to the kitchen and left his office at 11 PM.', 'He was disbarred. Sami Al-Rashidi walked free.'] },
  },
},

/* ─────────────── CASE 004 ─────────────── */
{
  id: 'case_004',
  number: '004',
  title: 'The Bridge',
  subtitle: 'HOMICIDE · STAGED SUICIDE',
  tagline: 'They called it a jump. His hands tell a different story.',
  victim: {
    name: 'Adel Mansour',
    age: 45,
    occupation: 'Forensic Accountant',
    photo: '🔢',
    story: `Adel Mansour was meticulous to the point of obsession. Every receipt, every transfer, every discrepancy — nothing escaped him. For six years, he worked as chief auditor for Pyramid Capital, one of Cairo\'s largest investment funds.\n\nOn the night of December 17th, 2024, Adel Mansour fell from the 6th Street Bridge over the Nile. Police initially ruled it a suicide — he had been on antidepressants, and a note was found in his apartment. But the forensic examiner noticed: the bruising on his wrists. The note was typed, not handwritten. And Adel had just submitted a whistleblower complaint to regulators — 48 hours before his death.\n\nSomeone needed to silence him before the regulators could act.`,
    cause: 'Blunt force / fall from bridge (staged suicide)',
    time: '2:15 AM · December 17th, 2024',
    location: '6th Street Bridge, Cairo',
  },
  locations: [
    { id: 'adel_apartment', name: "Adel's Apartment",   icon: '🏠', hint: 'The typed note was found here.',               log: 'The apartment is spotless — unusually so. The laptop is missing. A single typed note on the desk: "I cannot continue." But Adel had a handwriting journal left open to that morning\'s entry — upbeat, planning a trip to Alexandria.' },
    { id: 'bridge',         name: '6th Street Bridge',  icon: '🌉', hint: 'The scene. Forensics found something.',        log: 'Forensics found skin cells on the bridge railing — not matching Adel. Scuff marks on his shoes are on the toes, not the heels — consistent with being pushed, not jumping.' },
    { id: 'pyramid_hq',     name: 'Pyramid Capital HQ', icon: '💹', hint: 'Where Adel worked. Someone knew his files.',   log: 'Adel\'s desk was cleared — without authorization — the morning after his death. His digital files were accessed at 3:11 AM the night he died. The login: his own credentials. He was already dead by then.' },
    { id: 'regulator_office',name: 'Regulator Office',  icon: '📑', hint: 'He filed a complaint here.',                  log: 'Adel\'s whistleblower complaint: EGP 200M in unauthorized fund transfers routed through shell companies. Submitted 48 hours before his death. Three names flagged: CEO Karima Attia, CFO Wael Deif, Board Chair Hisham Farag.' },
    { id: 'cctv_review',    name: 'Traffic Camera Unit', icon: '📷', hint: 'Footage from near the bridge.',              log: 'Camera at the Corniche intersection (300m from bridge) captured Adel\'s car — and a second vehicle following it from his apartment building. License plate visible on second car.' },
    { id: 'wael_office',    name: "Wael's Office",       icon: '💼', hint: 'The CFO. He handled the transfers.',         log: 'Wael Deif\'s desk drawer: a burner phone. Sim card removed. Last call made at 1:47 AM on December 17th — the night Adel died. Duration: 4 minutes.' },
    { id: 'car_registry',   name: 'Vehicle Registry',    icon: '🚗', hint: 'The second car\'s plate.',                   log: 'Plate registered to: Ramzy Hamed. Security contractor. No criminal record — but his company is Pyramid Capital\'s primary security vendor since 2021.' },
    { id: 'pharmacy2',      name: 'Adel\'s Doctor',      icon: '🏥', hint: 'His antidepressant prescription.',          log: "Doctor confirms: Adel's prescription was reviewed one week ago. He was showing significant improvement — 'no clinical indication of suicidal ideation.' The prescription was used to build a false narrative." },
  ],
  evidence: [
    { id: 1, name: 'Forensic Wrist Report',    icon: '🩺', location: 'Bridge',            details: 'Bruising on both wrists: linear, bilateral, consistent with restraint. Not consistent with a fall or grip on a railing. Someone held him.', tags: ['FORENSIC', 'CRITICAL', 'PHYSICAL'], locked: false, links: ['Ramzy Hamed'] },
    { id: 2, name: 'Typed Suicide Note',        icon: '📄', location: "Adel's Apartment",  details: 'Times New Roman, 12pt. Printed. No fingerprints except Adel\'s — who was apparently wearing gloves when he printed a note about ending his life. Language analysis: 4th-grade reading level. Adel\'s journal: graduate-level vocabulary.', tags: ['DOCUMENT', 'FABRICATION', 'CRITICAL'], locked: false, links: ["Adel's Apartment"] },
    { id: 3, name: 'Whistleblower Filing',      icon: '📑', location: 'Regulator Office',  details: 'EGP 200M diverted through 14 shell companies. Karima Attia (CEO), Wael Deif (CFO), and Hisham Farag (Board Chair) named as architects. Filing reference: WHB/2024/1217. Submitted 48 hours before death.', tags: ['LEGAL', 'MOTIVE', 'CRITICAL'], locked: false, links: ['Pyramid Capital', 'Karima Attia', 'Wael Deif'] },
    { id: 4, name: 'Bridge Skin Cells (DNA)',   icon: '🧬', location: 'Bridge',            details: 'Non-victim epithelial cells on the east railing. DNA profile run: male, no match in national database. Submitted for comparison against new suspects.', tags: ['FORENSIC', 'DNA', 'CRITICAL'], locked: true, links: ['Ramzy Hamed'] },
    { id: 5, name: 'Traffic Camera Footage',    icon: '📹', location: 'Traffic Camera Unit', details: 'Adel\'s car leaves his building at 1:52 AM. A second car (white SUV) exits 40 seconds later. Both proceed toward 6th Street Bridge. Second car does not continue past the bridge.', tags: ['VIDEO', 'KEY EVIDENCE'], locked: true, links: ['Ramzy Hamed'] },
    { id: 6, name: 'Burner Phone (Wael)',       icon: '📱', location: "Wael's Office",     details: 'SIM card removed. Last outgoing call: 1:47 AM, December 17th. Tower data: placed near Pyramid Capital HQ. Receiving tower: Corniche waterfront — 400m from the bridge.', tags: ['DIGITAL', 'COORDINATION', 'CRITICAL'], locked: true, links: ['Wael Deif', 'Ramzy Hamed'] },
    { id: 7, name: 'Security Contractor File',  icon: '📂', location: 'Vehicle Registry',  details: 'Ramzy Hamed: security contractor. His firm has held Pyramid Capital\'s security contract since 2021 — worth EGP 3M annually. His DNA was submitted for voluntary comparison (refused). That refusal is noted.', tags: ['BACKGROUND', 'FINANCIAL TIE'], locked: true, links: ['Ramzy Hamed', 'Wael Deif'] },
    { id: 8, name: 'File Access Log (3:11 AM)', icon: '💻', location: 'Pyramid Capital HQ', details: 'Adel\'s credentials used to access and delete his audit files at 3:11 AM — 55 minutes after he died. IP address traced to Pyramid Capital\'s internal network. Someone inside the building used his saved login.', tags: ['DIGITAL', 'COVER-UP', 'CRITICAL'], locked: true, links: ['Wael Deif', 'Karima Attia'] },
  ],
  suspects: [
    {
      id: 'wael', name: 'Wael Deif', role: 'CFO, Pyramid Capital', icon: '💰',
      background: 'Architect of the shell company transfers. Directly named in Adel\'s complaint.',
      motive: 'Adel\'s filing would send him to prison. He had 48 hours to stop it.',
      alibi: 'Claims he was at home from 11 PM, in bed by midnight.',
      contradiction: 'Burner phone places him active at 1:47 AM. File access log shows internal network access at 3:11 AM.',
      status: 'suspicious',
      questions: [
        { id: 'w1', question: 'Where were you on the night of December 17th?', answer: 'Home. Asleep by midnight. Ask my wife.', isLie: true, unlocks: null, contradict: false },
        { id: 'w2', question: 'We found a burner phone in your desk. A call was made at 1:47 AM.', answer: '[Pause.] That phone belongs to a colleague. I store items for people.', isLie: true, unlocks: 6, contradict: true },
        { id: 'w3', question: 'Adel\'s files were accessed at 3:11 AM from inside headquarters.', answer: 'I don\'t control when IT runs their maintenance routines.', isLie: true, unlocks: 8, contradict: false },
        { id: 'w4', question: 'Adel\'s whistleblower complaint names you personally.', answer: 'Adel misunderstood standard financial structures. It was a mistake — not a crime.', isLie: true, unlocks: 3, contradict: false },
        { id: 'w5', question: 'Did you hire Ramzy Hamed to kill Adel?', answer: '[Very long pause.] I want immunity before I say anything else.', isLie: false, unlocks: 7, contradict: false },
      ],
    },
    {
      id: 'karima', name: 'Karima Attia', role: 'CEO, Pyramid Capital', icon: '👩‍💼',
      background: 'Named in the complaint. Charismatic, politically connected, publicly beyond reproach.',
      motive: 'The complaint would trigger a regulatory shutdown and criminal investigation.',
      alibi: 'Was at a charity gala until 1 AM. 40 witnesses.',
      contradiction: 'Her alibi holds for the direct act — but she is the most powerful suspect.',
      status: 'suspicious',
      questions: [
        { id: 'k1', question: 'Were you aware of Adel\'s complaint before his death?', answer: 'Completely blindsided. He never raised concerns with me directly.', isLie: true, unlocks: null, contradict: false },
        { id: 'k2', question: 'You\'re named in a complaint alleging EGP 200M in fraud.', answer: 'I am aware of the document. My legal team is reviewing it. These are complex transactions.', isLie: false, unlocks: 3, contradict: false },
        { id: 'k3', question: 'Did you order Adel\'s files deleted?', answer: 'I did not. But someone may have acted to protect the company without my knowledge.', isLie: true, unlocks: 8, contradict: false },
        { id: 'k4', question: 'Did you know Wael was running a burner phone operation?', answer: '[Long silence.] I run a company, not a surveillance network.', isLie: false, unlocks: 6, contradict: false },
      ],
    },
    {
      id: 'ramzy', name: 'Ramzy Hamed', role: 'Security Contractor', icon: '🔒',
      background: 'Former military. Runs Pyramid Capital\'s security. No criminal record — very careful.',
      motive: 'Paid. His entire livelihood depends on his Pyramid Capital contract.',
      alibi: 'Claims he was doing a security round at a client site in 6th of October City.',
      contradiction: 'His car was on the Corniche at 1:52 AM. DNA on the bridge railing.',
      status: 'clean',
      questions: [
        { id: 'rm1', question: 'Where were you at 2 AM on December 17th?', answer: 'Security patrol. 6th of October. I have a client log.', isLie: true, unlocks: null, contradict: false },
        { id: 'rm2', question: 'Traffic cameras show your SUV following Adel\'s car toward the bridge.', answer: '[Controlled.] Coincidence. The Corniche is a common route.', isLie: true, unlocks: 5, contradict: true },
        { id: 'rm3', question: 'We recovered skin cells from the bridge railing. We\'d like your DNA.', answer: 'I refuse. I\'ll speak to my lawyer.', isLie: false, unlocks: 4, contradict: false },
        { id: 'rm4', question: 'Wael Deif called a number near the bridge at 1:47 AM. Was that you?', answer: 'I don\'t know Wael Deif personally.', isLie: true, unlocks: 6, contradict: false },
        { id: 'rm5', question: 'Adel\'s wrists show restraint marks. Someone held him over the railing.', answer: '[Very long pause. Stares at the table.] I want immunity too.', isLie: false, unlocks: 1, contradict: false },
      ],
    },
    {
      id: 'hisham', name: 'Hisham Farag', role: 'Board Chair', icon: '🎩',
      background: 'Elderly, politically connected. Named third in the complaint. Keeps his distance.',
      motive: 'Complaint would expose his role in approving the fraudulent transfers.',
      alibi: 'Was at his country estate in Alexandria — 200km away.',
      contradiction: 'His alibi is solid — he ordered the scheme, but gave no direct order to kill.',
      status: 'suspicious',
      questions: [
        { id: 'hs1', question: 'Did you know about the fraudulent transfers?', answer: 'I approve budgets at a high level. I don\'t oversee individual transactions.', isLie: true, unlocks: null, contradict: false },
        { id: 'hs2', question: 'Your name is in a formal whistleblower complaint.', answer: 'I\'m aware. My lawyers call it baseless. The man was clearly disturbed.', isLie: false, unlocks: 3, contradict: false },
        { id: 'hs3', question: 'Did you discuss Adel with Wael Deif before the death?', answer: 'We may have discussed the audit situation professionally. Nothing more.', isLie: true, unlocks: null, contradict: false },
        { id: 'hs4', question: 'Did you direct anyone to stop Adel\'s complaint?', answer: 'I\'m an 70-year-old board chairman, Detective. I don\'t arrange these things.', isLie: true, unlocks: null, contradict: false },
      ],
    },
  ],
  timeline: [
    { time: '48 HRS BEFORE', event: 'Adel submits whistleblower complaint to regulators.',            note: 'Three names flagged.', revealed: true, critical: false },
    { time: '1:47 AM',  event: 'Wael\'s burner phone makes a 4-minute call near Corniche.',           note: '⚠ Adel still alive at this point.', revealed: false, critical: true },
    { time: '1:52 AM',  event: 'Adel\'s car exits his building. Ramzy\'s SUV follows 40 seconds later.', note: null, revealed: false, critical: true },
    { time: '2:10 AM',  event: 'Both vehicles arrive near 6th Street Bridge.',                        note: null, revealed: false, critical: false },
    { time: '2:15 AM',  event: 'Adel Mansour goes over the bridge railing.',                          note: '🔑 Restraint marks indicate he was held.', revealed: false, critical: true },
    { time: '2:20 AM',  event: 'Ramzy\'s SUV departs the area.',                                      note: null, revealed: false, critical: false },
    { time: '3:11 AM',  event: 'Adel\'s office credentials used to delete audit files.',              note: '🔑 From inside Pyramid Capital HQ.', revealed: false, critical: true },
    { time: '6:00 AM',  event: 'Body found by a fisherman below 6th Street Bridge.',                  note: null, revealed: true, critical: false },
    { time: '9:00 AM',  event: 'Initial police report: apparent suicide.',                            note: 'Typed note found at apartment.', revealed: true, critical: false },
    { time: 'NEXT DAY', event: 'Forensic examiner flags wrist restraint marks. Homicide investigation opened.', note: null, revealed: true, critical: false },
  ],
  locationUnlocks: { bridge: [4], wael_office: [6], car_registry: [5, 7], pyramid_hq: [8] },
  timelineUnlocks: { bridge: [2, 4], wael_office: [1, 5], car_registry: [3, 5], pyramid_hq: [6], regulator_office: [0] },
  initialTimeline: [0, 7, 8, 9],
  methods: [
    { id: 'ramzy_bridge',  text: 'Ramzy Hamed physically threw Adel off the bridge on Wael\'s orders.' },
    { id: 'wael_himself',  text: 'Wael Deif personally carried out the murder.' },
    { id: 'karima_order',  text: 'Karima Attia coordinated the entire operation from the charity gala.' },
  ],
  endings: {
    'ramzy|ramzy_bridge':  { type: 'correct', stamp: 'CASE CLOSED', title: 'Justice Served', nextCase: true, body: ['Your accusation was <strong>correct.</strong>', 'Ramzy Hamed followed Adel to the bridge. Wael Deif\'s call at 1:47 AM gave the order. Ramzy restrained Adel and threw him over the railing, then drove away.', 'Wael Deif accepted a plea deal and testified. Ramzy was convicted of first-degree murder. Pyramid Capital was dismantled.', '— Cairo Homicide Division closes Case № 004.'] },
    'wael|ramzy_bridge':   { type: 'partial', stamp: 'PARTIALLY CORRECT', title: 'Close — But the Wrong Hand', nextCase: true, body: ['Wael Deif gave the order — but <strong>Ramzy Hamed carried it out physically.</strong>', 'You named the right network but the wrong actor at the bridge.', 'Wael was eventually convicted as organizer. A near miss, Detective.'] },
    'karima|karima_order': { type: 'wrong', stamp: 'WRONG SUSPECT', title: 'Protected by Distance', nextCase: false, body: ['Karima was at a charity gala until 1 AM — confirmed by 40 witnesses.', 'She benefited from the scheme but gave no direct order to kill.', 'Wael Deif and Ramzy Hamed were the actors. Karima was charged separately for the fraud.'] },
    'hisham|any':          { type: 'wrong', stamp: 'WRONG SUSPECT', title: 'Too Far Away', nextCase: false, body: ['Hisham Farag was 200km away in Alexandria.', 'He enabled the fraud — but Wael Deif arranged the killing without his knowledge.', 'Ramzy Hamed walked free. Hisham was charged only for financial crimes.'] },
  },
},

/* ─────────────── CASE 005 ─────────────── */
{
  id: 'case_005',
  number: '005',
  title: 'The Last Exhibit',
  subtitle: 'HOMICIDE · MUSEUM GALA',
  tagline: 'Art. Poison. Ambition. The most watched room in Cairo.',
  victim: {
    name: 'Celine Morcos',
    age: 41,
    occupation: 'Art Gallery Owner & Dealer',
    photo: '🎨',
    story: `Celine Morcos was the art world\'s most controversial figure. She had an eye for talent, a gift for forgery detection — and allegedly, a talent for forgery herself. She had made millions selling rare pieces whose provenance was, at minimum, disputed.\n\nOn January 22nd, 2025, the Cairo Museum of Modern Art held its annual gala — 200 guests, champagne, and Celine\'s latest acquisition on display. By 10 PM, Celine was dead in the museum\'s private archive room, her champagne glass half-empty beside her.\n\nThe toxicology screen found cyanide. Fast-acting. Odorless in champagne. The archive room was accessible to only six people that evening — each with a motive Celine had personally created. The killer was in that building. They never left without smiling.`,
    cause: 'Cyanide poisoning (introduced into champagne)',
    time: '10:00 PM · January 22nd, 2025',
    location: 'Cairo Museum of Modern Art — Annual Gala',
  },
  locations: [
    { id: 'archive_room',   name: 'Archive Room',      icon: '🗄', hint: 'Where Celine was found.',                      log: 'Champagne glass beside her. Archive shelves disturbed — someone was searching files. A folder labeled "Provenance Disputes 2019–2024" is missing.' },
    { id: 'main_hall',      name: 'Main Hall',         icon: '🖼', hint: 'The gala floor. 200 witnesses — none helpful.', log: 'Catering staff confirm: the champagne was poured from a shared bottle at the bar. But Celine\'s personal flute was a distinctive gold-rimmed glass — she always brought her own.' },
    { id: 'bar_gala',       name: 'Gala Bar',          icon: '🍾', hint: 'Champagne prepared and served here.',           log: 'Barman remembers: Celine\'s gold flute was set aside privately at 8:30 PM. She didn\'t pick it up until 9:45 PM. The 75-minute window. Anyone near that bar could have poisoned it.' },
    { id: 'archive_access', name: 'Archive Access Log', icon: '🔑', hint: 'Electronic key log for the archive room.',    log: 'Archive room accessed five times that evening: 6:30 PM (Celine), 8:15 PM (unknown RFID), 8:50 PM (Museum Director Sana), 9:45 PM (Celine again), 10:05 PM (security guard responding to alarm).' },
    { id: 'artist_studio',  name: 'Guest Artist Room',  icon: '🖌', hint: 'The featured artist had private access.',     log: 'Artist Bassem Khalil\'s private room. He was given RFID access for setup. His waste bin: three crumpled printed documents — partial forgery authentication reports with Celine\'s letterhead.' },
    { id: 'coat_check',     name: 'Coat Check',        icon: '🧥', hint: 'Something was left here.',                    log: 'A small glass vial — empty — found behind the coat check counter. Lab results: potassium cyanide. Gloves found nearby. One partial fingerprint on the inside of a glove — not in database.' },
    { id: 'cctv_gala',      name: 'Museum CCTV Office', icon: '📹', hint: 'The gala was monitored.',                    log: 'Camera 6 (near archive entrance) shows: at 8:13 PM, a figure in a white jacket approaches the archive room, uses an RFID card, and enters. The face is partially turned. White jacket: worn that night by one person.' },
    { id: 'celine_office',  name: 'Celine\'s Gallery Office', icon: '🏛', hint: 'Her personal records.',              log: 'Celine\'s private files: three ongoing disputes with artist Bassem Khalil (forgery accusations), one civil lawsuit from collector Nour Saad, and a criminal referral from Interpol regarding a piece sold to a Belgian museum.' },
  ],
  evidence: [
    { id: 1, name: 'Cyanide Vial (Coat Check)', icon: '🧪', location: 'Coat Check',      details: 'Empty potassium cyanide vial. 5ml. One glove, partial print — not in database. Cyanide is a controlled substance: obtainable from photographic processing, certain lab supplies, or mining chemicals.', tags: ['PHYSICAL', 'MURDER WEAPON', 'CRITICAL'], locked: false, links: ['Coat Check'] },
    { id: 2, name: 'Toxicology (Celine)',        icon: '📋', location: 'Forensic Lab',    details: 'Cyanide confirmed. Introduced via champagne — the gold-rimmed flute. Rapid onset: 5–10 minutes. Celine died alone in the archive room, likely unaware until it was too late.', tags: ['FORENSIC', 'CRITICAL'], locked: false, links: ['Gala Bar'] },
    { id: 3, name: 'RFID Archive Log',           icon: '🔑', location: 'Archive Access Log', details: 'Five entries. The 8:15 PM entry: RFID card registered to "Technical Access — Bassem Khalil." He was given a master pass for setup. He used it to enter the archive alone — 25 minutes before Celine\'s flute was poisoned.', tags: ['DIGITAL', 'CRITICAL', 'ACCESS'], locked: true, links: ['Bassem Khalil'] },
    { id: 4, name: 'CCTV Frame (8:13 PM)',       icon: '📹', location: 'Museum CCTV Office', details: 'White jacket. Male, late 30s. Bassem Khalil wore a white jacket that evening — verified by multiple witnesses. His back is to the camera but shoulder bag visible. Matches his studio bag.', tags: ['VIDEO', 'IDENTIFICATION'], locked: true, links: ['Bassem Khalil'] },
    { id: 5, name: 'Forgery Reports (Crumpled)', icon: '📄', location: 'Guest Artist Room', details: 'Three documents on Celine\'s letterhead: authentication certificates for three pieces — with slight alterations. Bassem Khalil was likely forging authentication documents to rebut Celine\'s accusations against him.', tags: ['DOCUMENT', 'MOTIVE', 'FORGERY'], locked: true, links: ['Bassem Khalil', 'Celine Morcos'] },
    { id: 6, name: 'Interpol Referral',          icon: '🌍', location: "Celine's Gallery Office", details: 'A piece sold by Bassem Khalil via Celine\'s gallery to a Belgian museum has been flagged as a forgery. Celine\'s name is on the authentication certificate. If Interpol proceeds, both face charges — but only Celine signed.', tags: ['LEGAL', 'MOTIVE', 'SHARED RISK'], locked: false, links: ['Bassem Khalil', 'Celine Morcos'] },
    { id: 7, name: 'Collector\'s Lawsuit',       icon: '⚖️', location: "Celine's Gallery Office", details: 'Nour Saad (collector) filed civil suit: EGP 2.8M for a painting sold as original, now confirmed as forged. Celine had agreed to settle — but quietly planned to implicate Bassem as the forger, exposing him alone.', tags: ['LEGAL', 'MOTIVE', 'BETRAYAL'], locked: false, links: ['Bassem Khalil'] },
    { id: 8, name: 'Barman Statement',           icon: '📝', location: 'Gala Bar',          details: '"A man in a white jacket leaned over the bar at around 9:10 PM. He asked about a gold-rimmed glass specifically — saying the guest had asked him to check on it. I pointed it out. He was near it for about 30 seconds."', tags: ['TESTIMONY', 'CRITICAL', 'ACCESS TO GLASS'], locked: true, links: ['Bassem Khalil'] },
  ],
  suspects: [
    {
      id: 'bassem', name: 'Bassem Khalil', role: 'Featured Artist', icon: '🎨',
      background: 'Critically acclaimed — but the acclaim was partly built on work Celine helped launder as legitimate.',
      motive: 'Celine was about to expose him as the sole forger to escape the Interpol investigation — ending his career and freedom.',
      alibi: 'Claims he was in the main hall networking with guests from 8 PM to 10 PM.',
      contradiction: 'RFID log and CCTV show him at the archive at 8:13 PM. Barman saw him near the glass at 9:10 PM.',
      status: 'clean',
      questions: [
        { id: 'bs1', question: 'Were you in the main hall the entire evening after 8 PM?', answer: 'Yes. I was talking with collectors. Ask anyone.', isLie: true, unlocks: null, contradict: false },
        { id: 'bs2', question: 'Your RFID card accessed the archive at 8:15 PM.', answer: 'I went to check a piece — a painting I\'d been asked to authenticate. Five minutes. Nothing unusual.', isLie: true, unlocks: 3, contradict: true },
        { id: 'bs3', question: 'The barman says you were near Celine\'s glass at 9:10 PM.', answer: 'I was at the bar. I didn\'t touch her glass.', isLie: true, unlocks: 8, contradict: false },
        { id: 'bs4', question: 'We found crumpled forgery authentication documents in your studio.', answer: '[Long pause.] Those are drafts. Practice. They mean nothing.', isLie: true, unlocks: 5, contradict: false },
        { id: 'bs5', question: 'Celine was planning to name you as the sole forger to Interpol.', answer: '[Very long pause.] She was going to destroy me. Everything I built. She had no intention of going down with me.', isLie: false, unlocks: 7, contradict: false },
      ],
    },
    {
      id: 'sana', name: 'Director Sana Fouad', role: 'Museum Director', icon: '🏛',
      background: 'Runs the museum. Authorized the gala. Had key access to every room.',
      motive: 'Celine\'s provenance disputes were threatening to expose the museum for displaying forged works.',
      alibi: 'Claims she was greeting guests in the main hall until 10 PM.',
      contradiction: 'RFID log shows her in the archive at 8:50 PM. She claims it was routine.',
      status: 'suspicious',
      questions: [
        { id: 'sn1', question: 'Why did you enter the archive at 8:50 PM?', answer: 'Routine check. We had new acquisitions stored there. It was nothing.', isLie: false, unlocks: null, contradict: false },
        { id: 'sn2', question: 'Were you aware of Celine\'s Interpol referral?', answer: 'I was aware there were questions about certain pieces. Nothing confirmed.', isLie: false, unlocks: 6, contradict: false },
        { id: 'sn3', question: 'The missing provenance folder — did you take it?', answer: '[Stiffens.] Absolutely not. I protect the archive.', isLie: false, unlocks: null, contradict: false },
        { id: 'sn4', question: 'If Celine was exposed as a forger, would the museum be implicated?', answer: 'We authenticated pieces in good faith. We would not be liable.', isLie: false, unlocks: null, contradict: false },
      ],
    },
    {
      id: 'nour', name: 'Nour Saad', role: 'Art Collector', icon: '💎',
      background: 'Filed a civil lawsuit against Celine for EGP 2.8M. Lost significant money on a forged painting.',
      motive: 'Public anger. Financial damage. But Celine\'s death stops the civil suit from producing any payout.',
      alibi: 'Was at the gala all evening — invited by her lawyer to attend as pressure.',
      contradiction: 'No contradiction found. Motive existed, but means and method unclear.',
      status: 'suspicious',
      questions: [
        { id: 'nr1', question: 'Why were you at the gala?', answer: 'My lawyer thought visibility would help the case. I wasn\'t going to hide.', isLie: false, unlocks: null, contradict: false },
        { id: 'nr2', question: 'Did you approach Celine at any point tonight?', answer: 'I said hello. She pretended not to know me. That said everything.', isLie: false, unlocks: null, contradict: false },
        { id: 'nr3', question: 'Her death means your lawsuit has no one to sue.', answer: 'Yes. I\'m aware of the irony. I didn\'t kill her. I wanted my money back.', isLie: false, unlocks: 7, contradict: false },
        { id: 'nr4', question: 'Did you see who was near Celine\'s champagne glass?', answer: 'A man in a white jacket was near the bar around nine. He seemed very focused on one specific glass.', isLie: false, unlocks: 8, contradict: false },
      ],
    },
    {
      id: 'raouf', name: 'Raouf Mansour', role: 'Rival Gallery Owner', icon: '🖼',
      background: 'Celine\'s main competitor in the Cairo art market. Lost major clients to her over three years.',
      motive: 'With Celine gone, her collector clients and estate pieces become available.',
      alibi: 'Was at the main gala, photographed with guests throughout the evening.',
      contradiction: 'No direct contradiction — but he lied about knowing Bassem Khalil.',
      status: 'suspicious',
      questions: [
        { id: 'rf1', question: 'How well did you know Celine?', answer: 'Professional rivals. Nothing personal. I respected her eye, not her methods.', isLie: false, unlocks: null, contradict: false },
        { id: 'rf2', question: 'Do you know Bassem Khalil?', answer: 'I\'ve seen his work at exhibitions. Not personally acquainted.', isLie: true, unlocks: null, contradict: false },
        { id: 'rf3', question: 'We have call records showing you and Bassem spoke for 18 minutes last week.', answer: '[Pause.] He approached me about representation. One call. I declined.', isLie: false, unlocks: 5, contradict: true },
        { id: 'rf4', question: 'If Celine is gone, who benefits most in the Cairo art market?', answer: 'Many galleries benefit. I\'m not the only one.', isLie: false, unlocks: null, contradict: false },
      ],
    },
  ],
  timeline: [
    { time: '6:30 PM',  event: 'Gala opens. Celine enters archive room to check her files.',          note: null, revealed: true, critical: false },
    { time: '8:13 PM',  event: 'Bassem Khalil enters archive room using his RFID pass.',              note: '⚠ He claimed to be in the main hall.', revealed: false, critical: true },
    { time: '8:30 PM',  event: 'Celine\'s gold-rimmed champagne flute set aside at the bar.',         note: 'Remains unattended for 75 minutes.', revealed: true, critical: false },
    { time: '8:50 PM',  event: 'Museum Director Sana enters archive — routine check.',                note: null, revealed: false, critical: false },
    { time: '9:10 PM',  event: 'Man in white jacket stands near Celine\'s champagne glass.',          note: '🔑 Barman points out the glass. Cyanide introduced here.', revealed: false, critical: true },
    { time: '9:45 PM',  event: 'Celine retrieves her gold flute from the bar. Drinks.',              note: null, revealed: true, critical: false },
    { time: '9:50 PM',  event: 'Celine excuses herself and enters the archive room alone.',           note: null, revealed: true, critical: false },
    { time: '10:00 PM', event: 'Celine collapses in the archive room. Cyanide takes effect.',         note: '🔑 Death.', revealed: false, critical: true },
    { time: '10:05 PM', event: 'Security guard enters archive responding to an alarm.',               note: 'Celine discovered.', revealed: true, critical: false },
  ],
  locationUnlocks: { archive_access: [3], cctv_gala: [4], artist_studio: [5], bar_gala: [8] },
  timelineUnlocks: { archive_access: [1, 3, 8], cctv_gala: [1, 4], bar_gala: [2, 4], coat_check: [0], artist_studio: [3] },
  initialTimeline: [0, 2, 5, 6, 7, 8],
  methods: [
    { id: 'bassem_glass',  text: 'Bassem Khalil introduced cyanide into Celine\'s champagne glass at the bar.' },
    { id: 'sana_archive',  text: 'Director Sana Fouad poisoned Celine inside the archive room.' },
    { id: 'nour_revenge',  text: 'Nour Saad poisoned the glass to settle the score.' },
  ],
  endings: {
    'bassem|bassem_glass': { type: 'correct', stamp: 'CASE CLOSED', title: 'Justice Served', nextCase: false, body: ['Your accusation was <strong>correct.</strong>', 'Bassem Khalil entered the archive to find and destroy the provenance folder, then at 9:10 PM introduced potassium cyanide into Celine\'s personal flute while the barman was distracted.', 'Confronted with the CCTV frame, his RFID access, the barman\'s testimony, and the crumpled forgery documents — he confessed.', 'The Belgian museum reclaimed its painting. The Interpol case was closed. The Cairo art world was never quite the same.', '— Cairo Homicide Division closes Case № 005. All case files sealed.'] },
    'sana|sana_archive':   { type: 'wrong', stamp: 'WRONG SUSPECT', title: 'Routine Access, Not Murder', nextCase: false, body: ['Director Sana entered the archive at 8:50 PM — but only to check a shipment manifest.', 'She had no means of obtaining cyanide and was in the main hall photographed with guests at 9:10 PM.', 'Bassem Khalil walked free. The museum eventually closed due to the scandal.'] },
    'nour|nour_revenge':   { type: 'wrong', stamp: 'WRONG SUSPECT', title: 'Anger Is Not Evidence', nextCase: false, body: ['Nour Saad had every reason to hate Celine — but no access to the private archive, no RFID card, and no chemical knowledge.', 'Her lawsuit died with Celine. She received nothing.', 'Bassem Khalil attended Celine\'s memorial and sold three pieces at auction the following month.'] },
    'raouf|any':           { type: 'wrong', stamp: 'WRONG SUSPECT', title: 'Rivalry Without Violence', nextCase: false, body: ['Raouf lied about knowing Bassem — but he had no role in the murder.', 'He was photographed in the main hall at 9:10 PM, the critical window.', 'He was arrested for a separate forgery charge three months later. But not for this.'] },
  },
},

]; // end ALL_CASES_EN

/* ══════════════════════════════════════
   ALL 5 CASES — ARABIC (simplified translations of victim stories)
   The full case mechanics stay language-agnostic (IDs, logic)
   but victim stories & UI text switch per language.
══════════════════════════════════════ */

const ALL_CASES_AR_META = [
  {
    id: 'case_001',
    title: 'قضية السيد',
    subtitle: 'جريمة قتل · غرفة مقفلة',
    tagline: 'غرفة مقفلة. أربعة مشتبه بهم. حقيقة واحدة مدفونة في الكذب.',
    victim: {
      name: 'كريم السيد',
      age: 52,
      occupation: 'رجل أعمال دوائي',
      photo: '👔',
      story: `بنى كريم السيد إمبراطوريته الدوائية من لا شيء. لعشرين عاماً، أدار أحد أنجح شبكات توزيع الأدوية في القاهرة. كان يُحترم ويُخشى في آنٍ واحد، وله أعداء كثيرون تبسّموا عند خبر وفاته.\n\nفي ليلة ١٤ مارس ٢٠٢٤، أغلق كريم على نفسه باب مكتبه الخاص في القصر العائلي. لم يسمع أحد شيئاً غير عادي. في الساعة ٩:١٥ مساءً، سمعت الخادمة فاطمة صوت تحطّم، فوجدت كريم منهاراً على مكتبه والباب لا يزال مقفلاً من الداخل.\n\nأثبت تحليل السموم وجود الأكونيتين — سمّ نباتي نادر. الغرفة المقفلة لم تكن اللغز. شخص ما وصل إليه قبل أن يغلق الباب على نفسه.`,
      cause: 'تسمم بالأكونيتين',
      time: '٩:١٥ م · ١٤ مارس ٢٠٢٤',
      location: 'قصر السيد العائلي، الزمالك',
    },
  },
  {
    id: 'case_002',
    title: 'جناح النيل',
    subtitle: 'جريمة قتل · غرفة فندقية',
    tagline: 'غرفة ١٤٠٤. دخلت وحدها. ولم تخرج.',
    victim: {
      name: 'هنا بشارة',
      age: 38,
      occupation: 'صحفية استقصائية',
      photo: '📰',
      story: `كانت هنا بشارة تمتلك موهبة إيجاد الأسرار التي يريد الأقوياء دفنها. في اثنتي عشرة سنة من الصحافة الاستقصائية، أسقطت وزيراً وكشفت صفقة أراضٍ بمليارات.\n\nسجّلت في فندق نيل جراند في ليلة ٣ أكتوبر ٢٠٢٤ باسم مستعار — عادة اكتسبتها بعد تلقّيها تهديدات. طلبت خدمة الغرف الساعة ١٠ م. في الساعة ٧ ص، وجدها الخادم ميتة. الباب كان مُزلَّجاً من الداخل. النافذة موصدة. اللابتوب مسروق.\n\nالسبب: الاختناق. لا آثار نضال. شخص تثق به اقترب جداً — وغادر دون أن يترك أثراً.`,
      cause: 'اختناق (لا آثار نضال)',
      time: '١٠ م – ٣ ص · ٣–٤ أكتوبر ٢٠٢٤',
      location: 'فندق نيل جراند، غرفة ١٤٠٤، القاهرة',
    },
  },
  {
    id: 'case_003',
    title: 'الميراث',
    subtitle: 'جريمة قتل · فيلا عائلية',
    tagline: 'كان للرجل العجوز ثلاثة أبناء. الآن لا أحد.',
    victim: {
      name: 'إبراهيم الراشدي',
      age: 78,
      occupation: 'قاضٍ متقاعد وصاحب أراضٍ',
      photo: '⚖️',
      story: `أمضى إبراهيم الراشدي أربعين عاماً على المنصة القضائية. بعد تقاعده، راكم حيازات أراضٍ تقدّر قيمتها بأكثر من ٥٠ مليون جنيه.\n\nله ثلاثة أبناء: ياسمين الكبرى، وسامي الأوسط، ودالية الصغرى. قبل أسبوعين من وفاته، غيّر إبراهيم وصيّته سراً. لم يعرف أحد من هو الوريث الوحيد.\n\nفي ٨ نوفمبر ٢٠٢٤، خُلط في شاي مسائه جرعة قاتلة من الديجيتاليس — وهو دواء قلبي كان يتناوله أصلاً. توقف قلبه عند منتصف الليل. جاء الطبيب وأفاد بوفاة طبيعية. لكن تشريحاً ثانياً أثبت الجرعة الزائدة بشكل قاطع.`,
      cause: 'جرعة زائدة من الديجيتاليس (تحاكي سكتة قلبية)',
      time: 'منتصف الليل · ٨ نوفمبر ٢٠٢٤',
      location: 'فيلا الراشدي العائلية، مصر الجديدة',
    },
  },
  {
    id: 'case_004',
    title: 'الجسر',
    subtitle: 'جريمة قتل · انتحار مُدبَّر',
    tagline: 'سمّوها قفزاً. يداه تروي قصة مختلفة.',
    victim: {
      name: 'عادل منصور',
      age: 45,
      occupation: 'محاسب قانوني شرعي',
      photo: '🔢',
      story: `كان عادل منصور دقيقاً إلى حد الوسواس. لا شيء يفوته — كل إيصال وكل تحويل وكل اختلاف. لست سنوات عمل كبيراً للمراجعين في صندوق "بيراميد كابيتال".\n\nفي ليلة ١٧ ديسمبر ٢٠٢٤، سقط عادل منصور من جسر الست أكتوبر فوق النيل. أفادت الشرطة ابتداءً بأنه انتحار — كان يتناول مضادات الاكتئاب وعُثر على رسالة في شقته. لكن طبيب الطب الشرعي لاحظ الكدمات على معصميه. الرسالة كانت مطبوعة لا مكتوبة بخط اليد. وكان عادل قد تقدّم ببلاغ للجهات التنظيمية قبل ٤٨ ساعة فحسب من وفاته.`,
      cause: 'ضربة / سقوط من جسر (انتحار مُدبَّر)',
      time: '٢:١٥ ص · ١٧ ديسمبر ٢٠٢٤',
      location: 'جسر الست أكتوبر، القاهرة',
    },
  },
  {
    id: 'case_005',
    title: 'المعرض الأخير',
    subtitle: 'جريمة قتل · حفل متحف',
    tagline: 'فن. سُمّ. طموح. أكثر غرفة مراقبة في القاهرة.',
    victim: {
      name: 'سيلين مرقص',
      age: 41,
      occupation: 'صاحبة غاليري فني ووسيطة',
      photo: '🎨',
      story: `كانت سيلين مرقص الشخصية الأكثر إثارةً للجدل في عالم الفن. لها عين ثاقبة واهتمام بكشف التزوير — وربما موهبة فيه. جنت ملايين ببيع قطع نادرة مشكوك في أصولها.\n\nفي ٢٢ يناير ٢٠٢٥، أقام متحف القاهرة للفن الحديث حفله السنوي. ٢٠٠ ضيف، شمبانيا، وآخر مقتنيات سيلين معروضة. في العاشرة مساءً، عُثر على سيلين ميتة في غرفة أرشيف المتحف الخاصة، وكأسها نصف ممتلئ بجانبها.\n\nالسيانيد. سريع المفعول. لا رائحة في الشمبانيا. غرفة الأرشيف كانت متاحة لستة أشخاص فقط تلك الليلة — كل منهم لديه دافع صنعته سيلين بنفسها.`,
      cause: 'تسمم بالسيانيد (خُلط في الشمبانيا)',
      time: '١٠:٠٠ م · ٢٢ يناير ٢٠٢٥',
      location: 'متحف القاهرة للفن الحديث — الحفل السنوي',
    },
  },
];

/* ══════════════════════════════════════
   HELPER: get case data
══════════════════════════════════════ */
function t(key, ...args) {
  const str = I18N[currentLang][key];
  return typeof str === 'function' ? str(...args) : (str !== undefined ? str : key);
}

function getCaseEN(idx) { return ALL_CASES_EN[idx]; }
function getCaseMeta(idx) {
  if (currentLang === 'ar') {
    const base = ALL_CASES_EN[idx];
    const meta = ALL_CASES_AR_META[idx];
    return { ...base, title: meta.title, subtitle: meta.subtitle, tagline: meta.tagline, victim: meta.victim };
  }
  return ALL_CASES_EN[idx];
}

/* ══════════════════════════════════════
   GAME STATE
══════════════════════════════════════ */
let currentCaseIndex = 0;
const GLOBAL_SAVE_KEY = 'detective_global_v2';

let GlobalState = {};

function loadGlobalState() {
  const saved = localStorage.getItem(GLOBAL_SAVE_KEY);
  if (saved) { try { GlobalState = JSON.parse(saved); } catch(e) { GlobalState = {}; } }
  if (!GlobalState.completedCases) GlobalState.completedCases = [];
  if (!GlobalState.caseProgress) GlobalState.caseProgress = {};
}

function saveGlobalState() { localStorage.setItem(GLOBAL_SAVE_KEY, JSON.stringify(GlobalState)); }

let State = {};

function resetState(caseIdx) {
  const caseData = getCaseEN(caseIdx);
  State = {
    caseId: caseData.id,
    caseIndex: caseIdx,
    visitedLocations: [],
    collectedEvidence: [],
    askedQuestions: {},
    suspectStatuses: {},
    timelineRevealed: [...caseData.initialTimeline],
    logEntries: [],
    accusation: null,
    gameComplete: false,
    newEvidenceIds: [],
  };
}

function saveCaseState() {
  GlobalState.caseProgress[State.caseId] = JSON.parse(JSON.stringify(State));
  saveGlobalState();
}

/* ══════════════════════════════════════
   LANGUAGE
══════════════════════════════════════ */
function applyLanguage() {
  const html = document.documentElement;
  html.setAttribute('lang', currentLang);
  html.setAttribute('dir', currentLang === 'ar' ? 'rtl' : 'ltr');
  localStorage.setItem('detective_lang', currentLang);

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (I18N[currentLang][key] !== undefined && typeof I18N[currentLang][key] === 'string') {
      const badge = el.querySelector('.badge');
      el.innerHTML = I18N[currentLang][key];
      if (badge) el.appendChild(badge);
    }
  });

  const splashTitle = document.getElementById('splash-title');
  if (splashTitle) splashTitle.innerHTML = t('splashTitle');

  document.querySelectorAll('.lang-toggle').forEach(btn => btn.textContent = t('langSwitch'));

  if (!document.getElementById('game-area').classList.contains('hidden')) {
    renderLocations(); renderEvidence(); renderSuspects();
    renderTimeline(); renderAccuse(); renderLog();
  }
  renderCaseSelect();
  renderHowTo();
}

function toggleLanguage() {
  currentLang = currentLang === 'en' ? 'ar' : 'en';
  applyLanguage();
}

/* ══════════════════════════════════════
   CASE SELECT SCREEN
══════════════════════════════════════ */
function renderCaseSelect() {
  const grid = document.getElementById('case-files-grid');
  if (!grid) return;
  grid.innerHTML = '';
  ALL_CASES_EN.forEach((c, idx) => {
    const meta = getCaseMeta(idx);
    const isCompleted = GlobalState.completedCases.includes(c.id);
    const isLocked = idx > 0 && !GlobalState.completedCases.includes(ALL_CASES_EN[idx - 1].id);
    const hasProgress = GlobalState.caseProgress[c.id] && !GlobalState.caseProgress[c.id].gameComplete;

    const card = document.createElement('div');
    card.className = `case-file-card${isLocked ? ' locked' : ''}${isCompleted ? ' completed' : ''}`;

    const statusLabel = isCompleted ? t('caseCompleted') : isLocked ? t('caseLocked') : t('caseAvailable');
    const statusClass = isCompleted ? 'status-done' : isLocked ? 'status-locked' : 'status-open';

    card.innerHTML = `
      <div class="cf-number">No. ${c.number}</div>
      <div class="cf-status ${statusClass}">${statusLabel}</div>
      <div class="cf-title">${meta.title}</div>
      <div class="cf-subtitle">${meta.subtitle}</div>
      <div class="cf-tagline">"${meta.tagline}"</div>
      <div class="cf-victim">
        <span class="cf-victim-icon">${meta.victim.photo}</span>
        <div>
          <div class="cf-victim-name">${meta.victim.name}</div>
          <div class="cf-victim-role">${meta.victim.occupation}</div>
        </div>
      </div>
      <div class="cf-actions">
        ${!isLocked ? `
          ${hasProgress ? `<button class="btn-secondary cf-btn" data-action="continue" data-idx="${idx}"><span data-i18n="continueCase">${t('continueCase')}</span></button>` : ''}
          <button class="btn-primary cf-btn" data-action="new" data-idx="${idx}"><span data-i18n="beginInvestigation">${t('beginInvestigation')}</span></button>
        ` : `<div class="cf-lock-msg">🔒 ${t('caseLocked')}</div>`}
      </div>
    `;

    if (!isLocked) {
      card.querySelectorAll('[data-action]').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const action = btn.dataset.action;
          const idx2 = parseInt(btn.dataset.idx);
          if (action === 'new') startNewCase(idx2);
          else if (action === 'continue') continueCase(idx2);
        });
      });
    }

    grid.appendChild(card);
  });
}

/* ══════════════════════════════════════
   HOW TO PLAY
══════════════════════════════════════ */
function renderHowTo() {
  const steps = document.getElementById('howto-steps');
  const tips = document.getElementById('howto-tips');
  if (!steps || !tips) return;

  steps.innerHTML = '';
  t('howtoSteps').forEach(step => {
    const el = document.createElement('div');
    el.className = 'howto-step';
    el.innerHTML = `<span class="howto-step-icon">${step.icon}</span><div><strong>${step.title}</strong><p>${step.text}</p></div>`;
    steps.appendChild(el);
  });

  tips.innerHTML = t('howtoTips').map(tip => `<div class="howto-tip">${tip}</div>`).join('');
}

/* ══════════════════════════════════════
   VICTIM INTRO
══════════════════════════════════════ */
function showVictimIntro(caseIdx, afterFn) {
  const meta = getCaseMeta(caseIdx);
  const v = meta.victim;
  const box = document.getElementById('victim-intro-box');

  box.innerHTML = `
    <div class="vi-stamp">${t('victimFile')}</div>
    <div class="vi-victim-row">
      <span class="vi-photo">${v.photo}</span>
      <div>
        <div class="vi-name">${v.name}</div>
        <div class="vi-age-occ">${v.age} yrs · ${v.occupation}</div>
        <div class="vi-cause">☠ ${v.cause}</div>
        <div class="vi-time">🕙 ${v.time}</div>
        <div class="vi-location">📍 ${v.location}</div>
      </div>
    </div>
    <div class="vi-divider"></div>
    <div class="vi-story">${v.story.replace(/\n\n/g, '</p><p>').replace(/^/, '<p>').replace(/$/, '</p>')}</div>
    <div class="vi-casenum">Case № ${meta.number} — ${meta.title.toUpperCase()}</div>
    <button class="btn-primary vi-start-btn" id="vi-start-btn">${t('beginInvestigation')}</button>
  `;

  showScreen('victim-intro-screen');
  document.getElementById('vi-start-btn').addEventListener('click', () => {
    afterFn();
  });
}

/* ══════════════════════════════════════
   SCREEN MANAGEMENT
══════════════════════════════════════ */
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const el = document.getElementById(id);
  if (el) el.classList.add('active');
}

function startNewCase(idx) {
  currentCaseIndex = idx;
  resetState(idx);
  showVictimIntro(idx, () => {
    showScreen(null);
    launchGame();
  });
}

function continueCase(idx) {
  currentCaseIndex = idx;
  const saved = GlobalState.caseProgress[ALL_CASES_EN[idx].id];
  if (saved) {
    State = saved;
    showScreen(null);
    launchGame();
  } else {
    startNewCase(idx);
  }
}

function launchGame() {
  document.getElementById('hud').classList.remove('hidden');
  document.getElementById('game-area').classList.remove('hidden');
  document.getElementById('hud-case-num').textContent = `No. ${getCaseEN(currentCaseIndex).number}`;
  renderLocations(); renderEvidence(); renderSuspects();
  renderTimeline(); renderAccuse(); renderLog();
  updateIntelPercent();
  switchPanel('scene');
  saveCaseState();
}

/* ══════════════════════════════════════
   PANEL SWITCHING
══════════════════════════════════════ */
function switchPanel(panelId) {
  document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  const panel = document.getElementById(`panel-${panelId}`);
  if (panel) panel.classList.add('active');
  const btn = document.querySelector(`.nav-btn[data-panel="${panelId}"]`);
  if (btn) btn.classList.add('active');
  if (panelId === 'evidence') {
    State.newEvidenceIds = []; updateEvidenceBadge(); saveCaseState();
  }
}

/* ══════════════════════════════════════
   ACTIVE CASE HELPERS
══════════════════════════════════════ */
function CASE() { return getCaseEN(currentCaseIndex); }
function CASE_META() { return getCaseMeta(currentCaseIndex); }

/* ══════════════════════════════════════
   RENDER — LOCATIONS
══════════════════════════════════════ */
function renderLocations() {
  const grid = document.getElementById('location-grid');
  grid.innerHTML = '';
  const caseData = CASE();
  caseData.locations.forEach(loc => {
    const visited = State.visitedLocations.includes(loc.id);
    const clueCount = (caseData.locationUnlocks[loc.id] || []).length;
    const card = document.createElement('div');
    card.className = `location-card${visited ? ' visited' : ''}`;
    card.innerHTML = `
      <span class="loc-icon">${loc.icon}</span>
      <div class="loc-name">${loc.name}</div>
      <div class="loc-hint">${loc.hint}</div>
      ${clueCount > 0 ? `<div class="loc-clue-count">${visited ? t('labelSearched') : `${clueCount} ${clueCount > 1 ? t('labelLeadsPlural') : t('labelLeads')}`}</div>` : ''}
    `;
    card.addEventListener('click', () => visitLocation(loc.id));
    grid.appendChild(card);
  });
}

function visitLocation(locationId) {
  const caseData = CASE();
  const loc = caseData.locations.find(l => l.id === locationId);
  if (!loc) return;
  const alreadyVisited = State.visitedLocations.includes(locationId);
  if (!alreadyVisited) State.visitedLocations.push(locationId);

  const toUnlock = caseData.locationUnlocks[locationId] || [];
  let newClues = [];
  toUnlock.forEach(evId => {
    if (!State.collectedEvidence.includes(evId)) {
      State.collectedEvidence.push(evId);
      State.newEvidenceIds.push(evId);
      const evName = caseData.evidence.find(e => e.id === evId)?.name;
      if (evName) newClues.push(evName);
    }
  });

  (caseData.timelineUnlocks[locationId] || []).forEach(idx => {
    if (!State.timelineRevealed.includes(idx)) State.timelineRevealed.push(idx);
  });

  addLog(loc.log);

  if (newClues.length > 0) {
    showToast(t('toastNewEvidence', newClues.join(', ')), 'evidence-toast');
    updateEvidenceBadge();
  } else if (alreadyVisited) {
    showToast(t('toastAlreadySearched', loc.name));
  } else {
    showToast(t('toastSearched', loc.name));
  }

  renderLocations(); renderEvidence(); renderTimeline();
  updateIntelPercent(); saveCaseState();
}

/* ══════════════════════════════════════
   RENDER — EVIDENCE
══════════════════════════════════════ */
function renderEvidence() {
  const grid = document.getElementById('evidence-grid');
  grid.innerHTML = '';
  CASE().evidence.forEach(ev => {
    const collected = State.collectedEvidence.includes(ev.id) || !ev.locked;
    const isNew = State.newEvidenceIds.includes(ev.id);
    const card = document.createElement('div');
    card.className = `evidence-card${!collected ? ' locked' : ''}`;
    card.dataset.evId = ev.id;
    if (collected) {
      card.innerHTML = `
        ${isNew ? `<div class="ev-new-badge">${t('labelNew')}</div>` : ''}
        <div class="ev-icon">${ev.icon}</div>
        <div class="ev-name">${ev.name}</div>
        <div class="ev-loc">📍 ${ev.location}</div>
      `;
      card.addEventListener('click', () => showEvidenceDetail(ev.id));
    } else {
      card.innerHTML = `<div class="ev-icon">❓</div><div class="ev-name">???</div><div class="ev-loc">🔒 ${t('labelLocked')}</div>`;
    }
    grid.appendChild(card);
  });
}

function showEvidenceDetail(evId) {
  const ev = CASE().evidence.find(e => e.id === evId);
  if (!ev) return;
  document.querySelectorAll('.evidence-card').forEach(c => c.classList.remove('selected'));
  const card = document.querySelector(`.evidence-card[data-ev-id="${evId}"]`);
  if (card) card.classList.add('selected');
  document.getElementById('evidence-detail').innerHTML = `
    <div class="ev-detail-header">
      <div class="ev-detail-icon">${ev.icon}</div>
      <div>
        <div class="ev-detail-title">${ev.name}</div>
        <div class="ev-detail-loc">📍 ${ev.location}</div>
      </div>
    </div>
    <div class="ev-detail-body">${ev.details}</div>
    <div style="margin-top:0.8rem">${ev.tags.map(tag => `<span class="ev-detail-tag">${tag}</span>`).join('')}</div>
    ${ev.links.length ? `<div style="margin-top:0.6rem;font-size:11px;color:var(--text-dim)">🔗 ${t('labelLinksTo')}: ${ev.links.join(', ')}</div>` : ''}
  `;
}

function updateEvidenceBadge() {
  const badge = document.getElementById('evidence-badge');
  const count = State.newEvidenceIds.length;
  badge.textContent = count;
  badge.style.display = count > 0 ? 'inline-flex' : 'none';
}

/* ══════════════════════════════════════
   RENDER — SUSPECTS
══════════════════════════════════════ */
function renderSuspects() {
  const roster = document.getElementById('suspect-roster');
  roster.innerHTML = '';
  CASE().suspects.forEach(s => {
    const currentStatus = State.suspectStatuses[s.id] || s.status;
    const statusLabel = { clean: t('statusClear'), suspicious: t('statusSuspicious'), exposed: t('statusExposed') }[currentStatus];
    const card = document.createElement('div');
    card.className = 'suspect-card';
    card.dataset.suspectId = s.id;
    card.innerHTML = `
      <span class="suspect-status status-${currentStatus}">${statusLabel}</span>
      <div class="suspect-avatar">${s.icon}</div>
      <div class="suspect-name">${s.name}</div>
      <div class="suspect-role">${s.role}</div>
    `;
    card.addEventListener('click', () => openInterrogation(s.id));
    roster.appendChild(card);
  });
}

function openInterrogation(suspectId) {
  const suspect = CASE().suspects.find(s => s.id === suspectId);
  if (!suspect) return;
  document.querySelectorAll('.suspect-card').forEach(c => c.classList.remove('active'));
  const activeCard = document.querySelector(`.suspect-card[data-suspect-id="${suspectId}"]`);
  if (activeCard) activeCard.classList.add('active');
  if (!State.askedQuestions[suspectId]) State.askedQuestions[suspectId] = [];

  const room = document.getElementById('interrogation-room');
  room.innerHTML = `
    <div class="interro-header">
      <div class="interro-avatar">${suspect.icon}</div>
      <div>
        <div class="interro-name">${suspect.name}</div>
        <div class="interro-role">${suspect.role}</div>
      </div>
    </div>
    <div class="interro-dossier">
      <div class="dossier-field">${t('labelBackground')}<span>${suspect.background}</span></div>
      <div class="dossier-field">${t('labelAlibi')}<span>${suspect.alibi}</span></div>
      <div class="dossier-field">${t('labelMotive')}<span>${suspect.motive}</span></div>
      <div class="dossier-field">${t('labelContradiction')}<span style="color:${State.suspectStatuses[suspectId] === 'exposed' ? 'var(--red)' : 'var(--text-dim)'}">
        ${State.suspectStatuses[suspectId] === 'exposed' ? suspect.contradiction : t('labelContradictPending')}
      </span></div>
    </div>
    <div class="questions-label">${t('labelAskQuestion')}</div>
    <div class="question-list" id="question-list"></div>
    <div id="response-area"></div>
  `;
  renderQuestions(suspectId);
}

function renderQuestions(suspectId) {
  const suspect = CASE().suspects.find(s => s.id === suspectId);
  const list = document.getElementById('question-list');
  if (!list || !suspect) return;
  list.innerHTML = '';
  suspect.questions.forEach(q => {
    const asked = (State.askedQuestions[suspectId] || []).includes(q.id);
    const btn = document.createElement('button');
    btn.className = `question-btn${asked ? ' asked' : ''}`;
    btn.textContent = `» ${q.question}`;
    if (!asked) btn.addEventListener('click', () => askQuestion(suspectId, q.id));
    list.appendChild(btn);
  });
}

function askQuestion(suspectId, questionId) {
  const suspect = CASE().suspects.find(s => s.id === suspectId);
  const q = suspect.questions.find(qu => qu.id === questionId);
  if (!q) return;

  if (!State.askedQuestions[suspectId]) State.askedQuestions[suspectId] = [];
  State.askedQuestions[suspectId].push(questionId);

  if (q.unlocks !== null && q.unlocks !== undefined) {
    const evId = q.unlocks;
    if (!State.collectedEvidence.includes(evId)) {
      State.collectedEvidence.push(evId);
      State.newEvidenceIds.push(evId);
      const evName = CASE().evidence.find(e => e.id === evId)?.name;
      if (evName) showToast(t('toastEvidenceUnlocked', evName), 'evidence-toast');
      updateEvidenceBadge(); renderEvidence();
    }
  }

  if (q.contradict && State.suspectStatuses[suspectId] !== 'exposed') {
    State.suspectStatuses[suspectId] = 'exposed';
    showToast(t('toastContradiction', suspect.name));
    renderSuspects();
  }

  document.getElementById('response-area').innerHTML = `
    <div class="response-box${q.contradict ? ' contradiction' : ''}">
      <span class="suspect-label">${suspect.name.toUpperCase()}</span>
      "${q.answer}"
      ${q.contradict ? `<div class="contradiction-tag">${t('labelContradetected')}</div>` : ''}
    </div>
  `;

  addLog(t('logInterrogation', suspect.name, q.question));
  renderQuestions(suspectId);
  updateIntelPercent(); saveCaseState();
}

/* ══════════════════════════════════════
   RENDER — TIMELINE
══════════════════════════════════════ */
function renderTimeline() {
  const container = document.getElementById('timeline-container');
  container.innerHTML = '';
  CASE().timeline.forEach((entry, idx) => {
    const isRevealed = State.timelineRevealed.includes(idx) || entry.revealed;
    const el = document.createElement('div');
    el.className = `timeline-entry${isRevealed ? ' revealed' : ''}${entry.critical ? ' critical' : ''}`;
    el.style.animationDelay = `${idx * 0.05}s`;
    if (isRevealed) {
      el.innerHTML = `
        <div class="tl-time">${entry.time}</div>
        <div class="tl-event">${entry.event}</div>
        ${entry.note ? `<div class="tl-note">${entry.note}</div>` : ''}
      `;
    } else {
      el.innerHTML = `
        <div class="tl-time tl-locked">${entry.time}</div>
        <div class="tl-event tl-locked">████████████████████</div>
        <div class="tl-locked-label">${t('labelInvestUnlock')}</div>
      `;
    }
    container.appendChild(el);
  });
}

/* ══════════════════════════════════════
   RENDER — ACCUSATION
══════════════════════════════════════ */
function renderAccuse() {
  const statusDiv = document.getElementById('accuse-status');
  const grid = document.getElementById('accuse-grid');
  grid.innerHTML = '';
  const intel = calculateIntel();

  if (intel < 40) {
    statusDiv.innerHTML = t('intelLow', intel);
    document.getElementById('motive-picker').style.display = 'none';
    document.getElementById('btn-submit-accuse').style.display = 'none';
    return;
  }

  statusDiv.innerHTML = t('intelOk', intel);

  CASE().suspects.forEach(s => {
    const card = document.createElement('div');
    card.className = `accuse-card${State.accusation?.suspectId === s.id ? ' selected' : ''}`;
    card.innerHTML = `
      <div class="accuse-avatar">${s.icon}</div>
      <div class="accuse-name">${s.name}</div>
      <div class="accuse-role">${s.role}</div>
    `;
    card.addEventListener('click', (e) => selectAccuseSuspect(s.id, e));
    grid.appendChild(card);
  });
}

function selectAccuseSuspect(suspectId, e) {
  if (!State.accusation) State.accusation = {};
  State.accusation.suspectId = suspectId;
  document.querySelectorAll('.accuse-card').forEach(c => c.classList.remove('selected'));
  if (e && e.currentTarget) e.currentTarget.classList.add('selected');

  const picker = document.getElementById('motive-picker');
  picker.style.display = 'block';

  const methods = document.getElementById('method-options');
  methods.innerHTML = '';
  CASE().methods.forEach(opt => {
    const btn = document.createElement('button');
    btn.className = `method-option${State.accusation?.method === opt.id ? ' selected' : ''}`;
    btn.textContent = opt.text;
    btn.addEventListener('click', () => selectMethod(opt.id, btn));
    methods.appendChild(btn);
  });

  document.getElementById('btn-submit-accuse').style.display = 'block';
  document.getElementById('btn-submit-accuse').onclick = submitAccusation;
  saveCaseState();
}

function selectMethod(methodId, btnEl) {
  if (!State.accusation) State.accusation = {};
  State.accusation.method = methodId;
  document.querySelectorAll('.method-option').forEach(b => b.classList.remove('selected'));
  btnEl.classList.add('selected');
  saveCaseState();
}

function submitAccusation() {
  if (!State.accusation?.suspectId || !State.accusation?.method) {
    showToast(t('toastSelectBoth')); return;
  }
  State.gameComplete = true; saveCaseState();
  showEnding(State.accusation.suspectId, State.accusation.method);
}

/* ══════════════════════════════════════
   ENDINGS
══════════════════════════════════════ */
function showEnding(suspectId, method) {
  const endings = CASE().endings;
  let ending = endings[`${suspectId}|${method}`]
            || endings[`${suspectId}|any`];
  if (!ending) ending = { type: 'wrong', stamp: 'INCORRECT', title: 'Case Unsolved', nextCase: false, body: ["The evidence didn't support your accusation. The case remains open."] };

  document.getElementById('modal-stamp').textContent = ending.stamp;
  document.getElementById('modal-stamp').className = `modal-stamp ${ending.type === 'correct' ? 'correct' : ending.type === 'partial' ? 'partial' : 'wrong'}`;
  document.getElementById('modal-title').textContent = ending.title;
  document.getElementById('modal-body').innerHTML = ending.body.map(p => `<p>${p}</p>`).join('');

  const nextBtn = document.getElementById('btn-next-case');
  const nextIdx = currentCaseIndex + 1;
  if (ending.nextCase && nextIdx < ALL_CASES_EN.length) {
    nextBtn.style.display = 'inline-block';
    if (ending.type === 'correct' || ending.type === 'partial') {
      if (!GlobalState.completedCases.includes(CASE().id)) {
        GlobalState.completedCases.push(CASE().id);
        saveGlobalState();
      }
    }
    nextBtn.onclick = () => {
      document.getElementById('ending-modal').classList.add('hidden');
      document.getElementById('hud').classList.add('hidden');
      document.getElementById('game-area').classList.add('hidden');
      renderCaseSelect();
      showScreen('case-select-screen');
    };
  } else {
    nextBtn.style.display = 'none';
    if ((ending.type === 'correct' || ending.type === 'partial') && !GlobalState.completedCases.includes(CASE().id)) {
      GlobalState.completedCases.push(CASE().id);
      saveGlobalState();
    }
  }

  document.getElementById('ending-modal').classList.remove('hidden');
}

/* ══════════════════════════════════════
   LOG
══════════════════════════════════════ */
function addLog(text) {
  const now = new Date();
  const time = `${now.getHours().toString().padStart(2,'0')}:${now.getMinutes().toString().padStart(2,'0')}`;
  State.logEntries.unshift({ time, text });
  if (State.logEntries.length > 20) State.logEntries.pop();
  renderLog();
}

function renderLog() {
  const container = document.getElementById('log-entries');
  container.innerHTML = '';
  State.logEntries.forEach((entry, i) => {
    const el = document.createElement('div');
    el.className = `log-entry${i === 0 ? ' new' : ''}`;
    el.innerHTML = `<span class="log-time">${entry.time}</span>${entry.text}`;
    container.appendChild(el);
  });
}

/* ══════════════════════════════════════
   INTEL
══════════════════════════════════════ */
function calculateIntel() {
  const caseData = CASE();
  const maxLoc = caseData.locations.length;
  const maxEv  = caseData.evidence.length;
  const maxQ   = caseData.suspects.reduce((a, s) => a + s.questions.length, 0);
  const askedTotal = Object.values(State.askedQuestions).reduce((a, arr) => a + arr.length, 0);
  const collectedUnlocked = State.collectedEvidence.length;
  return Math.round(
    (State.visitedLocations.length / maxLoc) * 35 +
    (collectedUnlocked / maxEv) * 40 +
    (askedTotal / maxQ) * 25
  );
}

function updateIntelPercent() {
  document.getElementById('intel-count').textContent = `${calculateIntel()}%`;
  renderAccuse();
}

/* ══════════════════════════════════════
   TOAST
══════════════════════════════════════ */
let toastTimer = null;
function showToast(msg, extraClass = '') {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.className = `toast show ${extraClass}`;
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.className = 'toast hidden'; }, 2800);
}

/* ══════════════════════════════════════
   INIT
══════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  loadGlobalState();
  applyLanguage();

  // Splash
  document.getElementById('btn-case-select').addEventListener('click', () => {
    renderCaseSelect();
    showScreen('case-select-screen');
  });
  document.getElementById('btn-how-to-play').addEventListener('click', () => {
    renderHowTo();
    showScreen('howto-screen');
  });

  // How to play
  document.getElementById('btn-howto-back').addEventListener('click', () => {
    renderCaseSelect();
    showScreen('case-select-screen');
  });

  // Case select
  document.getElementById('btn-back-to-splash').addEventListener('click', () => showScreen('splash-screen'));

  // Language toggles
  document.querySelectorAll('.lang-toggle').forEach(btn => {
    btn.addEventListener('click', toggleLanguage);
  });

  // HUD
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => switchPanel(btn.dataset.panel));
  });
  document.getElementById('btn-exit-case').addEventListener('click', () => {
    if (confirm(t('resetConfirm'))) {
      document.getElementById('hud').classList.add('hidden');
      document.getElementById('game-area').classList.add('hidden');
      document.getElementById('ending-modal').classList.add('hidden');
      renderCaseSelect();
      showScreen('case-select-screen');
    }
  });

  // Ending modal
  document.getElementById('btn-play-again').addEventListener('click', () => {
    document.getElementById('ending-modal').classList.add('hidden');
    document.getElementById('hud').classList.add('hidden');
    document.getElementById('game-area').classList.add('hidden');
    renderCaseSelect();
    showScreen('case-select-screen');
  });
});
