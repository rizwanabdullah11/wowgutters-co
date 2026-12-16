import type { BlogPost } from './blogTypes';

const IMG_HERO = '/blog-images/victorian-gutter-cleaning/victorian-gutter-cleaning-hero.webp';
const IMG_BEFORE = '/area-pages/edgbaston-page/edgbaston-gutter-cleaning-before-b15.jpeg';
const IMG_AFTER = '/area-pages/edgbaston-page/edgbaston-gutter-cleaning-after-b15.jpeg';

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
  <strong>📞 Need gutter cleaning in Edgbaston (B15)?</strong><br/>
  WOW Gutters Ltd provides ladder-free <a href="/gutter-cleaning-edgbaston/" style="${link}">Edgbaston gutter cleaning</a> from ground level up to four storeys, with live <a href="/services/gutter-inspection/" style="${link}">pole camera inspection</a> and before &amp; after photos.<br/>
  <a href="tel:07421433910" style="color: #0f172a; font-weight: 700; text-decoration: none;">Call 07421 433910</a> · <a href="/quote/" style="${link}">Get a free quote</a>
</blockquote>`;

const ctaBox = `
<div style="background: linear-gradient(135deg, #f0fdf4 0%, #ffffff 100%); border: 2px solid #19C58B; border-radius: 16px; padding: 28px 32px; margin: 40px 0; box-shadow: 0 4px 20px rgba(25,197,139, 0.12);">
  <h3 style="font-size: 1.4rem; font-weight: 900; color: #0f172a; margin: 0 0 12px 0; line-height: 1.3; text-transform: uppercase;">KEEP EDGBASTON B15 GUTTERS CLEAR ALL YEAR ROUND</h3>
  <p style="color: #334155; font-size: 0.98rem; line-height: 1.75; margin: 0 0 20px 0;">Book ground-level <a href="/services/gutter-cleaning/" style="${link}">gutter vacuum cleaning</a> in <a href="/gutter-cleaning-edgbaston/" style="${link}">Edgbaston</a>, <a href="/gutter-cleaning-harborne/" style="${link}">Harborne</a>, <a href="/gutter-cleaning-selly-oak/" style="${link}">Selly Oak</a>, <a href="/gutter-cleaning-moseley/" style="${link}">Moseley</a>, and across <a href="/" style="${link}">Birmingham</a> — fully insured with before &amp; after photos.</p>
  <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px; background: #ffffff; border: 1px solid #cbd5e1; border-radius: 12px; padding: 18px 24px;">
    <div>
      <span style="display: block; font-weight: 800; color: #0f172a; font-size: 1rem;">Ready to book your B15 gutter clean?</span>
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
<p>Edgbaston (B15) is one of Birmingham&rsquo;s greenest and most architecturally varied neighbourhoods — combining grand Victorian and Edwardian villas, <a href="/blog/three-storey-townhouse-gutter-cleaning/" style="${link}">three-storey townhouses</a>, leafy Calthorpe Estate avenues, and modern residential blocks. That combination of tall eaves and mature tree cover makes regular <a href="/gutter-cleaning-edgbaston/" style="${link}">gutter cleaning in Edgbaston</a> essential before heavy winter rainfall sets in.</p>

<p>From our local base at Apt 11, 38 Ryland Street (B16 8DD) right on the Edgbaston border, <a href="/" style="${link}">WOW Gutters Ltd</a> reaches B15 homes quickly with ground-level carbon-fibre vacuum poles that clear up to four storeys without leaning ladders against period brickwork or delicate eaves.</p>

${ctaTop}

<h2 style="${h2}">Why Edgbaston B15 Gutters Block Faster Than Most Postcodes</h2>
<p>Properties around Edgbaston Reservoir, the Botanical Gardens, Augustus Road, and Chad Valley sit beneath mature oak, sycamore, beech, and lime trees. Across the year, three distinct debris patterns affect B15 rooflines:</p>
<ul>
  <li><strong>Heavy autumn &amp; winter leaf fall:</strong> Broad leaves pack flat over downpipe outlets and <a href="/blog/hidden-gutter-silt-outlet-blockages/" style="${link}">trap fine roof silt</a> underneath, causing rainwater to spill over the front lip during storms.</li>
  <li><strong>Tall three-storey eaves:</strong> Many period villas and converted townhouses in B15 have gutters 9 to 10 metres high — out of reach of standard domestic ladders and awkward for conventional cleaning.</li>
  <li><strong>Deep valleys, dormers &amp; rear extensions:</strong> Period homes with <a href="/blog/loft-extension-dormer-gutter-cleaning/" style="${link}">dormers and rear extensions</a> funnel large roof areas into narrow side channels and hoppers.</li>
</ul>

<figure style="${figure}">
  <img src="${IMG_HERO}" alt="Ground-level vacuum gutter cleaning on a period property without ladders" style="${imgStyle}" />
  <figcaption style="${caption}">Ground-level carbon-fibre vacuum poles reach high Victorian and Edwardian eaves safely without scaffolding or ladder pressure.</figcaption>
</figure>

<h2 style="${h2}">Real Edgbaston B15 Gutter Cleaning: Before &amp; After</h2>
<p>Because high gutters cannot be checked easily from street level, blockages often go unnoticed until water overflows down external brickwork. Using our pole-mounted <a href="/services/gutter-inspection/" style="${link}">gutter camera inspection</a>, we document the exact state of your channels before and after vacuuming.</p>

<figure style="${figure}">
  <img src="${IMG_BEFORE}" alt="Before gutter cleaning in Edgbaston B15 showing gutter packed with leaves and moss" style="${imgStyle}" />
  <figcaption style="${caption}">Before (Edgbaston, B15): Gutter channel packed with wet leaves, moss, and organic silt restricting water flow.</figcaption>
</figure>

<p>Once vacuumed end to end from ground level, every section of the channel and the <a href="/blog/downpipe-blocked-signs-birmingham-homes/" style="${link}">downpipe outlet</a> is left clear so rainwater drains freely away from your walls and foundations.</p>

<figure style="${figure}">
  <img src="${IMG_AFTER}" alt="After gutter cleaning in Edgbaston B15 showing a completely clear gutter channel" style="${imgStyle}" />
  <figcaption style="${caption}">After (Edgbaston, B15): Clear gutter channel with all compacted leaves and silt removed from the ground.</figcaption>
</figure>

<h2 style="${h2}">Fixed Gutter Cleaning Prices in Edgbaston (B15)</h2>
<p>Every visit is fully insured, carried out from ground level up to four storeys, and includes before-and-after photo proof:</p>
<ul>
  <li><strong>2-bed home:</strong> £100</li>
  <li><strong>3-bed home:</strong> £110</li>
  <li><strong>Premium service (4+ bed / larger villas &amp; townhouses):</strong> from £200</li>
</ul>
<p>View full pricing on our <a href="/gutter-cleaning-prices/" style="${link}">gutter cleaning prices page</a>, check your property size in our <a href="/gutter-cleaning-calculator/" style="${link}">gutter cleaning calculator</a>, or explore nearby <a href="/gutter-cleaning-birmingham/" style="${link}">Birmingham areas and postcodes</a> including <a href="/gutter-cleaning-harborne/" style="${link}">Harborne</a>, <a href="/gutter-cleaning-selly-oak/" style="${link}">Selly Oak</a>, and <a href="/gutter-cleaning-ladywood/" style="${link}">Ladywood</a>.</p>

${ctaBox}

<h2 style="${h2}">Frequently Asked Questions</h2>
${faq('How much does gutter cleaning cost in Edgbaston B15?', 'Fixed prices are £100 for a 2-bed home, £110 for a 3-bed home, and from £200 for our Premium Service on 4+ bed villas and larger townhouses — with no call-out fee and before &amp; after photos included.')}
${faq('Can you reach 3-storey Victorian houses in Edgbaston without scaffolding?', 'Yes. Our modular carbon-fibre vacuum poles reach up to four storeys from ground level, clearing high eaves safely without scaffolding or ladders leaning against your brickwork.')}
${faq('Do you cover all streets in B15?', 'Yes. We cover all of Edgbaston B15 — including Calthorpe Estate, Augustus Road, Chad Valley, Five Ways, and streets around Cannon Hill Park and Edgbaston Reservoir.')}
${faq('How often should Edgbaston homes have their gutters cleaned?', 'With Edgbaston’s mature tree cover, most properties need an annual gutter clean in late autumn or early winter, and homes directly under overhanging trees benefit from a second check in spring.')}

<h2 style="${h2}">Related Gutter Cleaning Guides</h2>
<ul>
  <li><a href="/gutter-cleaning-edgbaston/" style="${link}">Gutter Cleaning Edgbaston (B15) Service Page</a></li>
  <li><a href="/blog/loft-extension-dormer-gutter-cleaning/" style="${link}">Gutter Cleaning for Loft Conversions, Dormers &amp; Rear Extensions</a></li>
  <li><a href="/blog/three-storey-townhouse-gutter-cleaning/" style="${link}">Three-Storey Townhouse Gutter Cleaning Without Scaffolding</a></li>
  <li><a href="/blog/hidden-gutter-silt-outlet-blockages/" style="${link}">Why Gutters Still Overflow When They Look Empty: Hidden Silt &amp; Outlet Blockages</a></li>
  <li><a href="/blog/gutter-cleaning-cost-guide/" style="${link}">UK Gutter Cleaning Cost Guide</a> · <a href="/contact/" style="${link}">Contact WOW Gutters Ltd</a></li>
</ul>
`;

export const edgbastonGutterCleaningBlogPost: BlogPost = {
  id: 'gutter-cleaning-edgbaston-b15',
  title: 'Gutter Cleaning in Edgbaston (B15): Protecting Period Homes & Leafy Streets',
  seoTitle: 'Gutter Cleaning Edgbaston B15 | WOW Gutters Ltd',
  excerpt: 'Need gutter cleaning in Edgbaston B15? Ground-level vacuum clearing up to 4 storeys for Victorian villas & townhouses, from £100 with before & after photos.',
  shortSummary: 'Ground-level vacuum gutter cleaning in Edgbaston B15 for tall Victorian villas, 3-storey townhouses, and tree-lined streets — from £100 with before & after photos.',
  quickAnswer: 'WOW Gutters Ltd provides ladder-free gutter cleaning across Edgbaston (B15) up to four storeys from ground level, including pole camera checks and before & after photos. Fixed prices are £100 for 2-bed homes, £110 for 3-bed homes, and from £200 for 4+ bed properties.',
  image: IMG_HERO,
  date: '2026-12-16',
  lastUpdated: '16 December 2026',
  category: 'Birmingham Area Guides',
  author: 'Abid Nazir',
  authorRole: 'Founder & Lead Gutter Technician, WOW Gutters Ltd',
  authorBio: 'Abid Nazir founded WOW Gutters Ltd in Birmingham (Apt 11, 38 Ryland Street, B16 8DD), providing Rated 4.9★ on Google ground-level vacuum gutter cleaning and inspections across Edgbaston and the West Midlands.',
  breadcrumbName: 'Edgbaston (B15) Gutter Cleaning',
  featured: true,
  content,
};
