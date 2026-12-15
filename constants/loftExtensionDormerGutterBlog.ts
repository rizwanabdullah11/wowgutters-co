import type { BlogPost } from './blogTypes';

const IMG_HERO = '/blog-images/bungalow-gutter-cleaning/bungalow-extensions.webp';
const IMG_BEFORE = '/area-pages/kings-heath-page/kings-heath-b14-gutter-cleaning-before-moss-packed-gutter.webp';
const IMG_AFTER = '/area-pages/kings-heath-page/kings-heath-b14-gutter-cleaning-after-clear-gutter.webp';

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
  <strong>📞 Got a loft dormer or rear kitchen extension blocking your gutters?</strong><br/>
  WOW Gutters Ltd cleans both high dormer runs and lower extension gutters from ground level using carbon-fibre vacuum poles and a live <a href="/services/gutter-inspection/" style="${link}">pole camera inspection</a> across <a href="/" style="${link}">Birmingham &amp; the West Midlands</a>.<br/>
  <a href="tel:07421433910" style="color: #0f172a; font-weight: 700; text-decoration: none;">Call 07421 433910</a> · <a href="/quote/" style="${link}">Get a free quote</a>
</blockquote>`;

const ctaBox = `
<div style="background: linear-gradient(135deg, #f0fdf4 0%, #ffffff 100%); border: 2px solid #19C58B; border-radius: 16px; padding: 28px 32px; margin: 40px 0; box-shadow: 0 4px 20px rgba(25,197,139, 0.12);">
  <h3 style="font-size: 1.4rem; font-weight: 900; color: #0f172a; margin: 0 0 12px 0; line-height: 1.3; text-transform: uppercase;">CLEAN UPPER DORMERS &amp; LOWER EXTENSION GUTTERS WITHOUT LADDERS</h3>
  <p style="color: #334155; font-size: 0.98rem; line-height: 1.75; margin: 0 0 20px 0;">Book ground-level <a href="/services/gutter-cleaning/" style="${link}">gutter vacuum cleaning</a> across <a href="/" style="${link}">Birmingham</a>, <a href="/gutter-cleaning-harborne/" style="${link}">Harborne</a>, <a href="/gutter-cleaning-kings-heath/" style="${link}">Kings Heath</a>, <a href="/gutter-cleaning-solihull/" style="${link}">Solihull</a>, and <a href="/gutter-cleaning-sutton-coldfield/" style="${link}">Sutton Coldfield</a> — fully insured with before &amp; after photos.</p>
  <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px; background: #ffffff; border: 1px solid #cbd5e1; border-radius: 12px; padding: 18px 24px;">
    <div>
      <span style="display: block; font-weight: 800; color: #0f172a; font-size: 1rem;">Need extended or loft-converted gutters cleared?</span>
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
<p>Extended homes and loft conversions are among the most common layouts we visit for <a href="/" style="${link}">gutter cleaning in Birmingham</a> and across the West Midlands. Once a property has a rear kitchen extension, a side return, or a box dormer added to the roof, the original simple two-gutter layout turns into a multi-level drainage system that traditional ladders struggle to reach safely.</p>

<p>Walking across a single-storey flat roof or resting a ladder against skylight flashing risks costly damage. Using ground-level carbon-fibre vacuum poles with angled swan-neck nozzles, <a href="/services/gutter-cleaning/" style="${link}">WOW Gutters Ltd</a> clears both upper dormer channels and lower extension gutters from the safety of your patio or garden.</p>

${ctaTop}

<h2 style="${h2}">Why Extended Roofs Block Faster Than Standard Houses</h2>
<p>Adding a loft dormer or rear extension changes how rainwater and roof debris travel across your home in three specific ways:</p>
<ul>
  <li><strong>Dormer outlets dump onto main eaves:</strong> A rear box dormer often drains via a short downpipe onto the lower roof slope, concentrating moss, grit, and leaves into one narrow spot of the main first-floor gutter.</li>
  <li><strong>Lower extension gutters catch upper-roof debris:</strong> Any moss or twigs washed off the main roof or <a href="/blog/three-storey-townhouse-gutter-cleaning/" style="${link}">third-storey dormer eaves</a> land directly inside the ground-floor extension gutter below.</li>
  <li><strong>Flat-roof hoppers and parapet outlets:</strong> Many modern rear extensions use a recessed hopper or narrow outlet box that can plug up with just a small handful of wet leaves, causing water to back up around skylights and bi-fold doors.</li>
</ul>

<figure style="${figure}">
  <img src="${IMG_HERO}" alt="Ground-based carbon-fibre gutter vacuum pole and camera reaching above a lower roof line" style="${imgStyle}" />
  <figcaption style="${caption}">Modular carbon-fibre poles reach up to four storeys from ground level, clearing upper gutters over rear extensions without anyone stepping on the lower roof.</figcaption>
</figure>

<h2 style="${h2}">How We Clean Upper &amp; Lower Gutters Without Walking on Your Extension</h2>
<p>On a home with a rear extension or conservatory, setting a ladder straight up to the first-floor gutter is rarely possible without leaning on fragile tiles, polycarbonate, or rubber EPDM flat-roof membranes. Instead, our technicians stand on the patio or lawn and assemble lightweight carbon-fibre suction poles.</p>

<p>Fitted with curved swan-neck nozzles and guided by a live <a href="/services/gutter-inspection/" style="${link}">gutter camera inspection</a>, the poles reach up and across the extension roof cleanly. We vacuum the upper gutter end to end, clear any <a href="/blog/hidden-gutter-silt-outlet-blockages/" style="${link}">hidden silt and outlet plugs</a>, and then vacuum the lower extension guttering and <a href="/blog/bay-window-porch-lean-to-gutters/" style="${link}">porch or lean-to runs</a> on the same visit.</p>

<figure style="${figure}">
  <img src="${IMG_BEFORE}" alt="Kings Heath B14 gutter channel blocked with compacted moss and wet debris before vacuum cleaning" style="${imgStyle}" />
  <figcaption style="${caption}">Before (Kings Heath, B14): Moss and debris washed down from upper roof slopes quickly pack into gutter channels and outlets.</figcaption>
</figure>

<h2 style="${h2}">Checking Downpipes &amp; Shared Extension Drainage</h2>
<p>On many 1930s semis and Victorian terraces in <a href="/gutter-cleaning-harborne/" style="${link}">Harborne</a> and <a href="/gutter-cleaning-kings-heath/" style="${link}">Kings Heath</a>, the upper roof downpipe discharges into the lower extension gutter or into a shared hopper. If that upper <a href="/blog/downpipe-blocked-signs-birmingham-homes/" style="${link}">downpipe is blocked</a>, rainwater spills straight down the rear wall behind your extension flashing.</p>

<p>During every clean, we clear around each downpipe outlet, test drainage flow, and send before-and-after photos so you can see every upper and lower channel clearly.</p>

<figure style="${figure}">
  <img src="${IMG_AFTER}" alt="Clean gutter channel in Kings Heath B14 after ground-level vacuum cleaning" style="${imgStyle}" />
  <figcaption style="${caption}">After (Kings Heath, B14): Gutter channel cleared completely back to clean plastic with free-flowing drainage.</figcaption>
</figure>

<h2 style="${h2}">Fixed Gutter Cleaning Prices for Extended &amp; Loft-Converted Homes</h2>
<p>Every visit is fully insured, carried out from ground level up to four storeys, and includes before-and-after photo proof:</p>
<ul>
  <li><strong>2-bed home:</strong> £100</li>
  <li><strong>3-bed home:</strong> £110</li>
  <li><strong>Premium service (4+ bed / larger extended properties):</strong> from £200</li>
</ul>
<p>Check full details on our <a href="/gutter-cleaning-prices/" style="${link}">gutter cleaning prices page</a>, test your layout in our <a href="/gutter-cleaning-calculator/" style="${link}">gutter cleaning calculator</a>, or browse our <a href="/gutter-cleaning-birmingham/" style="${link}">Birmingham areas and postcodes</a>.</p>

${ctaBox}

<h2 style="${h2}">Frequently Asked Questions</h2>
${faq('Do you need to walk on my flat extension roof to reach the upstairs gutters?', 'No. Our lightweight carbon-fibre vacuum poles reach over single-storey rear and side extensions from the ground, so nobody steps on your flat-roof membrane, tiles, or skylights.')}
${faq('Can you reach a high dormer gutter on a loft conversion?', 'Yes. Our vacuum poles reach up to four storeys from ground level and use a live pole camera so we can inspect and clear high dormer channels safely.')}
${faq('Are both the upstairs and extension gutters cleaned in one visit?', 'Yes. A full clean covers all accessible upper eaves, dormer runs, lower extension gutters, and downpipe outlets on the property.')}
${faq('How much does gutter cleaning cost if my 3-bed home has a loft conversion and rear extension?', 'Standard 3-bed homes are £110, while 4+ bedroom or larger extended properties are covered under our Premium Service from £200. We confirm your fixed price upfront before any work starts.')}

<h2 style="${h2}">Related Gutter Cleaning Guides</h2>
<ul>
  <li><a href="/blog/three-storey-townhouse-gutter-cleaning/" style="${link}">Three-Storey Townhouse Gutter Cleaning: How We Clean High Eaves Without Scaffolding</a></li>
  <li><a href="/blog/hidden-gutter-silt-outlet-blockages/" style="${link}">Why Gutters Still Overflow When They Look Empty: Hidden Silt &amp; Outlet Blockages</a></li>
  <li><a href="/blog/bay-window-porch-lean-to-gutters/" style="${link}">Bay Window, Porch &amp; Lean-To Gutters: How We Clean &amp; Unblock Them</a></li>
  <li><a href="/blog/downpipe-blocked-signs-birmingham-homes/" style="${link}">7 Clear Signs Your Downpipe Is Blocked on a Birmingham Home</a></li>
  <li><a href="/blog/gutter-cleaning-cost-guide/" style="${link}">UK Gutter Cleaning Cost Guide</a> · <a href="/contact/" style="${link}">Contact WOW Gutters Ltd</a></li>
</ul>
`;

export const loftExtensionDormerGutterBlogPost: BlogPost = {
  id: 'loft-extension-dormer-gutter-cleaning',
  title: 'Gutter Cleaning for Loft Conversions, Dormers & Rear Extensions: Complete Guide',
  seoTitle: 'Loft, Dormer & Extension Gutter Cleaning | WOW Gutters Ltd',
  excerpt: 'Have a loft conversion, dormer, or rear extension? Learn how ground-level vacuum poles clear upper and lower gutters safely from £100 across the West Midlands.',
  shortSummary: 'How ground-level carbon-fibre vacuum poles clean high loft dormers and upstairs gutters over rear extensions without walking on lower roofs or using ladders.',
  quickAnswer: 'Yes — gutters on loft conversions, dormers, and homes with rear extensions can be cleaned safely from ground level without walking on your extension roof. Modular carbon-fibre vacuum poles reach up to four storeys with live camera photos, from £100 for 2-bed, £110 for 3-bed, and from £200 for 4+ bed homes.',
  image: IMG_HERO,
  date: '2026-12-14',
  lastUpdated: '14 December 2026',
  category: 'Gutter Cleaning Guides',
  author: 'Abid Nazir',
  authorRole: 'Founder & Lead Gutter Technician, WOW Gutters Ltd',
  authorBio: 'Abid Nazir founded WOW Gutters Ltd in Birmingham (Apt 11, 38 Ryland St, Birmingham B16 8DD), providing Rated 4.9★ on Google ground-level vacuum gutter cleaning and inspections across the West Midlands.',
  breadcrumbName: 'Loft, Dormer & Extension Gutters',
  featured: true,
  content,
};
