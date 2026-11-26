/**
 * evidenceData.ts
 * Archive evidence items linked inline on the About Us page.
 * Each item maps a fact on the page to one or more processed images
 * in /public/assets/evidence/.
 *
 * PII (addresses, phones, emails, signatures, ID numbers, DOBs) has been
 * redacted in the processed images before they were stored.
 */

export interface EvidenceItem {
  /** Unique slug used as React key */
  id: string;
  /** File path relative to /public */
  src: string;
  /** Descriptive alt text for the image */
  alt: string;
  /** Short caption taken only from the document itself */
  caption: string;
}

/** ── PRESS CLIPPINGS: £140 Salford flat ── */
export const PRESS_FLAT_EVIDENCE: EvidenceItem[] = [
  {
    id: 'observer-1998',
    src: '/assets/evidence/observer-1998.jpg',
    alt: 'The Observer newspaper clipping, 1998, reporting the £140 Salford flat purchase',
    caption: 'The Observer, 26 Feb 1998',
  },
  {
    id: 'news-of-the-world-1998',
    src: '/assets/evidence/news-of-the-world-1998.jpg',
    alt: 'News of the World clipping, 22 Feb 1998, reporting the cheapest flat in the country',
    caption: 'News of the World, 22 Feb 1998',
  },
  {
    id: 'times-weekend-1998',
    src: '/assets/evidence/times-weekend-1998.jpg',
    alt: 'The Times Weekend clipping, 21 Feb 1998, on the £140 Salford auction flat',
    caption: 'The Times Weekend, 21 Feb 1998',
  },
];

/** ── PRESS CLIPPINGS: Salford Advertiser (local press) ── */
export const SALFORD_ADVERTISER_EVIDENCE: EvidenceItem[] = [
  {
    id: 'salford-advertiser-salford-link',
    src: '/assets/evidence/salford-advertiser-salford-link.jpg',
    alt: "Salford Advertiser newspaper clipping: It's a rap, as kids celebrate culture",
    caption: 'Salford Advertiser — The Lowry Feature',
  },
];

/** ── DEGREES: University of Salford BA (Hons) ── */
export const SALFORD_DEGREE_EVIDENCE: EvidenceItem[] = [
  {
    id: 'salford-ba-degree',
    src: '/assets/evidence/salford-ba-degree.jpg',
    alt: 'University of Salford BA (Hons) degree certificate in Television and Radio, 1997',
    caption: 'University of Salford, BA (Hons) Television and Radio, 14 July 1997',
  },
];

/** ── DEGREES: University of East London MBA ── */
export const UEL_MBA_EVIDENCE: EvidenceItem[] = [
  {
    id: 'uel-mba-degree',
    src: '/assets/evidence/uel-mba-degree.jpg',
    alt: 'University of East London MBA degree certificate, 2005',
    caption: 'University of East London, MBA, 23 June 2005',
  },
];

/** ── BBC: broadcaster / journalist credentials ── */
export const BBC_BROADCASTER_EVIDENCE: EvidenceItem[] = [
  {
    id: 'bbc-north-casual-1996',
    src: '/assets/evidence/bbc-north-casual-1996.jpg',
    alt: 'BBC North casual worker registration letter, October 1996',
    caption: 'BBC North, casual worker register, Oct 1996',
  },
  {
    id: 'nuj-and-bbc-passes',
    src: '/assets/evidence/nuj-and-bbc-passes.jpg',
    alt: 'NUJ membership card and BBC staff and freelance passes',
    caption: 'NUJ membership · BBC staff pass 1999 · BBC freelance pass 2000',
  },
  {
    id: 'bbc-and-event-passes',
    src: '/assets/evidence/bbc-and-event-passes.jpg',
    alt: 'BBC event passes including BBC Music Live 97 and Golden Jubilee celebrations',
    caption: 'BBC Music Live 97 · BBC Golden Jubilee pass',
  },
];

/** ── BBC: Radio training certificates ── */
export const BBC_TRAINING_EVIDENCE: EvidenceItem[] = [
  {
    id: 'bbc-core-skills-1',
    src: '/assets/evidence/bbc-core-skills-1.jpg',
    alt: 'BBC Radio Training Core Skills 1 certificate, March–April 1993',
    caption: 'BBC Wiltshire Sound, Core Skills 1, March–April 1993',
  },
  {
    id: 'bbc-core-skills-2',
    src: '/assets/evidence/bbc-core-skills-2.jpg',
    alt: 'BBC Radio Training Core Skills 2 certificate, December 1993',
    caption: 'BBC Wiltshire Sound, Core Skills 2, December 1993',
  },
  {
    id: 'bbc-news-awareness',
    src: '/assets/evidence/bbc-news-awareness.jpg',
    alt: 'BBC Radio Bristol News Awareness course certificate, 1994',
    caption: 'BBC Radio Bristol, News Awareness, 1994',
  },
];

/** ── AFA: Asian Film Academy nomination, BBC Wiltshire ── */
export const AFA_EVIDENCE: EvidenceItem[] = [
  {
    id: 'afa-nominees-1994',
    src: '/assets/evidence/afa-nominees-1994.jpg',
    alt: 'Asian Film Academy nominees list showing BBC Wiltshire nomination, 1994',
    caption: 'AFA Media Community Awards nominees, 1994',
  },
  {
    id: 'afa-programme-1994',
    src: '/assets/evidence/afa-programme-1994.jpg',
    alt: 'Asian Film Academy Media Community Awards programme, 1994',
    caption: 'AFA Media Community Awards programme, 1994',
  },
];

/** ── Granada Television £1,000 award ── */
export const GRANADA_EVIDENCE: EvidenceItem[] = [
  {
    id: 'granada-tv-award-1995',
    src: '/assets/evidence/granada-tv-award-1995.jpg',
    alt: 'Granada Television Educational Awards letter awarding £1,000, 1 March 1995',
    caption: 'Granada Television Educational Awards, 1 March 1995',
  },
];

/** ── BBC Everyman programme translation ── */
export const BBC_EVERYMAN_EVIDENCE: EvidenceItem[] = [
  {
    id: 'bbc-everyman-1997',
    src: '/assets/evidence/bbc-everyman-1997.jpg',
    alt: "BBC Everyman commission letter for Urdu–English translation, \"Imran's Final Test\", BBC1, 17 Feb 1997",
    caption: "BBC Everyman, \"Imran's Final Test\", BBC1, 17 Feb 1997",
  },
];

/** ── BBC Children in Need committee ── */
export const BBC_CIN_EVIDENCE: EvidenceItem[] = [
  {
    id: 'bbc-children-in-need-2010',
    src: '/assets/evidence/bbc-children-in-need-2010.jpg',
    alt: 'BBC Children in Need thank-you letter for North West committee service, 2010',
    caption: 'BBC Children in Need, committee thank-you, 2010',
  },
];

/** ── Friends of the Earth board membership ── */
export const FOTE_EVIDENCE: EvidenceItem[] = [
  {
    id: 'fote-review-p16',
    src: '/assets/evidence/friends-of-the-earth-review-p16.jpg',
    alt: 'Friends of the Earth annual review page 16 listing board member Waqar Ahmed Abbasi, 2006',
    caption: 'Friends of the Earth Ltd annual review, board listing, 2006',
  },
  {
    id: 'fote-review-contents',
    src: '/assets/evidence/friends-of-the-earth-review-contents.jpg',
    alt: 'Friends of the Earth annual review contents page, 2006',
    caption: 'Friends of the Earth Ltd annual review, contents page, 2006',
  },
];

/** ── St George's House Windsor Castle ── */
export const ST_GEORGES_EVIDENCE: EvidenceItem[] = [
  {
    id: 'st-georges-house-2006',
    src: '/assets/evidence/st-georges-house-2006.jpg',
    alt: "St George's House Windsor Castle associate appointment letter, 2006",
    caption: "St George's House Windsor Castle, associate appointment, 2006",
  },
];

/** ── Canada World Youth exchange 1989–90 ── */
export const CANADA_YOUTH_EVIDENCE: EvidenceItem[] = [
  {
    id: 'canada-world-youth-certificate',
    src: '/assets/evidence/canada-world-youth-certificate.jpg',
    alt: 'Canada World Youth exchange programme certificate, 1989',
    caption: 'Canada World Youth, Pak-Canada exchange certificate, 1989',
  },
  {
    id: 'pakistan-ministry-cwy-1989',
    src: '/assets/evidence/pakistan-ministry-cwy-1989.jpg',
    alt: 'Pakistan Ministry of Education certification for Canada World Youth exchange, 1989',
    caption: 'Pakistan Ministry of Education, CWY certification, 1989',
  },
  {
    id: 'order-of-the-good-time-1989',
    src: '/assets/evidence/order-of-the-good-time-1989.jpg',
    alt: 'Order of Good Time membership certificate from CIGO Radio, Port Hawkesbury, 1989',
    caption: 'Order of Good Time, CIGO Radio, Port Hawkesbury, 1989',
  },
];

/** ── Volunteers Week recognition ── */
export const VOLUNTEER_EVIDENCE: EvidenceItem[] = [
  {
    id: 'volunteers-week-1998',
    src: '/assets/evidence/volunteers-week-1998.jpg',
    alt: 'Volunteers Week recognition certificate, December 1998',
    caption: 'Volunteers Week recognition, December 1998',
  },
  {
    id: 'behaf-volunteer-2005',
    src: '/assets/evidence/behaf-volunteer-2005.jpg',
    alt: 'BEHAF Year of the Volunteer 2005 thank-you letter',
    caption: 'BEHAF, Year of the Volunteer 2005',
  },
];

/** ── Help the Aged / Great North Run 2007 ── */
export const HELP_AGED_EVIDENCE: EvidenceItem[] = [
  {
    id: 'help-the-aged-gnr-2007',
    src: '/assets/evidence/help-the-aged-gnr-2007.jpg',
    alt: 'Help the Aged Great North Run fundraising certificate, 2007',
    caption: 'Help the Aged, Great North Run fundraising, 2007',
  },
];

/**
 * Default archival scans mapped to PRESS_CLIPPINGS and OFFICIAL_DOCUMENTS IDs
 * in abbasidData.ts so the existing About Us cards display the real documents.
 */
export const DEFAULT_ARCHIVAL_SCANS: Record<string, string> = {
  'press-0': '/assets/evidence/observer-1998.jpg',
  'press-1': '/assets/evidence/news-of-the-world-1998.jpg',
  'press-2': '/assets/evidence/salford-advertiser-salford-link.jpg',
  'doc-1': '/assets/evidence/salford-ba-degree.jpg',
  'doc-2': '/assets/evidence/uel-mba-degree.jpg',
  'doc-3': '/assets/evidence/bbc-children-in-need-2010.jpg',
  'doc-4': '/assets/evidence/granada-tv-award-1995.jpg',
  'doc-5': '/assets/evidence/bbc-everyman-1997.jpg',
  'doc-6': '/assets/evidence/help-the-aged-gnr-2007.jpg',
};

