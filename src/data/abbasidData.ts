export type PageId =
  | 'home'
  | 'residential'
  | 'commercial'
  | 'investments'
  | 'charter'
  | 'about';

export const ASSETS = {
  brandLogo:
    '/assets/aistudio/Gemini_Generated_Image_86v9tt86v9tt86v9_7d172dc3.jfif',
  heroVideo:
    '/assets/aistudio/WhatsApp_Video_2026-11-22_at_5.12.32_PM_fee15526.mp4',
  heroArchitectural:
    '/src/assets/images/hero_architectural_monochrome_1795261460124.jpg',
  founderPortrait:
    '/src/assets/images/founder_portrait_abbasi.jpg',
  residentialLuxury:
    '/src/assets/images/division_residential_luxury_1795261477516.jpg',
  commercialEstate:
    '/src/assets/images/division_commercial_estate_1795261470825.jpg',
  investmentSkyline:
    '/src/assets/images/division_investment_skyline_1795261553994.jpg',
  conversionSite:
    '/src/assets/images/investment_conversion_site_1795261549963.jpg',
} as const;

export interface DivisionItem {
  id: PageId;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  ctaLabel: string;
  image: string;
  imageAlt: string;
}

export const THREE_DIVISIONS: DivisionItem[] = [
  {
    id: 'residential',
    index: '01',
    title: 'Residential Management',
    subtitle: 'Staged Lettings & Full Care',
    description:
      'Staged services from tenant finding and referencing to rent collection, inspections, and full management.',
    ctaLabel: 'View Residential',
    image: ASSETS.residentialLuxury,
    imageAlt: 'Monochrome contemporary British residential apartment interior with architectural sunlight',
  },
  {
    id: 'commercial',
    index: '02',
    title: 'Commercial Management',
    subtitle: 'Asset Integrity & Lease Discipline',
    description:
      'Lease administration, service charges, inspections, compliance coordination, and vacant asset care.',
    ctaLabel: 'View Commercial',
    image: ASSETS.commercialEstate,
    imageAlt: 'Monochrome limestone and glass commercial high-street parade and office facade',
  },
  {
    id: 'investments',
    index: '03',
    title: 'Investment & Acquisitions',
    subtitle: 'Evidenced Sourcing & Off-Market',
    description:
      'High-yield commercial, residential, development and off-market opportunities, rigorously evidenced.',
    ctaLabel: 'View Investments',
    image: ASSETS.investmentSkyline,
    imageAlt: 'Monochrome architectural skyline of Salford Quays waterfront buildings',
  },
];

export interface PricingTier {
  id: 'essential' | 'complete' | 'premier';
  name: string;
  priceLabel: string;
  tagline: string;
  highlighted?: boolean;
  highlightNote?: string;
  inclusions: string[];
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'essential',
    name: 'Essential',
    priceLabel: 'Staged Fee · On Schedule',
    tagline: 'Individual services and tenant introduction',
    inclusions: [
      'Marketing & enquiry handling',
      'Referencing, ID & Right to Rent checks',
      'Tenancy documentation',
      'Inventory, check-in & key handover',
    ],
  },
  {
    id: 'complete',
    name: 'Complete',
    priceLabel: 'Most Selected · Full Admin',
    tagline: 'Letting, rent collection and administration',
    highlighted: true,
    highlightNote: 'Most Selected',
    inclusions: [
      'Everything in Essential',
      'Rent collection & financial statements',
      'Arrears monitoring & communication',
      'Landlord and tenant liaison',
    ],
  },
  {
    id: 'premier',
    name: 'Premier',
    priceLabel: 'Comprehensive · End-to-End',
    tagline: 'Comprehensive management, repairs & maintenance',
    inclusions: [
      'Everything in Complete',
      'Inspections & condition monitoring',
      'Maintenance & contractor coordination',
      'Renewals, reporting & compliance assistance',
    ],
  },
];

export interface ResidentialStage {
  index: string;
  kicker: string;
  title: string;
  items: string[];
}

export const RESIDENTIAL_STAGES: ResidentialStage[] = [
  {
    index: '01',
    kicker: 'Tenant Finding',
    title: 'Tenant Finding & Referencing',
    items: [
      'Property marketing and advertising',
      'Enquiry handling and prospective tenant communication',
      'Tenant selection and suitability assessment',
      'Referencing and identity checks',
      'Right to Rent checks where applicable',
      'Preparation and coordination of tenancy documentation',
    ],
  },
  {
    index: '02',
    kicker: 'Commencement',
    title: 'Tenant Introduction & Move-In Service',
    items: [
      'Everything included in Tenant Finding & Referencing',
      'Preparation and coordination of tenancy commencement',
      'Inventory and schedule of condition',
      'Check-in arrangements and key handover',
      'Initial property condition reporting',
      'Guidance for tenants concerning responsibilities & property use',
    ],
  },
  {
    index: '03',
    kicker: 'Financial Admin',
    title: 'Rent Collection & Administration',
    items: [
      'Rent collection and payment monitoring',
      'Rent statements and structured financial records',
      'Arrears monitoring and appropriate communication',
      'Ongoing liaison between landlords and tenants',
      'Coordination of relevant tenancy administration',
    ],
  },
  {
    index: '04',
    kicker: 'Comprehensive',
    title: 'Full Residential Property Management',
    items: [
      'Day-to-day tenant management, rent collection & monitoring',
      'Routine property inspections and condition monitoring',
      'Maintenance reporting, repairs & contractor coordination',
      'Tenancy renewals, administration & landlord reporting',
      'Assistance with compliance monitoring & documentation',
    ],
  },
];

export interface PackageMatrixRow {
  feature: string;
  essential: 'Included' | 'Add-on' | 'Not Included';
  complete: 'Included' | 'Add-on' | 'Not Included';
  premier: 'Included' | 'Add-on' | 'Not Included';
}

export const PACKAGE_MATRIX: PackageMatrixRow[] = [
  {
    feature: 'Marketing, enquiry handling & tenant selection',
    essential: 'Included',
    complete: 'Included',
    premier: 'Included',
  },
  {
    feature: 'Referencing, ID & Right to Rent checks',
    essential: 'Included',
    complete: 'Included',
    premier: 'Included',
  },
  {
    feature: 'Tenancy documentation, inventory & check-in',
    essential: 'Included',
    complete: 'Included',
    premier: 'Included',
  },
  {
    feature: 'Rent collection, statements & arrears monitoring',
    essential: 'Not Included',
    complete: 'Included',
    premier: 'Included',
  },
  {
    feature: 'Ongoing landlord & tenant liaison',
    essential: 'Not Included',
    complete: 'Included',
    premier: 'Included',
  },
  {
    feature: 'Periodic property inspections & condition reports',
    essential: 'Add-on',
    complete: 'Add-on',
    premier: 'Included',
  },
  {
    feature: 'Repairs, maintenance & contractor coordination',
    essential: 'Add-on',
    complete: 'Add-on',
    premier: 'Included',
  },
  {
    feature: 'Renewals, structured reporting & compliance monitoring assistance',
    essential: 'Not Included',
    complete: 'Add-on',
    premier: 'Included',
  },
];

export interface BespokeService {
  id: string;
  name: string;
  price: number;
  desc: string;
}

export const BESPOKE_SERVICES: BespokeService[] = [
  {
    id: 'ref',
    name: 'Tenant referencing & Right to Rent check',
    price: 95,
    desc: 'Comprehensive identity, credit, employer, and prior landlord verification.',
  },
  {
    id: 'insp',
    name: 'Standalone property inspection & report',
    price: 120,
    desc: 'Photographic condition audit with actionable maintenance summary.',
  },
  {
    id: 'inv',
    name: 'Inventory & schedule of condition',
    price: 145,
    desc: 'Detailed room-by-room baseline record to protect deposits fairly.',
  },
  {
    id: 'chk',
    name: 'Check-in / check-out & key handover',
    price: 110,
    desc: 'Meter readings, key sign-off, and tenant guidance at move-in or exit.',
  },
  {
    id: 'mnt',
    name: 'One-off maintenance coordination',
    price: 85,
    desc: 'Sourcing quotes, instructing vetted contractors, and verifying completion.',
  },
  {
    id: 'cmp',
    name: 'Property compliance administration',
    price: 90,
    desc: 'Coordinating Gas Safe, EICR, EPC renewals and prescribed documentation.',
  },
];

export const COMMERCIAL_DISCIPLINES = [
  {
    index: '01',
    title: 'Commercial Property Management',
    desc: 'End-to-end operational oversight tailored to single assets or multi-let estates.',
  },
  {
    index: '02',
    title: 'Landlord & Tenant Liaison',
    desc: 'Structured, professional communication protecting long-term commercial relationships.',
  },
  {
    index: '03',
    title: 'Rent Collection & Arrears Monitoring',
    desc: 'Timely invoicing, rent roll tracking, and disciplined arrears escalation.',
  },
  {
    index: '04',
    title: 'Lease Administration & Key Dates',
    desc: 'Tracking rent reviews, break clauses, renewals, and tenant covenant obligations.',
  },
  {
    index: '05',
    title: 'Service Charge Administration',
    desc: 'Transparent budgeting, apportionment, and reconciliation where contractually agreed.',
  },
  {
    index: '06',
    title: 'Inspections & Condition Monitoring',
    desc: 'Scheduled site visits documenting fabric condition and repairing covenants.',
  },
  {
    index: '07',
    title: 'Maintenance & Contractors',
    desc: 'Coordinating vetted contractors for planned preventative and reactive works.',
  },
  {
    index: '08',
    title: 'Compliance Coordination',
    desc: 'Fire, asbestos, and health & safety coordination with responsibilities defined by contract.',
  },
  {
    index: '09',
    title: 'Vacant Property & Security Checks',
    desc: 'Regular void inspections, utility monitoring, and insurer-compliant security logs.',
  },
  {
    index: '10',
    title: 'Acquisitions & Disposals Support',
    desc: 'Practical guidance on buying, repositioning, or disposing of commercial assets.',
  },
];

export interface CommercialSector {
  name: string;
  summary: string;
  points: string[];
}

export const INITIAL_COMMERCIAL_SECTORS: CommercialSector[] = [
  {
    name: 'Retail',
    summary: 'High-street parades, neighbourhood shops, and destination retail units.',
    points: [
      'FRI lease covenant monitoring & shopfront upkeep',
      'Rent review & break-date diary management',
      'Service charge reconciliation for shared parades',
    ],
  },
  {
    name: 'Offices',
    summary: 'Multi-let regional office suites and self-contained business premises.',
    points: [
      'Common-part maintenance, cleaning & M&E contracts',
      'Fire risk assessment & statutory compliance logs',
      'Tenant liaison and lease renewal negotiations',
    ],
  },
  {
    name: 'Industrial',
    summary: 'Light industrial workshops, trade counters, and storage estates.',
    points: [
      'Yard, estate road, and roof condition inspections',
      'Dilapidations tracking at lease expiry',
      'Insurer-compliant vacant unit security checks',
    ],
  },
  {
    name: 'Mixed Use',
    summary: 'Ground-floor commercial premises with residential upper parts.',
    points: [
      'Clean separation of commercial leases & residential ASTs',
      'Apportioned building insurance and communal repairs',
      'Single consolidated owner financial reporting',
    ],
  },
  {
    name: 'Hospitality',
    summary: 'Restaurants, cafés, and boutique leisure premises.',
    points: [
      'Extraction, grease-trap, and fire compliance coordination',
      'Rent deposit deed administration',
      'Acquisitions and lease assignment support',
    ],
  },
];

export const COMMERCIAL_CASE_STUDIES = [
  {
    slot: 'Case Study 01',
    sector: 'Retail · High-Street Parade',
    title: 'Multi-Unit Neighbourhood Retail Parade',
    scope:
      'Full lease administration, rent collection, FRI repairing covenant monitoring, and service charge reconciliation across 6 ground-floor retail units.',
    outcome:
      'Structured arrears reduction, timely rent review settlements, and documented compliance audit trail.',
    image: ASSETS.commercialEstate,
  },
  {
    slot: 'Case Study 02',
    sector: 'Offices · Multi-Let Suite',
    title: 'Regional Commercial Office Building',
    scope:
      'Common-area maintenance coordination, contractor tenders, fire safety log coordination, and quarterly owner reporting.',
    outcome:
      'Improved tenant retention through clear communication and predictable service charge budgeting.',
    image: ASSETS.heroArchitectural,
  },
  {
    slot: 'Case Study 03',
    sector: 'Mixed Use · Commercial & Upper Parts',
    title: 'Mixed-Use Urban Block Management',
    scope:
      'Integrated management separating commercial ground-floor leases from residential upper-floor tenancies and vacant unit security.',
    outcome:
      'Unified owner reporting across both divisions with zero overlap in compliance responsibility.',
    image: ASSETS.conversionSite,
  },
];

export interface InvestmentListing {
  id: number;
  type: 'Commercial' | 'Residential' | 'Development' | 'High-Yield' | 'Off-Market';
  location: string;
  title: string;
  price: number;
  priceText: string;
  rentAnnual: number;
  rentText: string;
  grossYield: number;
  netYield: number;
  desc: string;
  features: string[];
  gallery: {
    label: string;
    image: string;
    caption: string;
  }[];
}

export const INVESTMENT_LISTINGS: InvestmentListing[] = [
  {
    id: 1,
    type: 'Commercial',
    location: 'Greater Manchester',
    title: 'High-Street Mixed Commercial Parade',
    price: 425000,
    priceText: '£425,000',
    rentAnnual: 34850,
    rentText: '£34,850 pa (verified)',
    grossYield: 8.2,
    netYield: 7.4,
    desc: 'Freehold parade comprising three established ground-floor retail covenants with self-contained upper office suites. Verified rent roll with staggered lease expiries.',
    features: [
      'Freehold title with 3 commercial tenants',
      'Verified passing rent £34,850 pa',
      'FRI repairing terms on ground floor',
      'Strong neighbourhood footfall & transport links',
    ],
    gallery: [
      {
        label: '01 Exterior',
        image: ASSETS.commercialEstate,
        caption: 'Primary high-street elevation with three active retail frontages.',
      },
      {
        label: '02 Interior',
        image: ASSETS.residentialLuxury,
        caption: 'Refurbished upper-floor suite specification and natural daylighting.',
      },
      {
        label: '03 District',
        image: ASSETS.investmentSkyline,
        caption: 'Greater Manchester transport corridor and surrounding regeneration zone.',
      },
    ],
  },
  {
    id: 2,
    type: 'Residential',
    location: 'Salford, Greater Manchester',
    title: 'Tenanted Residential Investment Block',
    price: 295000,
    priceText: '£295,000',
    rentAnnual: 22125,
    rentText: '£22,125 pa (verified)',
    grossYield: 7.5,
    netYield: 6.3,
    desc: 'Well-maintained 3-unit residential block fully let on ASTs with documented compliance history, strong tenant retention, and immediate income from day one.',
    features: [
      '3 self-contained one-bed apartments',
      '100% occupancy with verified payment history',
      'EPC Band C across all units',
      'Managed turnkey option available via Abbasid',
    ],
    gallery: [
      {
        label: '01 Exterior',
        image: ASSETS.investmentSkyline,
        caption: 'Salford waterfront residential district with strong commuter demand.',
      },
      {
        label: '02 Interior',
        image: ASSETS.residentialLuxury,
        caption: 'Self-contained apartment interior specification with full compliance record.',
      },
      {
        label: '03 District',
        image: ASSETS.heroArchitectural,
        caption: 'Immediate access to Salford Quays, MediaCityUK, and Manchester city centre.',
      },
    ],
  },
  {
    id: 3,
    type: 'Development',
    location: 'Lancashire / North West',
    title: 'Upper-Floor Conversion Opportunity',
    price: 540000,
    priceText: 'Indicative £540,000',
    rentAnnual: 48600,
    rentText: 'Projected £48,600 pa (post-works)',
    grossYield: 9.0,
    netYield: 7.8,
    desc: 'Town-centre commercial building with vacant upper floors suited to residential conversion, subject to planning permission and independent architectural appraisal.',
    features: [
      'Prime corner frontage with separate upper access',
      'Existing ground-floor retail income in place',
      'Clear value-add development angle (STP)',
      'Off-market introduction with site pack',
    ],
    gallery: [
      {
        label: '01 Exterior',
        image: ASSETS.conversionSite,
        caption: 'Prominent stone corner building with tall upper-floor architectural bays.',
      },
      {
        label: '02 Interior',
        image: ASSETS.residentialLuxury,
        caption: 'Indicative residential conversion spatial envelope and light wells.',
      },
      {
        label: '03 District',
        image: ASSETS.commercialEstate,
        caption: 'Established town-centre commercial street frontage and amenities.',
      },
    ],
  },
  {
    id: 4,
    type: 'High-Yield',
    location: 'Preston, Lancashire',
    title: 'Licensed 6-Bed Professional HMO',
    price: 265000,
    priceText: '£265,000',
    rentAnnual: 25970,
    rentText: '£25,970 pa (verified)',
    grossYield: 9.8,
    netYield: 7.9,
    desc: 'Fully licensed, modernised professional house share close to hospital and city amenities. Evidenced tenancy schedule and current fire/electrical certifications.',
    features: [
      'Current 5-year HMO licence in place',
      '6 en-suite rooms let to working professionals',
      'Verified rent roll & utility breakdown',
      'Strong year-round rental demand',
    ],
    gallery: [
      {
        label: '01 Interior',
        image: ASSETS.residentialLuxury,
        caption: 'Modernised communal lounge and specification for professional tenants.',
      },
      {
        label: '02 Exterior',
        image: ASSETS.conversionSite,
        caption: 'Substantial traditional masonry period terrace close to city amenities.',
      },
      {
        label: '03 District',
        image: ASSETS.investmentSkyline,
        caption: 'High-demand North West employment and hospital corridor.',
      },
    ],
  },
  {
    id: 5,
    type: 'Off-Market',
    location: 'Bolton / North West',
    title: 'Discreet Industrial Workshop Estate',
    price: 680000,
    priceText: 'Indicative £680,000',
    rentAnnual: 57800,
    rentText: '£57,800 pa (verified)',
    grossYield: 8.5,
    netYield: 7.9,
    desc: 'Confidential off-market disposal of 5 light-industrial units with gated yard, long-standing local trade tenants, and reversionary rent review potential.',
    features: [
      '5 light-industrial units with roller shutters',
      'Low historical void rate',
      'Direct owner introduction — not on portals',
      'Full lease pack available upon NDA/registration',
    ],
    gallery: [
      {
        label: '01 Exterior',
        image: ASSETS.heroArchitectural,
        caption: 'Structured commercial asset elevation — confidential site photos issued under NDA.',
      },
      {
        label: '02 Estate',
        image: ASSETS.commercialEstate,
        caption: 'Direct arterial access and gated trade-counter courtyard layout.',
      },
      {
        label: '03 Region',
        image: ASSETS.investmentSkyline,
        caption: 'North West M61 / Greater Manchester logistics catchment.',
      },
    ],
  },
  {
    id: 6,
    type: 'Commercial',
    location: 'Blackburn, Lancashire',
    title: 'Corner Mixed-Use Retail & Flats',
    price: 340000,
    priceText: '£340,000',
    rentAnnual: 28560,
    rentText: '£28,560 pa (verified)',
    grossYield: 8.4,
    netYield: 7.3,
    desc: 'Prominent corner freehold combining a long-leased ground-floor pharmacy/retail unit with two refurbished two-bedroom flats above.',
    features: [
      'Diversified commercial & residential income',
      '10-year commercial lease with 5-year review',
      'Separate access & meters for upper flats',
      'Verified passing rent £28,560 pa',
    ],
    gallery: [
      {
        label: '01 Exterior',
        image: ASSETS.conversionSite,
        caption: 'Corner freehold retail frontage with independent residential entrance.',
      },
      {
        label: '02 Interior',
        image: ASSETS.residentialLuxury,
        caption: 'Refurbished upper two-bedroom residential apartment.',
      },
      {
        label: '03 Parade',
        image: ASSETS.commercialEstate,
        caption: 'High-visibility Blackburn commercial thoroughfare.',
      },
    ],
  },
];

export const SOURCING_STEPS = [
  {
    index: '01',
    title: 'Brief & Criteria',
    desc: 'We record your budget, target geography, asset class, risk appetite, and realistic yield expectations.',
  },
  {
    index: '02',
    title: 'Evidenced Sourcing & Due Diligence',
    desc: 'Opportunities are screened for lease evidence, verified rent rolls, and realistic net yield qualifications.',
  },
  {
    index: '03',
    title: 'Discreet Introduction & Support',
    desc: 'Direct viewings, clear documentation packs, and post-acquisition management onboarding if required.',
  },
];

export const CHARTER_PRINCIPLES = [
  {
    index: '01',
    title: 'Fair & Respectful Treatment',
    desc: 'Treating landlords and tenants fairly, professionally, and respectfully in every interaction.',
  },
  {
    index: '02',
    title: 'Clear & Timely Communication',
    desc: 'Plain English updates, honest timelines, and responsive channels without jargon.',
  },
  {
    index: '03',
    title: 'Safe & Suitable Accommodation',
    desc: 'Promoting properly maintained, habitable homes that meet appropriate UK living standards.',
  },
  {
    index: '04',
    title: 'Legal & Regulatory Monitoring',
    desc: 'Keeping abreast of evolving statutory duties and advising clients clearly on compliance.',
  },
  {
    index: '05',
    title: 'Prompt Maintenance Response',
    desc: 'Addressing reported maintenance issues promptly, proportionately, and with clear tracking.',
  },
  {
    index: '06',
    title: 'Accurate Records & Reporting',
    desc: 'Maintaining thorough inventories, rent statements, inspection logs, and audit-ready files.',
  },
  {
    index: '07',
    title: 'Responsible Disagreement Resolution',
    desc: 'Acting impartially, calmly, and constructively whenever disputes or deposit questions arise.',
  },
  {
    index: '08',
    title: 'Respecting Rights & Responsibilities',
    desc: 'Upholding the contractual and statutory rights—and obligations—of all parties equally.',
  },
];

export const CHARTER_MATRIX = [
  {
    index: '01',
    party: "Abbasid's Commitment",
    shortSummary:
      'Fair, professional, transparent management. We never promise a standard of service that depends on cooperation we cannot control.',
    points: [
      'Provide structured, transparent management',
      'Communicate promptly with both owners and tenants',
      'Maintain accurate rent, inspection & repair records',
      'Coordinate qualified contractors fairly',
      'Never over-promise beyond our control',
    ],
  },
  {
    index: '02',
    party: "The Landlord's Commitment",
    shortSummary:
      'Maintain a safe, compliant property, fund necessary repairs, and receive clear reporting and confidence that your asset is protected.',
    points: [
      'Provide a safe, suitable, and legally compliant property',
      'Fund necessary repairs and safety certifications promptly',
      'Meet statutory UK housing and deposit obligations',
      'Cooperate with reasonable maintenance recommendations',
      "Respect tenants' quiet enjoyment of their home",
    ],
  },
  {
    index: '03',
    party: "The Tenant's Commitment",
    shortSummary:
      'Respect and care for the home you live in, report issues promptly, and receive dignified treatment and timely maintenance responses.',
    points: [
      'Care for the property respectfully as a home',
      'Pay rent on time in accordance with the tenancy',
      'Report repairs and maintenance concerns promptly',
      'Allow reasonable access for inspections and safety checks',
      'Uphold the terms of the tenancy agreement',
    ],
  },
];

export const RESOLUTION_WORKFLOW = [
  {
    step: 'Step 01',
    title: 'Report & Log',
    desc: 'Every maintenance request or concern is date-stamped, categorised by urgency, and acknowledged promptly.',
  },
  {
    step: 'Step 02',
    title: 'Transparent Assessment',
    desc: 'Evidence, photos, and lease/tenancy terms are reviewed impartially with clear cost estimates where needed.',
  },
  {
    step: 'Step 03',
    title: 'Fair Action',
    desc: 'Approved contractors are instructed or a balanced resolution proposal is communicated to both parties.',
  },
  {
    step: 'Step 04',
    title: 'Documented Closure',
    desc: 'Completion records, invoices, and confirmation notes are archived for full transparency and auditability.',
  },
];

export const FOUNDER_AFFILIATIONS = [
  'BBC Radio & Television',
  'Friends of the Earth Board',
  'BBC Children in Need',
  'Help the Aged',
  "The Prince's Trust",
  "St George's House, Windsor",
  'Salford College Governor',
  'Leeds Metropolitan University',
];

export const FOUNDER_HOME_STATS = [
  { value: '£140', label: 'Auction Flat 1998' },
  { value: '£6.49m', label: 'BBC Children in Need Committee' },
  { value: 'BA, MBA', label: 'Salford & UEL' },
  { value: '35+ Yrs', label: 'Public & Civic Service' },
];

export const FOUNDER_ABOUT_STATS = [
  {
    value: '£140',
    label: 'Price paid at auction for a Salford flat, reported nationally in 1998.',
  },
  {
    value: '£6.49m',
    label:
      'Distributed to 170 North West projects by the BBC Children in Need committee he served on.',
  },
  {
    value: '£1,000',
    label: 'Granada Television Educational Award in recognition of determination, 1995.',
  },
  {
    value: '£302',
    label: 'Raised for Help the Aged running the BUPA Great North Run, 2007.',
  },
];

export interface PressClipping {
  id: string;
  publication: string;
  date: string;
  category: string;
  title: string;
  byline: string;
  meta: string;
  caption: string;
  details: string;
  excerpt: string;
}

export const PRESS_CLIPPINGS: PressClipping[] = [
  {
    id: 'press-0',
    publication: 'Observer News and Advertising',
    date: 'Thursday, 26 February 1998',
    category: 'National Press · 26 February 1998',
    title: "Unemployed graduate who snapped up the country's cheapest flat",
    byline: 'By Rob McNeil',
    meta: 'Observer News and Advertising — Page 4 Feature (26 February 1998)',
    caption:
      '26 February 1998. "Unemployed graduate who snapped up the country\'s cheapest flat".',
    details:
      'Documents how Waqar Ahmed Abbasi, after receiving hundreds of job rejection letters as a media studies graduate, travelled to Manchester and purchased a one-bedroom flat in Salford at auction for £140—reported nationally as one of the cheapest property purchases in the country.',
    excerpt:
      'After hundreds of applications as a media studies graduate, Waqar travelled to a Manchester auction room and secured a Salford one-bedroom leasehold flat for £140.',
  },
  {
    id: 'press-1',
    publication: 'News of the World',
    date: '22 February 1998',
    category: 'National Press · 22 February 1998',
    title: "FLAT'S SUCH A BARGAIN AT JUST £140",
    byline: 'News of the World · Page 22',
    meta: 'News of the World — National Report (22 February 1998)',
    caption: '22 February 1998. "Flat\'s such a bargain at just £140".',
    details:
      "National coverage highlighting Waqar's careful auction preparation, identifying that arrears had been settled and securing a full one-bedroom leasehold flat in Salford for £140—launching a lifelong practical involvement in UK property.",
    excerpt:
      'Careful pre-auction due diligence established that historic arrears had been resolved, turning a £140 hammer bid into a lasting practical education in property.',
  },
  {
    id: 'press-2',
    publication: 'Salford Advertiser',
    date: 'The Lowry Feature',
    category: 'Community Press · Salford Advertiser',
    title: "It's a rap, as kids celebrate culture",
    byline: 'By Ben Murch',
    meta: 'Salford Advertiser — Feature at The Lowry',
    caption:
      '"It\'s a rap, as kids celebrate culture". Waqar Abbasi, Salford Link operations manager, with young people at the Lowry.',
    details:
      "Highlights Waqar Abbasi in his role as Salford Link Operations Manager, bringing young people together at The Lowry for cultural workshops supported by Salford Children's Fund and National Children's Homes (NCH).",
    excerpt:
      'Waqar Abbasi, Salford Link Operations Manager, coordinated youth cultural workshops at The Lowry with Salford Children’s Fund and NCH.',
  },
];

export interface OfficialDocument {
  id: string;
  category: 'academic' | 'broadcast' | 'charity';
  badge: string;
  date: string;
  issuer: string;
  title: string;
  caption: string;
  summary: string;
  details: string;
  signatory: string;
}

export const OFFICIAL_DOCUMENTS: OfficialDocument[] = [
  {
    id: 'doc-1',
    category: 'academic',
    badge: 'Academic Degree',
    date: '14 July 1997',
    issuer: 'The University of Salford',
    title: 'BA (Hons) Television and Radio',
    caption: 'University of Salford, 14 July 1997',
    summary:
      'Awarded Bachelor of Arts with Second Class Honours (Division Two) in Television and Radio.',
    details:
      'Official degree certificate conferred by The University of Salford on 14 July 1997: "This is to certify that Waqar Ahmed Abbasi has been awarded the degree of Bachelor of Arts with Second Class Honours Division Two in Television and Radio." Signed by the Registrar & Vice-Chancellor.',
    signatory: 'Registrar & Vice-Chancellor',
  },
  {
    id: 'doc-2',
    category: 'academic',
    badge: 'Postgraduate Degree',
    date: '23 June 2005',
    issuer: 'University of East London',
    title: 'Master of Business Administration (MBA)',
    caption: 'University of East London, 23 June 2005',
    summary:
      'Duly admitted to the degree of Master of Business Administration following an approved programme in Ethnic Minority Capacity Building.',
    details:
      'Official degree certificate conferred by the University of East London on 23 June 2005, signed by Alan Ingle, Vice-Chancellor.',
    signatory: 'Alan Ingle, Vice-Chancellor',
  },
  {
    id: 'doc-3',
    category: 'charity',
    badge: 'Official Letter of Thanks',
    date: '10 February 2010',
    issuer: 'BBC Children in Need',
    title: 'BBC Children in Need — Letter of Thanks',
    caption: 'Letter of thanks, 10 February 2010',
    summary:
      'Recognised for essential grant-making service on the North West committee distributing £6,492,487 to 170 projects.',
    details:
      'Official letterhead dated 10 February 2010 from BBC Children in Need (North of England) thanking Waqar Abbasi for his essential role on the North West committee that distributed £6,492,487.00 to 170 community projects.',
    signatory: 'BBC Children in Need · North of England',
  },
  {
    id: 'doc-4',
    category: 'broadcast',
    badge: 'Educational Award Letter',
    date: '1 March 1995',
    issuer: 'Granada Television',
    title: 'Granada Television — £1,000 Educational Award',
    caption: '£1,000 educational award, 1 March 1995',
    summary:
      'Formal 1995 award letter praising determination to complete his task and awarding £1,000.',
    details:
      "Typed award letter dated 1 March 1995 on Granada Television stationery, sent c/o Centre for Media, Performance & Communications (University College Salford), praising Waqar's determination and awarding £1,000. Signed by Sara Henry, Head of Personnel.",
    signatory: 'Sara Henry, Head of Personnel',
  },
  {
    id: 'doc-5',
    category: 'broadcast',
    badge: 'BBC1 Broadcast Credit',
    date: '17 February 1997',
    issuer: 'BBC Everyman · BBC North',
    title: 'BBC Everyman — "Imran\'s Final Test"',
    caption: "Urdu to English translation, Imran's Final Test, 1997",
    summary:
      'Commissioned by BBC Everyman (BBC North) for Urdu-to-English translation on BBC1\'s "Imran\'s Final Test" (Monday 17 February 1997, 10:40pm).',
    details:
      'Broadcast programme card and BBC North / Everyman credit documenting Waqar Abbasi\'s commissioned Urdu-to-English translation work for the BBC1 documentary "Imran\'s Final Test", broadcast 17 February 1997.',
    signatory: 'BBC North · Everyman Commissioning',
  },
  {
    id: 'doc-6',
    category: 'charity',
    badge: 'Fundraising Certificate',
    date: '2007',
    issuer: 'Help the Aged',
    title: 'Help the Aged — BUPA Great North Run 2007',
    caption: 'BUPA Great North Run 2007, £302 raised',
    summary:
      'Official fundraising certificate thanking Waqar Abbasi for running the BUPA Great North Run and raising £302.',
    details:
      'Official certificate bearing the "HELP THE AGED WE WILL" banner thanking Waqar Abbasi for completing the BUPA Great North Run 2007 and raising a total of £302, signed by Miranda Harman, Running Events Fundraiser.',
    signatory: 'Miranda Harman, Running Events Fundraiser',
  },
];

export interface TimelineMilestone {
  year: string;
  category: 'property' | 'media' | 'civic' | 'charity';
  title: string;
  desc: string;
}

export const CAREER_TIMELINE: TimelineMilestone[] = [
  {
    year: '1983–84',
    category: 'charity',
    title: 'Early community service, Rawalpindi',
    desc: 'Merit certificates from the Rawalpindi Eye Donors Organization (Holy Family Hospital) for services at free eye camps, including Gujar Khan and Kahuta. Pakistan Scouts examination card, Islamabad.',
  },
  {
    year: '1988',
    category: 'civic',
    title: 'Selected for national athletics',
    desc: 'Reported in The Muslim (Islamabad, 18 March 1988) among athletes selected for a national athletics camp. Pass for the XXII National Games of Pakistan, 1988.',
  },
  {
    year: '1989–90',
    category: 'charity',
    title: 'Canada World Youth exchange',
    desc: 'Took part in the Pak-Canada World Youth Exchange Programme certified by the Pakistan Ministry of Education. Covered by The Scotia Sun (Nova Scotia, Aug 1989), made a member of the Order of Good Time, and thanked by CIGO Radio, Port Hawkesbury.',
  },
  {
    year: '1993',
    category: 'media',
    title: 'BBC Radio training',
    desc: 'Accepted onto BBC Radio Training Core Skills 1 (March–April) and Core Skills 2 (December) through BBC Wiltshire Sound.',
  },
  {
    year: '1994',
    category: 'media',
    title: 'Access to degree study & BBC news training',
    desc: 'Hampshire Access Course certificate from Swindon College (July 1994). News Awareness course with BBC Radio Bristol. Nominated Best Radio Journalist (Male), BBC Wiltshire, at the Asian Film Academy Media Community Awards 1994.',
  },
  {
    year: '1995',
    category: 'media',
    title: 'Granada Television £1,000 award',
    desc: "Awarded £1,000 by Granada Television's Educational Awards (1 March 1995) in recognition of his determination to complete his task while studying at University College Salford.",
  },
  {
    year: '1996–97',
    category: 'media',
    title: 'BBC North & BBC Everyman',
    desc: 'Placed on BBC North\'s register of casual workers (Oct 1996). Commissioned by BBC Everyman to translate Urdu to English for "Imran\'s Final Test" (BBC1, 17 Feb 1997). Passes for BBC Music Live 97 and Golden Jubilee celebrations.',
  },
  {
    year: '1997',
    category: 'civic',
    title: 'BA (Hons) Television and Radio',
    desc: 'Awarded Bachelor of Arts (Second Class Honours, Division Two) in Television and Radio, University of Salford (14 July 1997). Judge at Oldham Curry Chef of the Year and worked with BBC Radio Lancashire Asian programmes.',
  },
  {
    year: '1998',
    category: 'property',
    title: 'The Salford flat that cost £140',
    desc: "Bought a one-bedroom Salford flat at auction for £140—reported nationally in the Observer (26 Feb 1998) as the country's cheapest flat and in News of the World (22 Feb 1998). Honoured at Volunteers Week (Dec 1998).",
  },
  {
    year: '1999–2000',
    category: 'media',
    title: 'BBC staff & Radio Lancashire',
    desc: 'Held BBC staff (1999) and BBC freelance staff (2000) passes. Part of the BBC Radio Lancashire Asian programmes team (May 2000). Progress Trust work covered in the Manchester Image (May 1999).',
  },
  {
    year: '2001–02',
    category: 'civic',
    title: 'Public service & education roles',
    desc: "Census 2001 District Manager authority card. Residential Officer at Leeds Metropolitan University (2002). Salford Link operations manager (Salford Advertiser). Roles with Social Services, Blackburn with Darwen, The Prince's Trust, and Governor of Salford College.",
  },
  {
    year: '2005',
    category: 'civic',
    title: 'MBA, University of East London',
    desc: 'Awarded Master of Business Administration, University of East London (23 June 2005), following a programme in Ethnic Minority Capacity Building. Thanked in the Year of the Volunteer 2005 by BEHAF.',
  },
  {
    year: '2006–10',
    category: 'charity',
    title: 'Boards, Help the Aged & BBC Children in Need',
    desc: "Appointed to the board of Friends of the Earth Ltd (2006), Associate of St George's House, Windsor Castle (2006), Regional Development Officer for Help the Aged (raising £302 at the 2007 Great North Run), and thanked by BBC Children in Need (2010) for committee service distributing £6,492,487 to 170 projects.",
  },
  {
    year: '2017–18',
    category: 'media',
    title: 'Media, publishing & NUJ',
    desc: 'Heritage Radio and BMHC became official media partners of the Muslim Lifestyle Expo, Event City, Manchester (Oct 2017). Heritage Publications launched "What is Islam?". Member of the National Union of Journalists (2018).',
  },
];

export interface VentureItem {
  id: string;
  category: string;
  title: string;
  desc: string;
  actionLabel: string;
}

export const INITIAL_VENTURES: VentureItem[] = [
  {
    id: 'heritage-media',
    category: 'Publishing & Media',
    title: 'Heritage Publications & Media',
    desc: 'Independent publishing, educational titles, and community broadcast partnerships including Heritage Radio collaborations.',
    actionLabel: 'Enquire About Publishing',
  },
  {
    id: 'civic-advisory',
    category: 'Governance & Community',
    title: 'Civic & Advisory Initiatives',
    desc: 'Board advisory, capacity-building programmes, and civic partnerships rooted in three decades of UK public life.',
    actionLabel: 'Discuss Advisory',
  },
  {
    id: 'digital-umbrella',
    category: 'Digital Umbrella',
    title: 'Future Digital Ventures',
    desc: 'Expandable commercial umbrella architecture accommodating upcoming online businesses without diluting brand clarity.',
    actionLabel: 'Explore Umbrella',
  },
];

export const PLATFORM_PHASES = [
  {
    phase: 'Phase 01 · Live Foundation',
    title: 'Core Brand & Pricing',
    desc: 'Boutique identity, homepage, three divisions, transparent staged pricing, charter, and enquiry capture.',
  },
  {
    phase: 'Phase 02 · Expansion',
    title: 'Listings, Search & Registrations',
    desc: 'Structured property inventory, yield-filtered investment search, landlord and investor onboarding.',
  },
  {
    phase: 'Phase 03 · Future Portal',
    title: 'Client Portal & Reporting',
    desc: 'Dedicated landlord dashboards, automated statements, maintenance logs, compliance alerts, and payments.',
  },
];

export const PUBLIC_LIFE_ARCHIVAL_RECORDS = [
  { institution: 'BBC Radio & Television', role: 'Staff & Freelance Broadcaster · BBC North, Wiltshire & Lancashire', period: '1993–2000' },
  { institution: 'Friends of the Earth Ltd', role: 'Board Director Appointment', period: '2006' },
  { institution: 'BBC Children in Need', role: 'North West Grant Committee (£6.49m · 170 Projects)', period: '2010' },
  { institution: "St George's House, Windsor Castle", role: 'Associate Appointment', period: '2006' },
  { institution: "The Prince's Trust", role: 'Youth & Enterprise Community Partner', period: '2001–2002' },
  { institution: 'Salford College', role: 'Appointed College Governor', period: '2001–2002' },
  { institution: 'Census 2001 · England & Wales', role: 'District Manager Authority', period: '2001' },
  { institution: 'Leeds Metropolitan University', role: 'Residential Officer', period: '2002' },
  { institution: 'Help the Aged', role: 'Regional Development Officer · BUPA Great North Run', period: '2006–2007' },
  { institution: 'Blackburn with Darwen & Social Services', role: 'Civic & Community Operations', period: '2001–2002' },
  { institution: 'National Union of Journalists (NUJ)', role: 'Accredited Member', period: '2018' },
  { institution: 'Canada World Youth', role: 'Pak-Canada Exchange & Order of Good Time', period: '1989–1990' },
];
