/**
 * ReGenM Clinic — single source of truth for clinic details.
 * Use exactly as provided by the clinic. Placeholders are marked with
 * `PENDING:` and must be replaced with verified data before launch.
 */

export const CLINIC = {
  name: 'ReGenM Clinic',
  tagline: 'Aesthetics | Stem Cell | Genetics | Day Care Surgeries',
  headline: 'Stem Cell – Your Own Healing Kit',
  positioning:
    'First of its kind in Hyderabad offering complete stem cell solutions and treatments under one roof, along with aesthetics, genetics and day-care procedures.',
  doctor: {
    name: 'Dr. Vijay Bhaskar',
    degrees: 'MBBS, MHSc (Diabetes), MPhil (Stem Cell)',
    role: 'General, Diabetes, Stem Cell and Regenerative Medicine',
  },
  address: {
    line1: 'Opp. Apollo Hospital, Kondapur',
    city: 'Hyderabad',
    pincode: '500084',
    full: 'Opp. Apollo Hospital, Kondapur, Hyderabad – 500084',
  },
  phones: [
    { display: '+91 90306 78234', tel: '+919030678234', whatsapp: '919030678234' },
    { display: '+91 76976 78234', tel: '+917697678234', whatsapp: '917697678234' },
  ],
  whatsappUrl:
    'https://wa.me/919030678234?text=Hi%20ReGenM%20Clinic%2C%20I%20would%20like%20to%20book%20a%20consultation.',
  mapsQuery: 'ReGenM Clinic, Opp Apollo Hospital, Kondapur, Hyderabad 500084',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=Kondapur%2C%20Hyderabad%2C%20Telangana%20500084&output=embed',
  // PENDING: clinic must confirm and verify these numbers before launch.
  registration: {
    clinicRegistration: 'PENDING — clinic registration number to be confirmed',
    councilNumber: 'PENDING — Dr. Vijay Bhaskar medical council number to be confirmed',
  },
} as const;

/** Mandatory footer medical disclaimer — do not edit without sign-off. */
export const MEDICAL_DISCLAIMER =
  'Information on this website is educational and not a substitute for medical advice. Treatment suitability is determined after consultation. Outcomes vary between individuals.';

export const INVESTIGATIONAL_NOTICE =
  'Stem cell therapy beyond approved indications is considered investigational. We follow applicable ICMR and NDCT regulations.';

/**
 * Compliance guardrails.
 * BANNED — never use on the site: "cure", "guaranteed", "100%", "permanent", "detox".
 * EXCLUDED conditions (no pages/claims): cancer treatment (beyond supportive/palliative
 * language reviewed by the doctor), drug-resistant TB, autism, cerebral palsy,
 * hearing loss, "COVID vaccine detox".
 * Approved phrasing: "may help support", "being studied for", "evaluated individually".
 */
export const COMPLIANCE = {
  bannedWords: ['cure', 'guaranteed', '100%', 'permanent', 'detox'],
  excludedConditions: [
    'Cancer treatment',
    'Drug-resistant TB',
    'Autism',
    'Cerebral palsy',
    'Hearing loss',
    'COVID vaccine detox',
  ],
} as const;

/** Compliant phrasing library for therapy copy. */
export const PHRASING = {
  maySupport: 'may help support',
  studiedFor: 'being studied for',
  evaluatedIndividually: 'evaluated individually after consultation',
} as const;

/** Technology & sources explainer (flyer terms, explained in simple language). */
export const TECHNOLOGIES = [
  { id: 'stem-cell', name: 'Stem Cell', blurb: 'The body’s own repair cells, collected and prepared for targeted use.' },
  { id: 'prp', name: 'PRP', blurb: 'Platelet-rich plasma drawn from your blood to support healing.' },
  { id: 'prf', name: 'PRF', blurb: 'Platelet-rich fibrin — a slower-release, next-generation form of PRP.' },
  { id: 'exosomes', name: 'Exosomes', blurb: 'Cell messengers being studied for regenerative signalling.' },
  { id: 'msc', name: 'MSC', blurb: 'Mesenchymal stromal cells, a well-researched stem cell family.' },
  { id: 'adsc', name: 'ADSC', blurb: 'Adipose-derived stem cells, harvested from your own fat tissue.' },
  { id: 'svf', name: 'SVF', blurb: 'Stromal vascular fraction — the regenerative cell mix from fat tissue.' },
  { id: 'esels', name: 'ESELs', blurb: 'ESELs — clinic-prepared regenerative suspensions (doctor to confirm scope).' },
] as const;

/** The four "under one roof" pillars. */
export const PILLARS = [
  {
    id: 'stem-cell',
    title: 'Stem Cell & Regenerative Therapies',
    blurb: 'Stem cell, PRP, PRF and exosome-based programmes, evaluated individually.',
    href: '/therapies',
    image: '/images/lab-cells.jpg',
    alt: 'Scientist reviewing stem cell cultures in a laboratory',
  },
  {
    id: 'aesthetics',
    title: 'Aesthetics',
    blurb: 'PRP/PRF skin and hair treatments with a clinical, evidence-first approach.',
    href: '/aesthetics',
    image: '/images/prp-treatment.jpg',
    alt: 'Clinician performing a laboratory blood test for a PRP preparation',
  },
  {
    id: 'genetics',
    title: 'Genetics',
    blurb: 'Genetic testing and counselling with clear, responsible interpretation.',
    href: '/genetics',
    image: '/images/dna-genetics.jpg',
    alt: 'Golden DNA double helix visual',
  },
  {
    id: 'day-care',
    title: 'Day Care Procedures',
    blurb: 'Minor procedures with same-day discharge and structured follow-up.',
    href: '/day-care',
    image: '/images/daycare-room.jpg',
    alt: 'Modern clinical procedure room',
  },
] as const;

/** Consultation journey (also used on Why ReGenM / Process page later). */
export const CONSULTATION_STEPS = [
  { id: 1, title: 'Consultation', blurb: 'Meet Dr. Vijay Bhaskar to discuss your history and goals.' },
  { id: 2, title: 'Evaluation', blurb: 'Reports, scans and clinical assessment reviewed in detail.' },
  { id: 3, title: 'Personalised Plan', blurb: 'A plan recommended only if suitable — with honest expectations.' },
  { id: 4, title: 'Procedure', blurb: 'Performed under clinic sterility standards, usually as day care.' },
  { id: 5, title: 'Follow-up', blurb: 'Structured reviews to track progress and adjust care.' },
] as const;

/** Organ-system orbit motif from the flyer, redesigned as an interactive graphic. */
export const ORGAN_SYSTEMS = [
  { id: 'bone', label: 'Bone & Joints' },
  { id: 'lungs', label: 'Lungs' },
  { id: 'skin', label: 'Skin & Hair' },
  { id: 'heart', label: 'Heart' },
  { id: 'kidney', label: 'Kidney' },
  { id: 'brain', label: 'Brain & Nerves' },
  { id: 'liver', label: 'Liver' },
  { id: 'fertility', label: 'Fertility & Wellness' },
] as const;
