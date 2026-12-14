/**
 * Homepage FAQ — single source of truth (Dec 2026, AEO).
 * Used by BOTH the visible "Quick answers" block (components/sections/QuestionsAnswers.tsx)
 * and the FAQPage JSON-LD (components/seo/HomepageFAQSchema.tsx), so schema always matches
 * what visitors see. Each answer is 40–60 words for featured snippets / PAA / voice.
 * Do not add review counts or guarantee claims here.
 */
export type HomepageFaq = { question: string; answer: string };

export const HOMEPAGE_FAQS: HomepageFaq[] = [
  {
    question: 'How much does gutter cleaning cost in Birmingham?',
    answer:
      'Gutter cleaning in Birmingham with WOW Gutters Ltd costs £100 for a 2-bed home and £110 for a 3-bed home. Homes with four or more bedrooms go on the Premium Service from £200. Every price is fixed before work starts, with no call-out fee, and includes a downpipe check and before & after photos.',
  },
  {
    question: 'How often should gutters be cleaned in the UK?',
    answer:
      'Most UK homes need their gutters cleaned once or twice a year: late October or November after the leaves have fallen, plus April or May for homes near trees. Homes near tall trees, parks or woodland should book a second clean in April or May. Water spilling over the edge, plants in the gutter or damp patches on walls mean a clean is overdue.',
  },
  {
    question: 'Can gutters be cleaned without a ladder?',
    answer:
      'Yes. WOW Gutters Ltd cleans gutters from the ground using a high-reach vacuum system on carbon-fibre poles, reaching up to four storeys. Nothing leans on your fascias or guttering, so there is no risk of ladder damage. A pole camera checks the gutters before and after, and you receive photos of the result.',
  },
  {
    question: 'What are the signs of blocked gutters?',
    answer:
      'The main signs of blocked gutters are water spilling over the edge during rain, plants or moss growing from the gutter, sagging sections, damp patches or green staining on outside walls, and water pooling near the foundations. If you see any of these, book a clean before winter, when trapped water freezes and cracks joints.',
  },
  {
    question: 'Is gutter cleaning worth it?',
    answer:
      'Yes. A blocked gutter sends rainwater down your walls instead of into the downpipe, causing damp, stained brickwork, rotting window frames and, over time, foundation problems. Repairing water damage costs far more than an annual gutter clean, which starts from £100 in Birmingham with WOW Gutters Ltd.',
  },
];
