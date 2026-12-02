import type { BlogPost } from './blogTypes';

const IMG_HERO = '/blog-images/home-maintenance-gutter-cleaning/home-maintenance-gutter-cleaning-home.webp';
const IMG_BEFORE = '/blog-images/home-maintenance-gutter-cleaning/home-maintenance-gutter-cleaning-before.webp';
const IMG_AFTER = '/blog-images/home-maintenance-gutter-cleaning/home-maintenance-gutter-cleaning-after.webp';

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
  <strong>📞 Just finished an extension, loft conversion or roof repair?</strong><br/>
  WOW Gutters Ltd provides ladder-free <a href="/services/gutter-cleaning/" style="${link}">gutter vacuum cleaning</a> and <a href="/services/gutter-inspection/" style="${link}">pole-camera inspections</a> across Birmingham and the West Midlands.<br/>
  <a href="tel:07421433910" style="color: #0f172a; font-weight: 700; text-decoration: none;">Call 07421 433910</a> · <a href="/quote/" style="${link}">Get a free online quote</a>
</blockquote>`;

const ctaBox = `
<div style="background: linear-gradient(135deg, #f0fdf4 0%, #ffffff 100%); border: 2px solid #19C58B; border-radius: 16px; padding: 28px 32px; margin: 40px 0; box-shadow: 0 4px 20px rgba(25,197,139, 0.12);">
  <h3 style="font-size: 1.4rem; font-weight: 900; color: #0f172a; margin: 0 0 12px 0; line-height: 1.3; text-transform: uppercase;">CLEAR MORTAR, TILE GRIT &amp; BUILDER DEBRIS SAFELY</h3>
  <p style="color: #334155; font-size: 0.98rem; line-height: 1.75; margin: 0 0 20px 0;">Even brand-new gutters overflow if builder dust, mortar crumbs and off-cuts are sitting in the outlet. Book a ground-level <a href="/services/gutter-cleaning/" style="${link}">gutter clean</a> and <a href="/services/gutter-inspection/" style="${link}">camera check</a> across <a href="/gutter-cleaning-birmingham/" style="${link}">Birmingham</a>, <a href="/gutter-cleaning-solihull/" style="${link}">Solihull</a>, and <a href="/gutter-cleaning-sutton-coldfield/" style="${link}">Sutton Coldfield</a>.</p>
  <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px; background: #ffffff; border: 1px solid #cbd5e1; border-radius: 12px; padding: 18px 24px;">
    <div>
      <span style="display: block; font-weight: 800; color: #0f172a; font-size: 1rem;">Need gutters checked after building work?</span>
      <span style="display: block; color: #64748b; font-size: 0.825rem; margin-top: 2px;">Transparent <a href="/gutter-cleaning-prices/" style="${link}">pricing</a> · Before &amp; after photos on every job</span>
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

export const gutterCleaningAfterBuildingWorkBlogPost: BlogPost = {
  id: 'gutter-cleaning-after-building-work',
  seoTitle: 'Gutter Cleaning After Building Work & Repairs | WOW Gutters',
  title: 'Gutter Cleaning After Building Work, Extensions or Roof Repairs: What Gets Left Behind',
  excerpt:
    'Had a loft conversion, extension, rendering or ridge repointing? Learn why mortar crumbs, tile dust and scaffolding debris block gutters quickly and how ground-based vacuum clearing fixes it.',
  image: IMG_HERO,
  date: '2026-12-02',
  views: '0',
  author: 'WOW Gutters Ltd Technical Team',
  authorRole: 'Professional Gutter Cleaning & Repair Specialists',
  category: 'Maintenance',
  lastUpdated: '2026-12-02',
  featured: true,
  quickAnswer:
    'Building work, roof repointing, loft conversions and extensions regularly leave mortar crumbs, tile dust, felt off-cuts and screws inside gutters and downpipes. Because masonry dust sets into a heavy sludge when wet, even new gutter runs can sag or overflow within weeks. A post-build ground-level vacuum clean and camera inspection clears the debris and checks every joint and bracket.',
  breadcrumbName: 'Gutter Cleaning After Building Work',
  shortSummary: 'Gutters After Building Work',
  content: `
<p>When scaffolding finally comes down after an extension, loft conversion, re-roof or exterior rendering project, most homeowners assume the roofline is good for years. Yet one of the most common call-outs we attend across <a href="/gutter-cleaning-birmingham/" style="${link}">Birmingham</a> and the wider <a href="/" style="${link}">West Midlands</a> is a property whose gutters started overflowing just weeks after building work finished.</p>

<p>Even careful tradespeople working at roof height inevitably drop fine dust, mortar fragments and small off-cuts onto the roof slope — and the next rainstorm washes all of it straight into the <a href="/services/gutter-cleaning/" style="${link}">gutters</a>. Unlike autumn leaves, masonry debris is heavy, abrasive and sets hard inside <a href="/blog/downpipe-blocked-signs-birmingham-homes/" style="${link}">downpipe bends</a> if left alone.</p>

${ctaTop}

<nav style="background: #f8fafc; border: 1px solid #e5e7eb; border-radius: 12px; padding: 24px 28px; margin: 32px 0;">
  <h2 style="font-size: 1.2rem; font-weight: 800; color: #0f172a; margin: 0 0 16px 0;">Table of Contents</h2>
  <ol style="margin: 0; padding-left: 20px; color: #334155; line-height: 1.8; font-size: 0.95rem;">
    <li><a href="#what-lands-in-gutters" style="${link}">5 Types of Builder Debris That End Up in Gutters</a></li>
    <li><a href="#why-mortar-dust-worse" style="${link}">Why Mortar &amp; Tile Dust Are Worse Than Leaves</a></li>
    <li><a href="#scaffolding-damage" style="${link}">Hidden Gutter &amp; Bracket Damage After Scaffolding</a></li>
    <li><a href="#extensions-conservatories" style="${link}">New Extensions, Box Gutters &amp; Conservatory Junctions</a></li>
    <li><a href="#post-build-checklist" style="${link}">What a Post-Build Gutter Clean &amp; Camera Check Includes</a></li>
    <li><a href="#faq" style="${link}">Frequently Asked Questions</a></li>
  </ol>
</nav>

<h2 id="what-lands-in-gutters" style="${h2}">1. Five Types of Builder Debris That End Up in Gutters</h2>
<ul>
  <li><strong>Ridge &amp; verge mortar crumbs:</strong> Repointing ridge tiles or chimneys drops dry sand-and-cement fragments down the roof pitch and into the eaves channel.</li>
  <li><strong>Tile-cutting dust &amp; slate chips:</strong> Angle-grinding concrete or clay tiles during a loft conversion or valley repair sends fine mineral grit into every gutter along that elevation.</li>
  <li><strong>Brickwork &amp; render debris:</strong> External wall insulation, pebble-dashing or K-rend work sheds granules onto lower porch, bay and extension gutters.</li>
  <li><strong>Screws, nails &amp; plastic off-cuts:</strong> Small fixings and membrane scraps roll into downpipe outlets where they snag leaves later on.</li>
  <li><strong>Dislodged roof moss:</strong> Walking on roofs or adjusting tiles shakes loose old <a href="/services/roof-cleaning/" style="${link}">roof moss</a>, which washes down in clumps during the first heavy rain.</li>
</ul>

<figure style="${figure}">
  <img src="${IMG_BEFORE}" alt="Residential gutter filled with grit, moss and debris before vacuum cleaning" style="${imgStyle}" />
  <figcaption style="${caption}">Heavy grit, moss and sediment packed inside a gutter channel before ground-based vacuum extraction.</figcaption>
</figure>

<h2 id="why-mortar-dust-worse" style="${h2}">2. Why Mortar and Tile Dust Are Worse Than Leaves</h2>
<p>Autumn leaves sit lightly on top of a channel and dry out between showers. Fine cement dust, sand and tile grit behave differently: when rain hits them, they sink to the bottom of the uPVC run and compact into a dense, sandy paste.</p>

<p>That extra weight pulls down between brackets — one of the leading triggers of <a href="/blog/gutter-sagging-standing-water/" style="${link}">gutter sagging and standing water</a>. Worse still, sharp grit sitting inside rubber union seals abrades the gasket as the gutter expands and contracts, leading to <a href="/blog/dripping-gutter-joints/" style="${link}">dripping gutter joints</a> and staining on brand-new render or brickwork.</p>

<h2 id="scaffolding-damage" style="${h2}">3. Hidden Gutter and Bracket Damage After Scaffolding</h2>
<p>Scaffolding poles, boards and ladders pressed near the eaves can quietly knock a gutter out of alignment even when nothing looks broken from the street. After scaffolding is struck, a <a href="/services/gutter-inspection/" style="${link}">pole-camera gutter inspection</a> often picks up:</p>
<ul>
  <li>Clipped-out or twisted fascia brackets that leave a low spot holding water</li>
  <li>Partially unseated union joints dripping onto fresh pointing or new <a href="/services/upvc-cleaning/" style="${link}">fascia boards</a></li>
  <li>Downpipe swan-necks knocked slightly off the shoe or hopper</li>
</ul>
<p>Spotting these early means a quick <a href="/services/gutter-repairs/" style="${link}">gutter repair</a> (such as re-clipping a bracket or resealing a union) solves the problem before winter rain causes <a href="/blog/prevent-damp-winter/" style="${link}">penetrating damp</a>.</p>

<figure style="${figure}">
  <img src="${IMG_AFTER}" alt="Clean empty uPVC gutter channel after WOW Gutters vacuum clearance" style="${imgStyle}" />
  <figcaption style="${caption}">The cleared gutter channel after high-reach vacuum extraction and flow testing.</figcaption>
</figure>

<h2 id="extensions-conservatories" style="${h2}">4. New Extensions, Box Gutters and Conservatory Junctions</h2>
<p>Rear extensions and <a href="/blog/cleaning-gutters-above-conservatory/" style="${link}">gutters above conservatories</a> are especially vulnerable after building work. Upper-storey roof works often shed dust onto the lower extension gutter right below, where it is out of sight from the patio.</p>

<p>Our ground-based carbon-fibre vacuum poles reach cleanly over single-storey roofs, porches and glazed conservatories in <a href="/gutter-cleaning-solihull/" style="${link}">Solihull</a>, <a href="/gutter-cleaning-sutton-coldfield/" style="${link}">Sutton Coldfield</a> and across <a href="/gutter-cleaning-birmingham/" style="${link}">Birmingham</a> without leaning ladders against new tiles or glass.</p>

<h2 id="post-build-checklist" style="${h2}">5. What a Post-Build Gutter Clean and Camera Check Includes</h2>
<ol>
  <li><strong>High-reach camera check:</strong> We inspect every eaves run, valley outlet and extension gutter for mortar lumps, tile chips and slipped brackets.</li>
  <li><strong>Industrial vacuum extraction:</strong> All heavy grit, sludge and off-cuts are vacuumed directly from ground level into our sealed drum.</li>
  <li><strong>Downpipe &amp; flow check:</strong> Every outlet and downpipe is checked so fine dust hasn&apos;t formed a plug at the bottom bend.</li>
  <li><strong>Before &amp; after photo proof:</strong> You receive clear photos of the cleared runs and a straight note if any bracket or joint needs <a href="/services/gutter-repairs/" style="${link}">repair</a>.</li>
</ol>
<p>You can also read our guide on <a href="/blog/stop-gutters-blocking/" style="${link}">how to stop gutters blocking again</a> once your build is complete.</p>

${ctaBox}

<h2 id="faq" style="${h2}">Frequently Asked Questions</h2>
<div style="margin-top: 20px;">
  ${faq(
    'Should I get my gutters cleaned even if brand-new guttering was fitted during an extension?',
    'Yes, if roofers, plasterers or bricklayers continued working above or beside the new guttering. Mortar crumbs, render granules and tile-cutting dust frequently wash into brand-new channels before handover.'
  )}
  ${faq(
    'Can a gutter vacuum remove wet mortar grit and small tile chips?',
    'Yes. Our commercial gutter vacuum handles wet silt, sand, grit and small loose masonry fragments from ground level. If any large solidified mortar lump is wedged in an outlet, we spot it on the pole camera and advise you straight away.'
  )}
  ${faq(
    'How much does a post-building-work gutter clean cost?',
    'Standard cleans start from £100 for a 2-bed home and £110 for a 3-bed home, with full rates listed on our <a href="/gutter-cleaning-prices/" style="' + link + '">gutter cleaning prices</a> page. You can also <a href="/quote/" style="' + link + '">request a free quote</a> online.'
  )}
  ${faq(
    'Do you check for scaffolding damage to joints and brackets at the same time?',
    'Yes. Our pole camera inspects brackets, unions and stop-ends along every run, and if anything was knocked loose we can fix it via our <a href="/services/gutter-repairs/" style="' + link + '">gutter repairs service</a>.'
  )}
</div>

<h2 id="book" style="${h2}">Book Your Post-Build Gutter Clean Today</h2>
<p>Protect your new extension, render or roof repair from avoidable overflow. Check our <a href="/gutter-cleaning-prices/" style="${link}">prices</a>, <a href="/quote/" style="${link}">request a free quote online</a>, or <a href="/contact/" style="${link}">contact WOW Gutters Ltd</a> on <a href="tel:07421433910" style="${link}">07421 433910</a> for ladder-free service across Birmingham and the West Midlands.</p>
`,
};
