/**
 * ReGenM Clinic — editorial content library.
 *
 * ⚠️ ALL MEDICAL COPY HERE REQUIRES SIGN-OFF BY DR. VIJAY BHASKAR BEFORE LAUNCH.
 * Language rules (see constants.ts COMPLIANCE): no "cure / guaranteed / 100% /
 * permanent / detox". Use "may help support", "being studied for",
 * "evaluated individually". Excluded conditions are intentionally absent.
 */

export type TherapyStatus = 'established' | 'under-research' | 'doctor-confirm';

export interface Technology {
  id: string;
  name: string;
  whatItIs: string;
  howSourced: string;
  status: TherapyStatus;
}

export const TECHNOLOGY_DETAILS: Technology[] = [
  {
    id: 'stem-cell',
    name: 'Stem Cell',
    whatItIs:
      'The body’s own repair cells. They can develop into specialised tissue cells and release signals that support the body’s healing response.',
    howSourced:
      'Typically from your own bone marrow or fat tissue, processed at the point of care; in some protocols, from screened donors under applicable regulations.',
    status: 'established',
  },
  {
    id: 'prp',
    name: 'PRP',
    whatItIs:
      'Platelet-rich plasma — a concentration of platelets and growth factors drawn from a small sample of your blood.',
    howSourced: 'A simple blood draw, spun in a centrifuge to concentrate platelets.',
    status: 'established',
  },
  {
    id: 'prf',
    name: 'PRF',
    whatItIs:
      'Platelet-rich fibrin — a next-generation preparation that releases growth factors more slowly, forming a supportive fibrin scaffold.',
    howSourced: 'Like PRP, from your own blood, processed without anticoagulant additives.',
    status: 'established',
  },
  {
    id: 'exosomes',
    name: 'Exosomes',
    whatItIs:
      'Tiny messengers released by cells that carry signals between cells. They are an active area of regenerative research.',
    howSourced: 'Laboratory-prepared from screened cell cultures under applicable regulations.',
    status: 'under-research',
  },
  {
    id: 'msc',
    name: 'MSC',
    whatItIs:
      'Mesenchymal stromal cells — the most widely studied family of adult stem cells in regenerative medicine.',
    howSourced: 'From bone marrow, fat tissue or umbilical cord tissue (screened donors).',
    status: 'under-research',
  },
  {
    id: 'adsc',
    name: 'ADSC',
    whatItIs: 'Adipose-derived stem cells — regenerative cells harvested from your own fat tissue.',
    howSourced: 'A minor liposuction-style collection under local anaesthesia, processed at the point of care.',
    status: 'under-research',
  },
  {
    id: 'svf',
    name: 'SVF',
    whatItIs:
      'Stromal vascular fraction — the mixed regenerative cell population obtained from fat tissue, used at the point of care.',
    howSourced: 'Same-day processing of a small fat-tissue sample.',
    status: 'under-research',
  },
  {
    id: 'esels',
    name: 'ESELs',
    whatItIs:
      'Clinic-prepared regenerative suspensions used in specific protocols. Dr. Vijay Bhaskar confirms scope and suitability case by case.',
    howSourced: 'Prepared at the clinic; composition explained during consultation.',
    status: 'doctor-confirm',
  },
];

export const STATUS_LABELS: Record<TherapyStatus, string> = {
  established: 'Established use',
  'under-research': 'Under research',
  'doctor-confirm': 'Discussed case by case',
};

/* ------------------------------------------------------------------ */
/* Conditions                                                          */
/* ------------------------------------------------------------------ */

export interface Condition {
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  overview: string;
  studied: string;
  whoMayConsider: string[];
  whatToExpect: string;
  process: string[];
  faqs: { q: string; a: string }[];
  needsSignOff?: boolean;
}

export const CONDITIONS: Condition[] = [
  {
    slug: 'knee-joint',
    title: 'Knee & Joint (Cartilage Support)',
    shortTitle: 'Knee & Joint',
    tagline: 'Supporting joint comfort and function',
    overview:
      'Knee and joint discomfort is one of the most common reasons people explore regenerative options. Therapies such as PRP and point-of-care cell preparations are used to support the joint environment rather than replace it.',
    studied:
      'PRP injections for knee osteoarthritis have been studied in numerous clinical trials with mixed but generally favourable short-term results for pain and function. Cell-based approaches (MSC, SVF, ADSC) are being studied for cartilage support and are considered investigational in most applications.',
    whoMayConsider: [
      'Adults with mild to moderate knee or joint discomfort, evaluated individually',
      'People wishing to explore options before or alongside standard care',
      'Patients advised for joint replacement who want a documented second opinion',
    ],
    whatToExpect:
      'After evaluation (history, examination, imaging), a plan is discussed with honest expectations. Most procedures are day-care, done under local anaesthesia, followed by a structured physiotherapy and review plan.',
    process: [
      'Consultation and imaging review',
      'Evaluation of suitability and treatment options',
      'Procedure (usually day care) and same-day discharge',
      'Structured follow-up and progress reviews',
    ],
    faqs: [
      {
        q: 'Can regenerative therapy regrow cartilage?',
        a: 'Evidence for regrowing cartilage is limited. These therapies are being studied for supporting the joint environment, pain and function — expectations are set honestly at consultation.',
      },
      {
        q: 'How many sessions are needed?',
        a: 'Plans vary; many PRP protocols involve one to three injections. Your doctor recommends a plan after evaluation.',
      },
      {
        q: 'Is it a replacement for knee replacement surgery?',
        a: 'No. It may be an option in selected earlier-stage cases, evaluated individually. Advanced disease may still require surgical care.',
      },
    ],
  },
  {
    slug: 'hair-skin',
    title: 'Hair & Skin',
    shortTitle: 'Hair & Skin',
    tagline: 'PRP/PRF support for hair and skin health',
    overview:
      'Growth-factor therapies such as PRP and PRF are widely used in aesthetic practice to support hair density and skin quality.',
    studied:
      'PRP for hair loss (androgenetic alopecia) has been studied in multiple trials with modest supportive results. PRF is a newer, slower-release variant. Skin-quality applications are largely aesthetic practice rather than disease treatment.',
    whoMayConsider: [
      'Adults with early hair thinning, evaluated individually',
      'People seeking skin-quality support alongside dermatological care',
      'Patients who prefer autologous (self-derived) approaches',
    ],
    whatToExpect:
      'A blood draw, processing, then a session of injections or topical application. Sessions are usually spaced a few weeks apart; a course is typical.',
    process: [
      'Consultation and scalp/skin assessment',
      'Personalised session plan (typically 3–4 sessions)',
      'Sessions in clinic, minimal downtime',
      'Progress photos and review',
    ],
    faqs: [
      {
        q: 'Will my hair regrow fully?',
        a: 'No therapy guarantees regrowth. PRP/PRF may help support hair retention and density in selected cases; outcomes vary between individuals.',
      },
      {
        q: 'Does it hurt?',
        a: 'Most people tolerate it well; a numbing cream or local anaesthesia is used where needed.',
      },
      {
        q: 'How is PRF different from PRP?',
        a: 'PRF releases growth factors more slowly and needs no anticoagulant additive. Your doctor suggests which suits your case.',
      },
    ],
  },
  {
    slug: 'wound-care',
    title: 'Wound Care',
    shortTitle: 'Wound Care',
    tagline: 'Supporting the body’s healing response',
    overview:
      'Non-healing wounds — diabetic foot ulcers, pressure sores, chronic wounds — are a major focus of regenerative wound support.',
    studied:
      'Growth-factor preparations and cellular tissue products have been studied for chronic wound healing with encouraging results in several settings. Protocols differ, and suitability is evaluated individually.',
    whoMayConsider: [
      'Patients with slow-healing wounds despite standard care',
      'Diabetic foot ulcers under podiatric/medical supervision',
      'Post-surgical wounds with delayed healing (doctor-reviewed)',
    ],
    whatToExpect:
      'Wound assessment and standard care come first. Regenerative support is added to — not instead of — good wound care, infection control and glucose management.',
    process: [
      'Wound assessment and baseline photographs',
      'Standard wound care optimisation',
      'Regenerative support where suitable',
      'Scheduled reviews until healing',
    ],
    faqs: [
      {
        q: 'Is this a replacement for wound dressing?',
        a: 'No. Regenerative support complements standard wound care, never replaces it.',
      },
      {
        q: 'How long does healing take?',
        a: 'It varies with wound type, blood supply and glucose control. Reviews are scheduled to track progress objectively.',
      },
      {
        q: 'Do you work with my other doctors?',
        a: 'Yes — coordination with your treating physicians is encouraged, especially for diabetes and vascular health.',
      },
    ],
  },
  {
    slug: 'fertility',
    title: 'Male & Female Fertility',
    shortTitle: 'Fertility',
    tagline: 'A supportive adjunct alongside fertility care',
    overview:
      'Fertility is complex. Regenerative approaches are discussed only as supportive adjuncts alongside — never instead of — standard fertility treatment.',
    studied:
      'Research on regenerative therapies for fertility (for example ovarian or testicular support) is early-stage and largely preclinical or small early-phase studies. Nothing here is a substitute for a fertility specialist’s care.',
    whoMayConsider: [
      'Couples already under fertility care who wish to explore adjunct options',
      'Individuals with specific findings their doctor feels may benefit',
      'Patients seeking a documented second opinion',
    ],
    whatToExpect:
      'A detailed history and reports review with both partners where applicable, coordination with your fertility specialist, and a clear written explanation of what is established versus research.',
    process: [
      'Consultation with report review',
      'Coordination with your fertility specialist',
      'Adjunct plan only where suitability exists',
      'Follow-up alongside your fertility journey',
    ],
    faqs: [
      {
        q: 'Can stem cell therapy make me fertile?',
        a: 'No. Evidence is early-stage. Any approach is discussed as supportive and evaluated individually — IVF and standard care remain the primary path.',
      },
      {
        q: 'Will this interfere with my IVF cycle?',
        a: 'Adjunct plans are designed around your existing treatment with your specialist’s knowledge.',
      },
      {
        q: 'Is donor material used?',
        a: 'Only screened, regulated sources — and only where indicated. Autologous options are preferred where suitable.',
      },
    ],
  },
  {
    slug: 'sexual-wellness',
    title: 'Sexual Wellness',
    shortTitle: 'Sexual Wellness',
    tagline: 'Discreet, doctor-led evaluation',
    overview:
      'Sexual wellness concerns are common and treatable through standard medicine first. Regenerative options are an evolving area discussed with discretion.',
    studied:
      'PRP and cell-based approaches for erectile dysfunction and related concerns are being studied, with early and mixed evidence. Standard urological care and lifestyle management come first.',
    whoMayConsider: [
      'Adults with concerns that persist despite standard evaluation',
      'Patients who prefer autologous (self-derived) approaches',
      'Individuals wanting a discreet, doctor-led assessment',
    ],
    whatToExpect:
      'A private consultation covering medical history, current medication and lifestyle. Underlying causes (vascular, hormonal, psychological) are assessed before any plan is discussed.',
    process: [
      'Private consultation and medical evaluation',
      'Standard-care optimisation first',
      'Adjunct regenerative option only where suitable',
      'Discreet follow-up',
    ],
    faqs: [
      {
        q: 'Is this confidential?',
        a: 'Yes. Consultations and records are handled with strict medical confidentiality.',
      },
      {
        q: 'Will I still need my usual medicines?',
        a: 'Possibly. Standard care is optimised first; regenerative options are adjuncts, not replacements.',
      },
      {
        q: 'How strong is the evidence?',
        a: 'Early and mixed. Anything offered is explained as being studied, with realistic expectations documented.',
      },
    ],
  },
  {
    slug: 'nerve-tissue-repair',
    title: 'Nerve & Tissue Repair',
    shortTitle: 'Nerve & Tissue',
    tagline: 'Support for nerve and soft-tissue recovery',
    overview:
      'Nerve and soft-tissue injuries recover on their own timeline. Regenerative approaches aim to support that environment.',
    studied:
      'Cell-based therapies for peripheral nerve and soft-tissue repair are being studied in early-phase research. Established care (physiotherapy, surgical repair where indicated) remains primary.',
    whoMayConsider: [
      'Patients recovering from nerve or soft-tissue injury, doctor-reviewed',
      'Cases where recovery has plateaued with standard care',
      'Individuals seeking adjunct options alongside rehabilitation',
    ],
    whatToExpect:
      'Neurological and functional assessment, coordination with your treating surgeons/physicians, and rehabilitation-first planning.',
    process: [
      'Assessment and reports review',
      'Rehabilitation plan (primary)',
      'Adjunct regenerative support where suitable',
      'Objective functional reviews',
    ],
    faqs: [
      {
        q: 'Can nerves regrow with stem cells?',
        a: 'This is an active research question, not an established treatment. Expectations are explained candidly.',
      },
      {
        q: 'Do I stop physiotherapy?',
        a: 'No — rehabilitation remains central to recovery.',
      },
      {
        q: 'How is progress measured?',
        a: 'With objective functional tests and clinical scoring at scheduled reviews.',
      },
    ],
  },
  {
    slug: 'autoimmune',
    title: 'Auto-immune Conditions',
    shortTitle: 'Auto-immune',
    tagline: 'A supportive adjunct under specialist supervision',
    overview:
      'Auto-immune conditions require specialist rheumatological or neurological care. Regenerative discussions here are supportive and strictly adjunctive.',
    studied:
      'Cell-based therapies (particularly MSC) for auto-immune conditions are an active international research area, mostly in early-phase trials. Standard immunosuppressive care is never interrupted.',
    whoMayConsider: [
      'Patients stable under specialist care who wish to explore adjunct options',
      'Only with their treating specialist’s knowledge',
      'Cases evaluated individually by Dr. Vijay Bhaskar',
    ],
    whatToExpect:
      'Detailed review of your diagnosis, current therapy and disease activity. Any adjunct plan is shared with your specialist. Medication changes are made only by your treating doctors.',
    process: [
      'Consultation and full reports review',
      'Written summary shared with your specialist',
      'Adjunct plan only where suitability exists',
      'Coordinated follow-up',
    ],
    faqs: [
      {
        q: 'Can I stop my immunosuppressants?',
        a: 'No. Never stop or change specialist medication without your treating doctor. Adjunct care works alongside it.',
      },
      {
        q: 'Is this an approved treatment?',
        a: 'For most auto-immune applications, cell therapy is investigational and governed by ICMR/NDCT regulations.',
      },
      {
        q: 'What about infections risk?',
        a: 'That is assessed before any plan, and discussed with your specialist.',
      },
    ],
  },
  {
    slug: 'lifestyle-diabetes',
    title: 'Lifestyle & Diabetes-related Care',
    shortTitle: 'Lifestyle & Diabetes',
    tagline: 'Structured support for metabolic health',
    overview:
      'With MHSc (Diabetes) training, Dr. Vijay Bhaskar combines standard diabetes management with wound care and metabolic support where relevant.',
    studied:
      'Diabetes care here is standard, evidence-based medicine. Regenerative discussions are limited to specific diabetes-related complications (such as non-healing wounds), evaluated individually.',
    whoMayConsider: [
      'People with diabetes seeking structured, doctor-led management',
      'Patients with diabetes-related wounds or complications',
      'Those wanting lifestyle planning alongside medication',
    ],
    whatToExpect:
      'Full metabolic assessment, medication review, glucose monitoring plan and lifestyle programming. Regenerative options only for specific complications where suitable.',
    process: [
      'Metabolic assessment and HbA1c review',
      'Medication and monitoring plan',
      'Lifestyle and nutrition programming',
      'Regular structured reviews',
    ],
    faqs: [
      {
        q: 'Can stem cells cure diabetes?',
        a: 'No. There is no cure for diabetes. Care here is standard, evidence-based management — with regenerative options only for specific complications.',
      },
      {
        q: 'Do you replace my endocrinologist?',
        a: 'No. We coordinate with your existing doctors and can take the lead in management if you wish.',
      },
      {
        q: 'Is this covered for type 1 diabetes?',
        a: 'Management is individualised; any regenerative discussion is adjunct and research-framed.',
      },
    ],
  },
  {
    slug: 'neurodegenerative',
    title: 'Neuro-degenerative Conditions',
    shortTitle: 'Neuro-degenerative',
    tagline: 'Supportive care with honest boundaries',
    overview:
      'Neuro-degenerative conditions require neurologist-led care. Any regenerative discussion is supportive, research-framed and adjunctive only.',
    studied:
      'Cell therapies for neuro-degenerative conditions are an active global research area, with no established disease-modifying stem cell treatment for routine use in India outside regulated trials.',
    whoMayConsider: [
      'Families who wish to understand the evidence before deciding',
      'Patients stable under neurologist care exploring adjunct support',
      'Referrals for supportive and quality-of-life care',
    ],
    whatToExpect:
      'A candid, evidence-based discussion of what trials exist, what is established, and what supportive care can realistically offer. No pressure, no overpromising.',
    process: [
      'Consultation with reports review',
      'Evidence discussion (what is established vs research)',
      'Supportive care plan with your neurologist’s knowledge',
      'Structured follow-up',
    ],
    faqs: [
      {
        q: 'Can stem cell therapy reverse this condition?',
        a: 'No disease-modifying stem cell treatment is established for routine use. Claims of reversal should be treated with caution; we will show you the evidence.',
      },
      {
        q: 'Should we join a clinical trial instead?',
        a: 'If a suitable regulated trial is available, we will help you understand it — trials are the right environment for research therapies.',
      },
      {
        q: 'What supportive care do you offer?',
        a: 'Symptom support, carer guidance, nutrition and complication prevention, coordinated with your neurologist.',
      },
    ],
  },
  {
    slug: 'eye-disorders',
    title: 'Eye Disorders',
    shortTitle: 'Eye Disorders',
    tagline: 'Adjunct discussion after ophthalmologist review',
    overview:
      'Eye care is highly specialised. Regenerative discussions are limited, research-framed, and always follow an ophthalmologist’s assessment.',
    studied:
      'Ocular regenerative research (for example retinal support) is in very early stages. Established ophthalmic treatment always comes first.',
    whoMayConsider: [
      'Patients with an existing ophthalmologist diagnosis exploring adjunct options',
      'Only after reports review and specialist coordination',
    ],
    whatToExpect:
      'Reports review with honest evidence discussion. If nothing suitable exists, that is stated plainly.',
    process: [
      'Ophthalmology reports review',
      'Evidence discussion',
      'Adjunct plan only where suitable',
      'Coordination with your eye specialist',
    ],
    faqs: [
      {
        q: 'Can stem cells restore vision?',
        a: 'There is no established stem cell treatment that restores vision. Beware of anyone claiming otherwise — we will walk through the actual evidence.',
      },
      {
        q: 'Will you contact my eye doctor?',
        a: 'Yes, with your permission. Coordination is standard practice here.',
      },
      {
        q: 'What if the evidence is weak?',
        a: 'Then we say so, and no plan is offered.',
      },
    ],
  },
  {
    slug: 'vascular-migraine',
    title: 'Vascular Migraine',
    shortTitle: 'Vascular Migraine',
    tagline: 'Structured evaluation and support',
    overview:
      'Migraine management is primarily standard neurological care. Regenerative discussions, where any, are adjunct and evidence-framed.',
    studied:
      'Established migraine care includes lifestyle management and neurologist-guided medication. Regenerative options are not standard care and are discussed only case by case.',
    whoMayConsider: [
      'People with frequent migraine already evaluated by a physician',
      'Those wanting lifestyle and trigger assessment alongside care',
    ],
    whatToExpect:
      'Headache diary review, trigger assessment, blood-pressure and vascular health check, and coordination with your treating doctor.',
    process: [
      'Headache history and diary review',
      'Trigger and vascular assessment',
      'Management plan (standard care first)',
      'Follow-up and adjustment',
    ],
    faqs: [
      {
        q: 'Is migraine curable?',
        a: 'No. Migraine is managed — successfully for most people — with structured, standard care.',
      },
      {
        q: 'Do I need scans?',
        a: 'If you have recent imaging, bring it; otherwise the doctor advises if any are needed.',
      },
      {
        q: 'What is “vascular” migraine?',
        a: 'A term describing migraine with vascular features — the doctor assesses whether it applies to your pattern.',
      },
    ],
  },
  {
    slug: 'developmental-delay',
    title: 'Developmental Delay Support',
    shortTitle: 'Developmental Delay',
    tagline: 'Family-first, therapy-first support',
    overview:
      'Developmental delay support begins with paediatric and therapy-based care. Any regenerative discussion is secondary, evidence-framed and family-centred.',
    studied:
      'Cell therapy research for developmental conditions is early-stage. Established interventions (early intervention programmes, physiotherapy, speech and occupational therapy) are the foundation of progress.',
    whoMayConsider: [
      'Families already engaged with paediatric therapy services',
      'Parents seeking an honest evidence review before considering adjunct options',
    ],
    whatToExpect:
      'A calm, unhurried family consultation reviewing reports and current therapies. The focus is what established care can add — not what unproven treatment promises.',
    process: [
      'Family consultation and reports review',
      'Coordination with paediatric/therapy team',
      'Support plan (therapy-first)',
      'Regular family reviews',
    ],
    faqs: [
      {
        q: 'Will stem cells help my child walk/talk?',
        a: 'No therapy can promise that. Progress comes from consistent established therapies; we explain what the research does and does not show.',
      },
      {
        q: 'Are there trials in India?',
        a: 'If suitable regulated trials exist, we will help you understand eligibility — trials are the appropriate setting for research therapies.',
      },
      {
        q: 'How often should we review?',
        a: 'Typically every 3–6 months alongside your therapy team.',
      },
    ],
  },
  {
    slug: 'de-addiction',
    title: 'De-addiction Support',
    shortTitle: 'De-addiction',
    tagline: 'Supportive care alongside recognised programmes',
    overview:
      'Recovery from substance dependence is led by established de-addiction care: counselling, medical management and family support. Any adjunct regenerative discussion here requires explicit doctor sign-off.',
    studied:
      'No regenerative therapy is an established treatment for dependence. Supportive care focuses on nutrition, sleep, mood and relapse-prevention alongside a recognised programme.',
    needsSignOff: true,
    whoMayConsider: [
      'Adults already engaged (or willing to engage) with a recognised de-addiction programme',
      'Families seeking medically supervised supportive care during recovery',
    ],
    whatToExpect:
      'A confidential consultation and referral to established de-addiction services as the primary path. Supportive care is offered alongside, never instead.',
    process: [
      'Confidential consultation',
      'Referral/coordination with a recognised de-addiction programme',
      'Supportive care plan (nutrition, sleep, mood)',
      'Family-supported follow-up',
    ],
    faqs: [
      {
        q: 'Is stem cell therapy a treatment for addiction?',
        a: 'No. Recovery is led by established de-addiction care. We provide supportive medical care alongside such programmes only.',
      },
      {
        q: 'Is this confidential?',
        a: 'Completely, within medical confidentiality norms.',
      },
      {
        q: 'Do you involve the family?',
        a: 'With consent, family involvement is encouraged and supported.',
      },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* FAQs (full page)                                                    */
/* ------------------------------------------------------------------ */

export const FAQS = [
  {
    q: 'What is stem cell therapy?',
    a: 'It is an approach that uses the body’s own repair cells or their signals to support healing. Some applications (like PRP for certain joint and hair concerns) are established; others are being studied and are considered investigational.',
  },
  {
    q: 'Are these treatments approved?',
    a: 'Established uses follow standard medical practice. Applications beyond approved indications are considered investigational and we follow applicable ICMR and NDCT regulations.',
  },
  {
    q: 'Who decides if a treatment is suitable for me?',
    a: 'Dr. Vijay Bhaskar, after a full consultation and evaluation. Nothing is recommended without reviewing your history and reports.',
  },
  {
    q: 'Are the cells used from my own body?',
    a: 'Often yes (autologous), such as blood for PRP or fat/bone marrow for cell preparations. Donor sources are only used from screened, regulated suppliers where indicated.',
  },
  {
    q: 'Is the procedure painful?',
    a: 'Most procedures are day care under local anaesthesia. Discomfort is usually mild and managed during the procedure.',
  },
  {
    q: 'How much does it cost?',
    a: 'Costs depend on the plan agreed after evaluation. You receive a written estimate before any commitment.',
  },
  {
    q: 'How many sessions will I need?',
    a: 'It varies by therapy and condition. Many plans involve 1–4 sessions with structured reviews.',
  },
  {
    q: 'What results can I expect?',
    a: 'Outcomes vary between individuals. Expectations are documented honestly at consultation — we do not promise results.',
  },
  {
    q: 'Do you offer video consultations?',
    a: 'Yes — in-person and video consultations can be selected when booking.',
  },
  {
    q: 'Where is the clinic located?',
    a: 'Opp. Apollo Hospital, Kondapur, Hyderabad – 500084. Directions and phone numbers are on the Contact page.',
  },
  {
    q: 'Will my records be confidential?',
    a: 'Yes. Your data is handled per our Privacy Policy and India’s DPDP Act 2023.',
  },
] as const;

/* ------------------------------------------------------------------ */
/* Blog seed posts (CMS-driven from Phase 3; seed content below)        */
/* ------------------------------------------------------------------ */

export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
  body: string[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'prp-prf-difference',
    title: 'PRP vs PRF: What’s the difference, in plain language',
    category: 'Regenerative Basics',
    date: '2026-01-12',
    readTime: '4 min',
    excerpt:
      'Both use your blood’s own growth factors — but they are prepared differently and behave differently. Here’s a doctor-reviewed explainer.',
    body: [
      'Platelet-rich plasma (PRP) and platelet-rich fibrin (PRF) both start the same way: a small sample of your own blood. The difference is in how the sample is processed, and what that means for how the growth factors are released.',
      'PRP is spun at higher speeds to concentrate platelets, which are then injected where needed. The growth factors are released relatively quickly over the first days. PRF is spun more gently, without anticoagulant additives, producing a fibrin scaffold that releases growth factors slowly over one to two weeks.',
      'Which is “better” depends on the use. Slower release can suit hair and skin sessions; quicker release has history in joint applications. Your doctor recommends the preparation after assessment — and sets expectations honestly, since both are supportive approaches whose results vary between individuals.',
    ],
  },
  {
    slug: 'what-established-vs-research-means',
    title: '“Established” vs “under research”: why the distinction matters',
    category: 'Patient Education',
    date: '2026-02-02',
    readTime: '5 min',
    excerpt:
      'Regenerative medicine spans everything from routine PRP sessions to early-phase research. Understanding the difference protects you as a patient.',
    body: [
      'Established uses have years of clinical practice and published evidence behind them — PRP for certain joint and hair applications is a good example. Under-research uses are those being studied in trials and early studies, where the honest answer is “promising, but not proven.”',
      'In India, stem cell use beyond approved indications is considered investigational and follows ICMR and NDCT regulations. That is not red tape — it is the framework that protects patients from unproven claims.',
      'At a good clinic, you will always be told which category any recommendation falls into, in writing. If a provider promises reversal or guaranteed results, treat that as a warning sign, not reassurance.',
    ],
  },
  {
    slug: 'diabetic-foot-wounds-support',
    title: 'Diabetic foot wounds: why time and teamwork matter',
    category: 'Diabetes Care',
    date: '2026-02-20',
    readTime: '4 min',
    excerpt:
      'A non-healing diabetic foot wound is an emergency of weeks, not months. What good care looks like, and where regenerative support fits.',
    body: [
      'Diabetic foot ulcers need two things early: offloading and infection control. Everything else — dressings, glucose management, vascular assessment — supports those two priorities.',
      'Regenerative preparations can be added to support the healing environment in wounds that are slow to progress despite good standard care. They complement wound care; they never replace offloading, glucose control or vascular evaluation.',
      'If you have a wound that has not improved in two weeks, do not wait. See a doctor promptly — early, coordinated care is the strongest predictor of healing.',
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Doctor / About / Facility                                           */
/* ------------------------------------------------------------------ */

export const DOCTOR_PROFILE = {
  name: 'Dr. Vijay Bhaskar',
  degrees: 'MBBS, MHSc (Diabetes), MPhil (Stem Cell)',
  role: 'General, Diabetes, Stem Cell and Regenerative Medicine',
  profile:
    'Dr. Vijay Bhaskar practises general medicine with a focus on diabetes and regenerative medicine. His MPhil in Stem Cell research grounding means every regenerative discussion at ReGenM starts with the evidence — what is established, what is under study, and what is realistic for each patient.',
  philosophy:
    '“My job is to tell you what the evidence supports, what it doesn’t, and what your realistic options are — then to look after you either way.”',
  areasOfPractice: [
    'General medicine and primary care',
    'Diabetes and metabolic health',
    'Stem cell and regenerative medicine (established and investigational applications)',
    'PRP/PRF therapies for joints, hair and skin',
    'Day-care procedures',
  ],
  // PENDING: only verified items to be listed; clinic/doctor to supply.
  publications: 'PENDING — verified publications to be listed with the doctor’s sign-off.',
  media: 'PENDING — verified media appearances to be listed with the doctor’s sign-off.',
};

export const ABOUT = {
  story:
    'ReGenM Clinic was founded on a simple observation: patients in Hyderabad were being marketed stem cell therapy with promises, but with no single, credible place to get evaluated, treated and followed up responsibly. ReGenM brings regenerative medicine, aesthetics, genetics and day-care procedures under one roof — with doctor-led evaluation first and honest expectations throughout.',
  vision:
    'To be Hyderabad’s most trusted regenerative medicine clinic — where science is explained plainly, treatments are recommended only when suitable, and patients are partners in every decision.',
  facility:
    'Consultation rooms, a dedicated procedure area and point-of-care processing for autologous preparations, designed for day-care comfort.',
  standards: [
    'Point-of-care processing in a controlled, clean environment',
    'Single-use, sterile consumables for every procedure',
    'Documented consent before every procedure',
    'Autologous (self-derived) sourcing preferred wherever suitable',
    'Investigational applications follow applicable ICMR and NDCT regulations',
  ],
};

export const AESTHETICS_CONTENT = {
  intro:
    'Our aesthetics practice is clinical and evidence-first: PRP and PRF therapies for hair and skin, delivered by a doctor, with realistic expectations documented before you begin.',
  treatments: [
    {
      name: 'Hair PRP / PRF',
      blurb:
        'Growth-factor sessions to support hair retention and density in selected cases of thinning. Typically 3–4 sessions, then maintenance.',
    },
    {
      name: 'Skin PRP / PRF',
      blurb:
        'Skin-quality support — texture and tone — using your own growth factors. Often combined with dermatologist-guided skincare.',
    },
    {
      name: 'Combination Programmes',
      blurb:
        'Structured hair or skin programmes with photos and reviews at every step, so progress is measured rather than guessed.',
    },
  ],
  faqs: [
    {
      q: 'How many sessions will I need?',
      a: 'Most hair programmes start with 3–4 sessions spaced 4–6 weeks apart, followed by maintenance. Skin programmes are similar.',
    },
    {
      q: 'Is there downtime?',
      a: 'Minimal — mild redness for a day is common. Most people return to normal activity immediately.',
    },
    {
      q: 'Are results guaranteed?',
      a: 'No clinic can guarantee aesthetic outcomes. We document realistic expectations before starting; results vary between individuals.',
    },
  ],
};

export const GENETICS_CONTENT = {
  intro:
    'Genetic testing is a powerful tool when it is ordered for the right reason and interpreted responsibly. We provide testing facilitation and counselling — with clear explanation of what a result does and does not mean.',
  services: [
    {
      name: 'Testing Facilitation',
      blurb: 'Appropriate test selection through accredited laboratories, with sample collection coordination.',
    },
    {
      name: 'Pre- and Post-test Counselling',
      blurb: 'What the test can and cannot tell you, before you decide — and what results mean afterwards.',
    },
    {
      name: 'Family Risk Discussion',
      blurb: 'For inherited conditions, structured discussion of what results mean for family members.',
    },
  ],
  note: 'Predictive genetic testing is offered only with counselling, and never as a stand-alone product.',
};

export const DAYCARE_CONTENT = {
  intro:
    'Most of our procedures are day-care: you walk in, are treated in our procedure area, and go home the same day with a written aftercare plan.',
  points: [
    'Local anaesthesia in most cases — no general anaesthesia risk for routine procedures',
    'Single-use sterile consumables',
    'Written aftercare instructions and direct phone access for concerns',
    'Scheduled follow-up before you leave',
  ],
  examples: [
    'PRP/PRF sessions (joints, hair, skin)',
    'Point-of-care autologous cell procedures',
    'Minor wound-care procedures',
    'Blood draws and sample collection for testing',
  ],
};

export const WHY_REGENM = [
  {
    title: 'Doctor-led, always',
    blurb: 'Every consultation, plan and procedure involves Dr. Vijay Bhaskar personally.',
  },
  {
    title: 'Evidence before enthusiasm',
    blurb: 'Established vs investigational is explained in writing, before you decide anything.',
  },
  {
    title: 'Under one roof',
    blurb: 'Regenerative medicine, aesthetics, genetics and day-care procedures in one clinic.',
  },
  {
    title: 'Structured follow-up',
    blurb: 'Progress is measured at scheduled reviews — not left to guesswork.',
  },
  {
    title: 'Sterility standards',
    blurb: 'Controlled processing environment and single-use consumables for every procedure.',
  },
  {
    title: 'Honest pricing',
    blurb: 'Written estimates after evaluation, before any commitment.',
  },
];

export const CLINIC_HOURS = [
  { days: 'Monday – Saturday', hours: '10:00 AM – 7:00 PM' },
  { days: 'Sunday', hours: 'By appointment' },
];
