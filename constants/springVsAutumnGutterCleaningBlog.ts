import type { BlogPost } from './blogTypes';

const IMG_HERO = '/area-pages/birmingham-page/birmingham-b9-gutter-cleaning-after-clear-gutter.webp';
const IMG_B9_BEFORE = '/area-pages/birmingham-page/birmingham-b9-gutter-cleaning-before-leaves-blocked-gutter.webp';
const IMG_B14_BEFORE = '/area-pages/kings-heath-page/kings-heath-b14-gutter-cleaning-before-moss-packed-gutter.webp';
const IMG_B14_AFTER = '/area-pages/kings-heath-page/kings-heath-b14-gutter-cleaning-after-clear-gutter.webp';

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
  <strong>📞 Not sure whether to book a spring or autumn gutter clean?</strong><br/>
  WOW Gutters Ltd provides ladder-free <a href="/services/gutter-cleaning/" style="${link}">gutter cleaning</a> and <a href="/services/gutter-inspection/" style="${link}">pole-camera checks</a> across Birmingham and the West Midlands.<br/>
  <a href="tel:07421433910" style="color: #0f172a; font-weight: 700; text-decoration: none;">Call 07421 433910</a> · <a href="/quote/" style="${link}">Get a free quote</a>
</blockquote>`;

const ctaBox = `
<div style="background: linear-gradient(135deg, #f0fdf4 0%, #ffffff 100%); border: 2px solid #19C58B; border-radius: 16px; padding: 28px 32px; margin: 40px 0; box-shadow: 0 4px 20px rgba(25,197,139, 0.12);">
  <h3 style="font-size: 1.4rem; font-weight: 900; color: #0f172a; margin: 0 0 12px 0; line-height: 1.3; text-transform: uppercase;">KEEP YOUR GUTTERS CLEAR IN EVERY SEASON</h3>
  <p style="color: #334155; font-size: 0.98rem; line-height: 1.75; margin: 0 0 20px 0;">Whether you are clearing winter moss in spring or heavy leaf fall in autumn, book a ground-level <a href="/services/gutter-cleaning/" style="${link}">gutter vacuum clean</a> with before-and-after photos across <a href="/" style="${link}">Birmingham</a>, <a href="/gutter-cleaning-kings-heath/" style="${link}">Kings Heath</a>, <a href="/gutter-cleaning-bournville/" style="${link}">Bournville</a>, <a href="/gutter-cleaning-solihull/" style="${link}">Solihull</a>, and <a href="/gutter-cleaning-sutton-coldfield/" style="${link}">Sutton Coldfield</a>.</p>
  <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px; background: #ffffff; border: 1px solid #cbd5e1; border-radius: 12px; padding: 18px 24px;">
    <div>
      <span style="display: block; font-weight: 800; color: #0f172a; font-size: 1rem;">Ready to book your seasonal gutter clean?</span>
      <span style="display: block; color: #64748b; font-size: 0.825rem; margin-top: 2px;">Check our <a href="/gutter-cleaning-prices/" style="${link}">fixed prices</a> or <a href="/gutter-cleaning-calculator/" style="${link}">price calculator</a></span>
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

export const springVsAutumnGutterCleaningBlogPost: BlogPost = {
  id: 'spring-vs-autumn-gutter-cleaning-birmingham',
  seoTitle: 'Spring vs Autumn Gutter Cleaning in Birmingham | WOW Gutters',
  title: 'Spring vs Autumn Gutter Cleaning in Birmingham: Which Clean Prevents More Damage?',
  excerpt:
    'Should you clean your gutters in spring or autumn in Birmingham? Compare winter moss wash-off vs autumn leaf fall and see real B9 & B14 results. Call 07421 433910.',
  image: IMG_HERO,
  date: '2026-12-04',
  views: '0',
  author: 'WOW Gutters Ltd Technical Team',
  authorRole: 'Professional Gutter Cleaning & Repair Specialists',
  category: 'Guides',
  lastUpdated: '2026-12-04',
  featured: true,
  quickAnswer:
    'Autumn (late October to November) is the single most important gutter clean for most Birmingham homes because fallen leaves block outlets before winter frosts. However, homes with mossy concrete roof tiles or sycamore and birch trees nearby also benefit from a spring clean in April or May to clear winter moss wash-off and winged seeds before they germinate.',
  breadcrumbName: 'Spring vs Autumn Gutter Cleaning',
  shortSummary: 'Spring vs Autumn Gutter Clean',
  content: `
<p>Most homeowners know gutters need clearing once a year, yet the timing makes a big difference to how well your roofline survives West Midlands rain. Across <a href="/" style="${link}">Birmingham</a> and surrounding boroughs, the debris that blocks a gutter in April is completely different from what packs the channel in November.</p>

<p>Whether you live under mature oaks in <a href="/gutter-cleaning-kings-heath/" style="${link}">Kings Heath</a> or <a href="/gutter-cleaning-bournville/" style="${link}">Bournville</a>, or in a concrete-tiled semi in <a href="/gutter-cleaning-birmingham/" style="${link}">east Birmingham (B9)</a>, understanding what falls in spring versus autumn helps you avoid <a href="/blog/gutter-sagging-standing-water/" style="${link}">standing water</a> and winter overflow.</p>

${ctaTop}

<nav style="background: #f8fafc; border: 1px solid #e5e7eb; border-radius: 12px; padding: 24px 28px; margin: 32px 0;">
  <h2 style="font-size: 1.2rem; font-weight: 800; color: #0f172a; margin: 0 0 16px 0;">Table of Contents</h2>
  <ol style="margin: 0; padding-left: 20px; color: #334155; line-height: 1.8; font-size: 0.95rem;">
    <li><a href="#what-autumn-brings" style="${link}">What an Autumn Clean Prevents (October–November)</a></li>
    <li><a href="#what-spring-brings" style="${link}">What a Spring Clean Catches (April–May)</a></li>
    <li><a href="#side-by-side" style="${link}">Spring vs Autumn Comparison for UK Homes</a></li>
    <li><a href="#when-twice-a-year" style="${link}">Which Birmingham Homes Need Both Cleans?</a></li>
    <li><a href="#faq" style="${link}">Frequently Asked Questions</a></li>
  </ol>
</nav>

<h2 id="what-autumn-brings" style="${h2}">1. What an Autumn Clean Prevents (October–November)</h2>
<p>If you only book one <a href="/services/gutter-cleaning/" style="${link}">gutter clean</a> a year, late autumn after the bulk of leaf fall is the priority. Wet leaves mat across downpipe mouths, trapping rainwater right before December freezes.</p>

<p>When trapped water freezes inside a blocked run, ice expansion strains <a href="/blog/dripping-gutter-joints/" style="${link}">rubber union joints</a> and pushes brackets off the fascia. Clearing leaves in November prevents winter overspill and reduces the risk of <a href="/blog/prevent-damp-winter/" style="${link}">penetrating damp</a> along external walls.</p>

<figure style="${figure}">
  <img src="${IMG_B9_BEFORE}" alt="Black gutter in Birmingham B9 packed with autumn leaves below concrete roof tiles before cleaning" style="${imgStyle}" />
  <figcaption style="${caption}">Autumn leaves packed inside a B9 Birmingham gutter before ground-based vacuum clearing.</figcaption>
</figure>

<h2 id="what-spring-brings" style="${h2}">2. What a Spring Clean Catches (April–May)</h2>
<p>Even if your gutters were spotless in November, winter frosts loosen clumps of <a href="/services/roof-cleaning/" style="${link}">roof moss</a> from concrete interlocking tiles, and spring winds bring tree blossom, catkins and sycamore helicopter seeds.</p>

<p>Without a spring clear, those seeds land on damp silt and germinate into <a href="/blog/gutters-full-of-weeds/" style="${link}">grass and seedlings inside the gutter</a> during warm summer showers. We regularly see this on tree-lined streets in <a href="/gutter-cleaning-kings-heath/" style="${link}">Kings Heath (B14)</a>, <a href="/gutter-cleaning-solihull/" style="${link}">Solihull</a> and <a href="/gutter-cleaning-sutton-coldfield/" style="${link}">Sutton Coldfield</a>.</p>

<figure style="${figure}">
  <img src="${IMG_B14_BEFORE}" alt="Black gutter in Kings Heath B14 packed with moss and soil below concrete roof tiles" style="${imgStyle}" />
  <figcaption style="${caption}">Moss and soil washed down from concrete roof tiles in Kings Heath (B14) prior to vacuum extraction.</figcaption>
</figure>

<h2 id="side-by-side" style="${h2}">3. Spring vs Autumn Comparison for UK Homes</h2>
<div style="overflow-x: auto; margin: 20px 0;">
<table style="width: 100%; border-collapse: collapse; font-size: 0.95rem; border: 1px solid #e2e8f0;">
  <thead>
    <tr>
      <th style="text-align: left; padding: 10px 14px; background: #f1f5f9; color: #0f172a; font-weight: 700; border-bottom: 1px solid #e2e8f0;">Factor</th>
      <th style="text-align: left; padding: 10px 14px; background: #f1f5f9; color: #0f172a; font-weight: 700; border-bottom: 1px solid #e2e8f0;">Spring Clean (Apr–May)</th>
      <th style="text-align: left; padding: 10px 14px; background: #f1f5f9; color: #0f172a; font-weight: 700; border-bottom: 1px solid #e2e8f0;">Autumn Clean (Oct–Nov)</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td style="padding: 10px 14px; border-bottom: 1px solid #e2e8f0; font-weight: 700;">Main debris</td>
      <td style="padding: 10px 14px; border-bottom: 1px solid #e2e8f0;">Winter roof moss, blossom, sycamore &amp; ash keys</td>
      <td style="padding: 10px 14px; border-bottom: 1px solid #e2e8f0;">Wet autumn leaves, twigs, compacted silt</td>
    </tr>
    <tr>
      <td style="padding: 10px 14px; border-bottom: 1px solid #e2e8f0; font-weight: 700;">Biggest risk avoided</td>
      <td style="padding: 10px 14px; border-bottom: 1px solid #e2e8f0;">Summer weed growth &amp; thunderstorm overflow</td>
      <td style="padding: 10px 14px; border-bottom: 1px solid #e2e8f0;">Frozen standing water, cracked joints &amp; winter damp</td>
    </tr>
    <tr>
      <td style="padding: 10px 14px; border-bottom: 1px solid #e2e8f0; font-weight: 700;">Best for</td>
      <td style="padding: 10px 14px; border-bottom: 1px solid #e2e8f0;">Mossy concrete tile roofs &amp; sycamore-lined roads</td>
      <td style="padding: 10px 14px; border-bottom: 1px solid #e2e8f0;">Every UK home (essential annual baseline)</td>
    </tr>
  </tbody>
</table>
</div>

<figure style="${figure}">
  <img src="${IMG_B14_AFTER}" alt="Clean empty black gutter in Kings Heath B14 after WOW Gutters vacuum clean" style="${imgStyle}" />
  <figcaption style="${caption}">The Kings Heath (B14) gutter run cleared back to bare uPVC and draining freely toward the downpipe.</figcaption>
</figure>

<h2 id="when-twice-a-year" style="${h2}">4. Which Birmingham Homes Need Both Cleans?</h2>
<p>You can keep to one annual autumn visit if your property sits away from tall trees and has clean tiles. Consider booking both a spring and autumn visit — or following our <a href="/blog/gutter-maintenance-schedule/" style="${link}">month-by-month gutter maintenance schedule</a> — if:</p>
<ul>
  <li>You have mature sycamore, oak, lime or horse chestnut trees overhanging the roof</li>
  <li>Concrete roof tiles are visibly shedding moss clumps onto patios and driveways</li>
  <li>Your home has a <a href="/blog/shared-downpipes-corner-hoppers/" style="${link}">shared downpipe or corner hopper</a> carrying runoff from two roofs</li>
  <li>You have previously needed <a href="/services/gutter-repairs/" style="${link}">gutter repairs</a> for sagging brackets or leaking joints</li>
</ul>
<p>Check our <a href="/gutter-cleaning-prices/" style="${link}">fixed gutter cleaning prices</a> or use the <a href="/gutter-cleaning-calculator/" style="${link}">instant price calculator</a> to budget for annual or twice-yearly visits.</p>

${ctaBox}

<h2 id="faq" style="${h2}">Frequently Asked Questions</h2>
<div style="margin-top: 20px;">
  ${faq(
    'If I only clean my gutters once a year, should I choose spring or autumn?',
    'Choose late autumn (late October or November) once most leaves have fallen. That clears the channel before winter frosts and heavy rain arrive.'
  )}
  ${faq(
    'Why do gutters block again in summer if they were cleaned in November?',
    'Winter frosts dislodge roof moss onto concrete tiles, and sycamore and birch trees drop winged seeds in late spring. Those seeds root quickly in damp silt during warm weather unless cleared.'
  )}
  ${faq(
    'How much does a spring or autumn gutter clean cost in Birmingham?',
    'Prices are £100 for a 2-bed home, £110 for a 3-bed home, and from £200 for our Premium Service, including outlet checks and before &amp; after photos. See our <a href="/gutter-cleaning-prices/" style="' + link + '">prices page</a> or <a href="/quote/" style="' + link + '">request a free quote</a>.'
  )}
</div>

<h2 id="book" style="${h2}">Book Your Seasonal Gutter Clean Today</h2>
<p>Protect your roofline before the next heavy downpour. View our <a href="/gutter-cleaning-prices/" style="${link}">prices</a>, <a href="/quote/" style="${link}">request a free quote online</a>, or <a href="/contact/" style="${link}">contact WOW Gutters Ltd</a> on <a href="tel:07421433910" style="${link}">07421 433910</a> for fast, ladder-free service across Birmingham and the West Midlands.</p>
`,
};
