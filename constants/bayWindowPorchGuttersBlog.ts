import type { BlogPost } from './blogTypes';

const IMG_HERO = '/area-pages/evesham-page/evesham-wr11-gutter-cleaning-after-clear-gutter.webp';
const IMG_BEFORE = '/area-pages/evesham-page/evesham-wr11-gutter-cleaning-before-leaves-moss-blocked-gutter.webp';
const IMG_SILT = '/jobs/gutter-cleaning-before-silt-white-gutter.webp';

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
  <strong>📞 Water dripping over your front bay window, porch or side lean-to?</strong><br/>
  WOW Gutters Ltd provides ladder-free <a href="/services/gutter-cleaning/" style="${link}">gutter vacuum cleaning</a> and <a href="/services/gutter-inspection/" style="${link}">pole-camera checks</a> across Birmingham and the West Midlands.<br/>
  <a href="tel:07421433910" style="color: #0f172a; font-weight: 700; text-decoration: none;">Call 07421 433910</a> · <a href="/quote/" style="${link}">Get a free quote</a>
</blockquote>`;

const ctaBox = `
<div style="background: linear-gradient(135deg, #f0fdf4 0%, #ffffff 100%); border: 2px solid #19C58B; border-radius: 16px; padding: 28px 32px; margin: 40px 0; box-shadow: 0 4px 20px rgba(25,197,139, 0.12);">
  <h3 style="font-size: 1.4rem; font-weight: 900; color: #0f172a; margin: 0 0 12px 0; line-height: 1.3; text-transform: uppercase;">CLEAR BAY, PORCH &amp; LEAN-TO GUTTERS SAFELY</h3>
  <p style="color: #334155; font-size: 0.98rem; line-height: 1.75; margin: 0 0 20px 0;">Small lower-roof gutters catch heavy runoff from upper tiles and overflow straight onto window frames and doorways. Book a ground-level <a href="/services/gutter-cleaning/" style="${link}">gutter clean</a> with before-and-after photos across <a href="/" style="${link}">Birmingham</a>, <a href="/gutter-cleaning-solihull/" style="${link}">Solihull</a>, <a href="/gutter-cleaning-walsall/" style="${link}">Walsall</a>, and <a href="/gutter-cleaning-evesham/" style="${link}">Evesham</a>.</p>
  <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px; background: #ffffff; border: 1px solid #cbd5e1; border-radius: 12px; padding: 18px 24px;">
    <div>
      <span style="display: block; font-weight: 800; color: #0f172a; font-size: 1rem;">Need bay or porch gutters cleared?</span>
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

export const bayWindowPorchGuttersBlogPost: BlogPost = {
  id: 'bay-window-porch-lean-to-gutters',
  seoTitle: 'Bay Window, Porch & Lean-To Gutters: Blockage Guide',
  title: 'Bay Window, Porch and Lean-To Gutters: Why Small Lower Roofs Overflow First',
  excerpt:
    'Why small gutters on bay windows, porches and lean-to roofs overflow before the main roofline — and how ground-level vacuum clearing stops damp. Call 07421 433910.',
  image: IMG_HERO,
  date: '2026-12-07',
  views: '0',
  author: 'WOW Gutters Ltd Technical Team',
  authorRole: 'Professional Gutter Cleaning & Repair Specialists',
  category: 'Maintenance',
  lastUpdated: '2026-12-07',
  featured: true,
  quickAnswer:
    'Bay window, porch and lean-to gutters sit directly beneath upper roof slopes, so they catch extra moss, leaves and grit washed down from above. Because they often use narrow half-round channels, shallow falls and tight mitred corners, they clog faster than main eaves gutters and spill water straight onto window frames, brickwork and front steps.',
  breadcrumbName: 'Bay Window & Porch Gutters',
  shortSummary: 'Bay & Porch Gutters',
  content: `
<p>When homeowners think about gutter maintenance, they usually look up at the top eaves below the main roof. Yet on 1930s semis, Victorian terraces and extended homes across <a href="/" style="${link}">Birmingham</a> and the West Midlands, the first gutter to drip or spill over in heavy rain is often the short run above a front bay window, porch or side lean-to.</p>

<p>Because these lower roofs sit close to ground-floor windows and front doors, even a small overflow quickly leaves green algae streaks on <a href="/services/upvc-cleaning/" style="${link}">uPVC frames</a>, softens timber sills, or sends water down beside the damp-proof course. Just like <a href="/blog/cleaning-gutters-above-conservatory/" style="${link}">gutters above a conservatory</a>, they are easy to miss until rainwater starts dripping past the window.</p>

${ctaTop}

<nav style="background: #f8fafc; border: 1px solid #e5e7eb; border-radius: 12px; padding: 24px 28px; margin: 32px 0;">
  <h2 style="font-size: 1.2rem; font-weight: 800; color: #0f172a; margin: 0 0 16px 0;">Table of Contents</h2>
  <ol style="margin: 0; padding-left: 20px; color: #334155; line-height: 1.8; font-size: 0.95rem;">
    <li><a href="#why-lower-gutters-block" style="${link}">Why Bay, Porch &amp; Lean-To Gutters Block Faster</a></li>
    <li><a href="#damage-around-windows" style="${link}">What Overflowing Porch &amp; Bay Gutters Damage</a></li>
    <li><a href="#why-ladders-risky" style="${link}">Why Ladders Against Bay Roofs &amp; Canopies Cause Problems</a></li>
    <li><a href="#ground-based-clean" style="${link}">How Ground-Level Vacuum Clearing Protects Lower Roofs</a></li>
    <li><a href="#faq" style="${link}">Frequently Asked Questions</a></li>
  </ol>
</nav>

<h2 id="why-lower-gutters-block" style="${h2}">1. Why Bay, Porch and Lean-To Gutters Block Faster</h2>
<ul>
  <li><strong>Debris drops from two levels:</strong> If the upper main gutter overflows or if <a href="/services/roof-cleaning/" style="${link}">roof moss</a> slides down the upper pitch, it lands straight onto the porch or bay roof below and washes into the lower channel.</li>
  <li><strong>Tight 90° and 135° corners:</strong> Bay windows turn through sharp external angles where leaves, twigs and silt snag much more easily than along a straight run.</li>
  <li><strong>Shallow gradients &amp; narrow outlets:</strong> Short porch and canopy runs are often fitted nearly level with a small-bore downpipe, creating <a href="/blog/gutter-sagging-standing-water/" style="${link}">standing water</a> that traps fine grit.</li>
  <li><strong>Shared or tucked-away outlets:</strong> Side lean-to roofs frequently discharge into a <a href="/blog/shared-downpipes-corner-hoppers/" style="${link}">corner hopper or narrow side-alley downpipe</a> that is out of sight from the front garden.</li>
</ul>

<figure style="${figure}">
  <img src="${IMG_BEFORE}" alt="Gutter filled with wet leaves, moss and sludge below concrete roof tiles before cleaning" style="${imgStyle}" />
  <figcaption style="${caption}">Wet leaves, moss and dark sludge sitting in a residential gutter run before ground-based vacuum extraction.</figcaption>
</figure>

<h2 id="damage-around-windows" style="${h2}">2. What Overflowing Porch and Bay Gutters Damage</h2>
<p>Unlike a high eaves leak that splashes onto a garden path, a blocked bay or porch gutter dumps water right onto the most vulnerable parts of your frontage:</p>
<ul>
  <li><strong>Bay window frames &amp; masonry sills:</strong> Constant dripping saturates mortar joints above the bay, stains render and leads to <a href="/blog/prevent-damp-winter/" style="${link}">penetrating damp</a> around upstairs or ground-floor window reveals.</li>
  <li><strong>Front door thresholds &amp; steps:</strong> Water cascading off a porch canopy turns paths slippery in winter frosts and pools right at the base of the brickwork.</li>
  <li><strong>Stretched corner seals:</strong> Wet silt sitting inside bay angles freezes in cold snaps, opening up <a href="/blog/dripping-gutter-joints/" style="${link}">dripping gutter joints</a>.</li>
</ul>

<figure style="${figure}">
  <img src="${IMG_SILT}" alt="Fine silt and cobwebs inside a white uPVC gutter before cleaning" style="${imgStyle}" />
  <figcaption style="${caption}">Fine silt and cobwebs lining a white uPVC gutter — enough to slow drainage in tight bay corners and porch outlets.</figcaption>
</figure>

<h2 id="why-ladders-risky" style="${h2}">3. Why Ladders Against Bay Roofs and Canopies Cause Problems</h2>
<p>Leaning a ladder onto a tiled bay roof, fibreglass porch canopy or corrugated lean-to sheet puts concentrated weight on lightweight timbers and lead flashing. It is also one of the easiest ways to crack a fragile tile or push a short uPVC fascia out of true.</p>

<p>Our <a href="/services/gutter-cleaning/" style="${link}">ground-based gutter vacuum system</a> reaches cleanly over bays, porches and extensions from the driveway or pavement without resting a ladder anywhere near the roof.</p>

<h2 id="ground-based-clean" style="${h2}">4. How Ground-Level Vacuum Clearing Protects Lower Roofs</h2>
<ol>
  <li><strong>Pole-camera check:</strong> Our <a href="/services/gutter-inspection/" style="${link}">pole-camera inspection</a> looks inside every bay angle, porch run and lean-to outlet before we start.</li>
  <li><strong>Vacuum extraction:</strong> We clear wet leaves, moss and silt from ground level so nothing is dropped onto your windowsills or front path.</li>
  <li><strong>Angle &amp; joint check:</strong> If a bay corner seal has perished or a bracket has slipped, we can flag it or fix it via our <a href="/services/gutter-repairs/" style="${link}">gutter repairs service</a>.</li>
  <li><strong>Before &amp; after photos:</strong> You get clear photo proof of both the main roofline and every lower porch, bay or extension gutter.</li>
</ol>
<p>To see what a full visit costs for your property, check our <a href="/gutter-cleaning-prices/" style="${link}">gutter cleaning prices</a> or try the <a href="/gutter-cleaning-calculator/" style="${link}">instant price calculator</a>.</p>

${ctaBox}

<h2 id="faq" style="${h2}">Frequently Asked Questions</h2>
<div style="margin-top: 20px;">
  ${faq(
    'Are bay window and porch gutters included in a standard gutter clean?',
    'Mention any bay windows, porches, garages or lean-to roofs when you request your quote so we include every run in your fixed price before we arrive.'
  )}
  ${faq(
    'Why does my bay window gutter drip at the corner even when it is not raining heavily?',
    'Bay windows have tight angled unions that trap fine silt and hold standing water. Over time the rubber gasket flattens or splits, causing a steady drip that can be cleared and resealed.'
  )}
  ${faq(
    'Can you clean side lean-to gutters without climbing onto the lean-to roof?',
    'Yes. Our carbon-fibre vacuum poles reach over lean-to roofs and narrow side passages from ground level, avoiding any weight on polycarbonate or fragile sheets.'
  )}
</div>

<h2 id="book" style="${h2}">Book Your Gutter Clean Today</h2>
<p>Stop bay window drips and porch overflows before the next heavy downpour. View our <a href="/gutter-cleaning-prices/" style="${link}">prices</a>, <a href="/quote/" style="${link}">request a free quote online</a>, or <a href="/contact/" style="${link}">contact WOW Gutters Ltd</a> on <a href="tel:07421433910" style="${link}">07421 433910</a> for ladder-free service across <a href="/gutter-cleaning-birmingham/" style="${link}">Birmingham districts</a> and the West Midlands.</p>
`,
};
