import type { BlogPost } from './blogTypes';

const IMG_HERO = '/blog-images/tree-cover-gutter-cleaning/tree-cover-gutter-cleaning-hero.webp';
const IMG_BEFORE = '/area-pages/bournville-page/gutter-cleaning-bournville-b30-before.jpeg';
const IMG_AFTER = '/area-pages/bournville-page/gutter-cleaning-bournville-b30-after.jpeg';

const link = 'color: #047857; font-weight: 700; text-decoration: none;';
const h2 = 'font-size: 1.5rem; font-weight: 800; color: #0f172a; margin-top: 40px;';
const figure = 'margin: 28px 0;';
const imgStyle = 'width: 100%; height: auto; border-radius: 12px; border: 1px solid #e2e8f0; display: block;';
const caption = 'text-align: center; color: #64748b; font-size: 0.875rem; margin-top: 8px;';

const faq = (q: string, a: string) => `
  <details style="border: 1px solid #e2e8f0; border-radius: 8px; margin-bottom: 10px; overflow: hidden;">
    <summary style="cursor: pointer; padding: 18px 22px; font-size: 1rem; font-weight: 700; color: #0f172a; list-style: none; display: flex; align-items: center; justify-content: space-between; gap: 12px; user-select: none; background: #fff;">
      <span>${q}</span>
      <span style="flex-shrink: 0; width: 24px; height: 24px; border-radius: 50%; background: #047857; color: #fff; display: flex; align-items: center; justify-content: center; font-size: 1.1rem; line-height: 1; font-weight: 400;">+</span>
    </summary>
    <div style="padding: 0 22px 18px; color: #475569; line-height: 1.75; border-top: 1px solid #f1f5f9;">
      <p style="margin: 16px 0 0;">${a}</p>
    </div>
  </details>`;

const ctaTop = `
<blockquote style="border-left: 4px solid #19C58B; padding: 16px 20px; margin: 24px 0; background: #f0fdf4; border-radius: 0 8px 8px 0; color: #1e293b;">
  <strong>📞 Need gutter cleaning in Bournville (B30)?</strong><br/>
  WOW Gutters Ltd provides ladder-free <a href="/gutter-cleaning-bournville/" style="${link}">Bournville gutter cleaning</a> from ground level up to four storeys, with live <a href="/services/gutter-inspection/" style="${link}">pole camera inspection</a> and before &amp; after photos.<br/>
  <a href="tel:07421433910" style="color: #0f172a; font-weight: 700; text-decoration: none;">Call 07421 433910</a> · <a href="/quote/" style="${link}">Get a free quote</a>
</blockquote>`;

const ctaBox = `
<div style="background: linear-gradient(135deg, #f0fdf4 0%, #ffffff 100%); border: 2px solid #19C58B; border-radius: 16px; padding: 28px 32px; margin: 40px 0; box-shadow: 0 4px 20px rgba(25,197,139, 0.12);">
  <h3 style="font-size: 1.4rem; font-weight: 900; color: #0f172a; margin: 0 0 12px 0; line-height: 1.3; text-transform: uppercase;">KEEP BOURNVILLE B30 GUTTERS CLEAR ALL YEAR ROUND</h3>
  <p style="color: #334155; font-size: 0.98rem; line-height: 1.75; margin: 0 0 20px 0;">Book ground-level <a href="/services/gutter-cleaning/" style="${link}">gutter vacuum cleaning</a> in <a href="/gutter-cleaning-bournville/" style="${link}">Bournville</a>, <a href="/gutter-cleaning-selly-oak/" style="${link}">Selly Oak</a>, <a href="/gutter-cleaning-kings-heath/" style="${link}">Kings Heath</a>, <a href="/gutter-cleaning-northfield/" style="${link}">Northfield</a>, and across <a href="/" style="${link}">Birmingham</a> — fully insured with before &amp; after photos.</p>
  <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px; background: #ffffff; border: 1px solid #cbd5e1; border-radius: 12px; padding: 18px 24px;">
    <div>
      <span style="display: block; font-weight: 800; color: #0f172a; font-size: 1rem;">Ready to book your B30 gutter clean?</span>
      <span style="display: block; color: #64748b; font-size: 0.825rem; margin-top: 2px;">See <a href="/gutter-cleaning-prices/" style="${link}">fixed prices</a> or try our <a href="/gutter-cleaning-calculator/" style="${link}">gutter cleaning calculator</a></span>
    </div>
    <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 12px;">
      <a href="/quote/" style="display: inline-flex; align-items: center; justify-content: center; gap: 8px; background: #047857; color: #ffffff; font-size: 0.95rem; font-weight: 700; padding: 12px 22px; border-radius: 8px; text-decoration: none; box-shadow: 0 2px 8px rgba(25,197,139, 0.3);">
        <span>&#9658;</span> Get Free Quote
      </a>
      <a href="tel:07421433910" style="display: inline-flex; align-items: center; justify-content: center; gap: 8px; background: #0f172a; color: #ffffff; font-size: 0.95rem; font-weight: 700; padding: 12px 22px; border-radius: 8px; text-decoration: none;">
        <span>📞</span> 07421 433910
      </a>
    </div>
  </div>
</div>`;

const content = `
<p>Bournville (B30) is known across south Birmingham for its garden-village character, wide tree-lined avenues, cottage-style terraces, and Arts-and-Crafts semis. While all that greenery makes Bournville a great place to live, mature street trees, valley moisture near the River Rea, and pitched clay or concrete tile roofs mean <a href="/gutter-cleaning-bournville/" style="${link}">gutter cleaning in Bournville</a> needs consistent attention before heavy rain arrives.</p>

<p>From our Birmingham base, <a href="/" style="${link}">WOW Gutters Ltd</a> clears B30 homes from ground level using lightweight carbon-fibre vacuum poles — reaching over bay windows, porches, and rear extensions without leaning ladders against period fascias or delicate roof tiles.</p>

${ctaTop}

<h2 style="${h2}">Why Bournville B30 Gutters Fill Up Quickly</h2>
<p>Properties around Bournville Green, Linden Road, Mary Vale Road, and Manor Farm Park face a steady mix of organic debris throughout the year:</p>
<ul>
  <li><strong>Mature tree canopies:</strong> Maple, sycamore, oak, and silver birch trees drop leaves, blossom, and winged seeds straight into eaves and <a href="/blog/bay-window-porch-lean-to-gutters/" style="${link}">porch or bay-window gutters</a>.</li>
  <li><strong>Damp valley moss &amp; roof grit:</strong> Humid air along the Bourn Brook and Rea Valley encourages moss growth on pitched roofs, which washes into gutters alongside fine tile sand and creates <a href="/blog/hidden-gutter-silt-outlet-blockages/" style="${link}">hidden silt plugs</a>.</li>
  <li><strong>Shared &amp; stepped terrace runs:</strong> Many Bournville Village Trust cottages and semis share downpipes across adjoining roofs, so debris from one pitch can back up a neighbour&rsquo;s <a href="/blog/downpipe-blocked-signs-birmingham-homes/" style="${link}">downpipe outlet</a>.</li>
</ul>

<figure style="${figure}">
  <img src="${IMG_HERO}" alt="Gutter cleaning beneath mature tree cover in Birmingham" style="${imgStyle}" />
  <figcaption style="${caption}">Tree-lined avenues like those in Bournville B30 drop leaves, seeds, and moss into gutters across both autumn and spring.</figcaption>
</figure>

<h2 style="${h2}">Real Bournville B30 Gutter Cleaning: Before &amp; After</h2>
<p>Every <a href="/services/gutter-cleaning/" style="${link}">gutter vacuum clean</a> in B30 includes a pole-mounted <a href="/services/gutter-inspection/" style="${link}">camera check</a> so you can see exactly what was cleared from your channels.</p>

<figure style="${figure}">
  <img src="${IMG_BEFORE}" alt="Before gutter cleaning in Bournville B30 showing black uPVC gutter packed with autumn leaves and moss" style="${imgStyle}" />
  <figcaption style="${caption}">Before (Bournville, B30): Black uPVC gutter packed with wet autumn leaves and moss below concrete roof tiles.</figcaption>
</figure>

<p>Working entirely from ground level, our vacuum poles lift out compacted leaves, moss, and wet silt without pushing mud down into the underground drains or resting ladders on your guttering.</p>

<figure style="${figure}">
  <img src="${IMG_AFTER}" alt="After gutter cleaning in Bournville B30 showing a completely clear gutter channel" style="${imgStyle}" />
  <figcaption style="${caption}">After (Bournville, B30): Clean, free-flowing gutter channel with all leaves, moss, and silt removed.</figcaption>
</figure>

<h2 style="${h2}">Fixed Gutter Cleaning Prices in Bournville (B30)</h2>
<p>Every visit is fully insured, carried out from ground level up to four storeys, and includes before-and-after photo proof:</p>
<ul>
  <li><strong>2-bed home:</strong> £100</li>
  <li><strong>3-bed home:</strong> £110</li>
  <li><strong>Premium service (4+ bed / larger properties):</strong> from £200</li>
</ul>
<p>Check full details on our <a href="/gutter-cleaning-prices/" style="${link}">gutter cleaning prices page</a>, test your home in our <a href="/gutter-cleaning-calculator/" style="${link}">gutter cleaning calculator</a>, or browse nearby <a href="/gutter-cleaning-birmingham/" style="${link}">Birmingham areas and postcodes</a> including <a href="/gutter-cleaning-selly-oak/" style="${link}">Selly Oak</a>, <a href="/gutter-cleaning-edgbaston/" style="${link}">Edgbaston</a>, <a href="/gutter-cleaning-kings-heath/" style="${link}">Kings Heath</a>, and <a href="/gutter-cleaning-northfield/" style="${link}">Northfield</a>.</p>

${ctaBox}

<h2 style="${h2}">Frequently Asked Questions</h2>
${faq('How much does gutter cleaning cost in Bournville B30?', 'Our fixed prices are £100 for a 2-bed home, £110 for a 3-bed home, and from £200 for our Premium Service on 4+ bed homes — with no call-out fee and before &amp; after photos included.')}
${faq('Can you clean Bournville cottage and semi gutters without ladders?', 'Yes. Our modular carbon-fibre vacuum poles clean from ground level up to four storeys, reaching safely over bay windows, porches, and rear extensions without leaning ladders on your fascias.')}
${faq('Do you cover all of B30 including Stirchley, Kings Norton, and Cotteridge?', 'Yes. We cover the entire B30 postcode — including Bournville, Stirchley, Kings Norton, and Cotteridge — as well as surrounding south Birmingham areas.')}
${faq('How often should Bournville homes book gutter cleaning?', 'Most B30 homes benefit from an annual gutter clean in late autumn after leaves fall, and homes near parks or tall trees often add a spring check to clear blossom and moss.')}

<h2 style="${h2}">Related Gutter Cleaning Guides</h2>
<ul>
  <li><a href="/gutter-cleaning-bournville/" style="${link}">Gutter Cleaning Bournville (B30) Service Page</a></li>
  <li><a href="/blog/gutter-cleaning-edgbaston-b15/" style="${link}">Gutter Cleaning in Edgbaston (B15): Protecting Period Homes &amp; Leafy Streets</a></li>
  <li><a href="/blog/loft-extension-dormer-gutter-cleaning/" style="${link}">Gutter Cleaning for Loft Conversions, Dormers &amp; Rear Extensions</a></li>
  <li><a href="/blog/hidden-gutter-silt-outlet-blockages/" style="${link}">Why Gutters Still Overflow When They Look Empty: Hidden Silt &amp; Outlet Blockages</a></li>
  <li><a href="/blog/gutter-cleaning-cost-guide/" style="${link}">UK Gutter Cleaning Cost Guide</a> · <a href="/contact/" style="${link}">Contact WOW Gutters Ltd</a></li>
</ul>
`;

export const bournvilleGutterCleaningBlogPost: BlogPost = {
  id: 'gutter-cleaning-bournville-b30',
  title: 'Gutter Cleaning in Bournville (B30): Clearing Leafy Avenues & Period Homes',
  seoTitle: 'Gutter Cleaning Bournville B30 | WOW Gutters Ltd',
  excerpt: 'Need gutter cleaning in Bournville B30? Ground-level vacuum clearing up to 4 storeys for cottages & semis, from £100 with before & after photos.',
  shortSummary: 'Ground-level vacuum gutter cleaning in Bournville B30 for garden-village cottages, semis, and tree-lined streets — from £100 with real before & after photos.',
  quickAnswer: 'WOW Gutters Ltd provides ladder-free gutter cleaning across Bournville (B30) up to four storeys from ground level, including pole camera checks and before & after photos. Fixed prices are £100 for 2-bed homes, £110 for 3-bed homes, and from £200 for 4+ bed properties.',
  image: IMG_HERO,
  date: '2026-12-17',
  lastUpdated: '17 December 2026',
  category: 'Birmingham Area Guides',
  author: 'Abid Nazir',
  authorRole: 'Founder & Lead Gutter Technician, WOW Gutters Ltd',
  authorBio: 'Abid Nazir founded WOW Gutters Ltd in Birmingham (Apt 11, 38 Ryland Street, B16 8DD), providing Rated 4.9★ on Google ground-level vacuum gutter cleaning and inspections across Bournville and the West Midlands.',
  breadcrumbName: 'Bournville (B30) Gutter Cleaning',
  featured: true,
  content,
};
