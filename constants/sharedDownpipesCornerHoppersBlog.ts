import type { BlogPost } from './blogTypes';

const IMG_HERO = '/area-pages/rubery-rednal-page/rubery-rednal-b45-gutter-cleaning-after-clear-gutter.webp';
const IMG_RUBERY_BEFORE = '/area-pages/rubery-rednal-page/rubery-rednal-b45-gutter-cleaning-before-silt-moss-gutter.webp';
const IMG_WALSALL_BEFORE = '/area-pages/walsall-page/walsall-gutter-cleaning-before-moss-blocked-gutter.webp';
const IMG_WALSALL_AFTER = '/area-pages/walsall-page/walsall-gutter-cleaning-after-clear-gutter.webp';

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
  <strong>📞 Water spilling from a shared downpipe or corner hopper?</strong><br/>
  WOW Gutters Ltd provides ladder-free <a href="/services/gutter-cleaning/" style="${link}">gutter cleaning</a> and <a href="/services/gutter-inspection/" style="${link}">camera inspections</a> across Birmingham and the West Midlands.<br/>
  <a href="tel:07421433910" style="color: #0f172a; font-weight: 700; text-decoration: none;">Call 07421 433910</a> · <a href="/quote/" style="${link}">Get a free quote</a>
</blockquote>`;

const ctaBox = `
<div style="background: linear-gradient(135deg, #f0fdf4 0%, #ffffff 100%); border: 2px solid #19C58B; border-radius: 16px; padding: 28px 32px; margin: 40px 0; box-shadow: 0 4px 20px rgba(25,197,139, 0.12);">
  <h3 style="font-size: 1.4rem; font-weight: 900; color: #0f172a; margin: 0 0 12px 0; line-height: 1.3; text-transform: uppercase;">CLEAR SHARED DOWNPIPES &amp; CORNER HOPPERS BEFORE DAMP SETS IN</h3>
  <p style="color: #334155; font-size: 0.98rem; line-height: 1.75; margin: 0 0 20px 0;">A single blocked hopper or shared outlet can overflow across two homes at once. Book a ground-level <a href="/services/gutter-cleaning/" style="${link}">gutter vacuum clean</a> with before-and-after photos across <a href="/" style="${link}">Birmingham</a>, <a href="/gutter-cleaning-rubery/" style="${link}">Rubery</a>, <a href="/gutter-cleaning-walsall/" style="${link}">Walsall</a>, and <a href="/gutter-cleaning-solihull/" style="${link}">Solihull</a>.</p>
  <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px; background: #ffffff; border: 1px solid #cbd5e1; border-radius: 12px; padding: 18px 24px;">
    <div>
      <span style="display: block; font-weight: 800; color: #0f172a; font-size: 1rem;">Need a shared gutter or hopper checked?</span>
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

export const sharedDownpipesCornerHoppersBlogPost: BlogPost = {
  id: 'shared-downpipes-corner-hoppers',
  seoTitle: 'Shared Downpipes & Corner Hoppers: Blockage Guide | WOW Gutters',
  title: 'Shared Downpipes and Corner Hoppers: Why Neighbouring Gutters Overflow First',
  excerpt:
    'Why shared downpipes and corner hoppers overflow first on Birmingham semis and terraces — and how ground-level vacuum clearing fixes it. Call 07421 433910.',
  image: IMG_HERO,
  date: '2026-12-03',
  views: '0',
  author: 'WOW Gutters Ltd Technical Team',
  authorRole: 'Professional Gutter Cleaning & Repair Specialists',
  category: 'Guides',
  lastUpdated: '2026-12-03',
  featured: true,
  quickAnswer:
    'Shared downpipes and corner hoppers take double the roof runoff of a standard gutter run, so moss, silt and leaves compact at the outlet twice as fast. Even if your own gutter length is clean, debris washed from next door or a roof valley can choke the hopper and force water over the party wall. Ground-based vacuum clearing and outlet checks restore full flow.',
  breadcrumbName: 'Shared Downpipes & Corner Hoppers',
  shortSummary: 'Shared Downpipes & Hoppers',
  content: `
<p>On thousands of 1930s semis, Victorian terraces and linked-garage homes across <a href="/" style="${link}">Birmingham</a> and the wider West Midlands, two properties share a single rainwater downpipe — or channel two roof slopes into one corner hopper. That setup saves pipework when it is clean, but it creates a bottleneck the moment moss or leaves start washing down from either roof.</p>

<p>Homeowners in <a href="/gutter-cleaning-kings-heath/" style="${link}">Kings Heath</a>, <a href="/gutter-cleaning-bournville/" style="${link}">Bournville</a>, <a href="/gutter-cleaning-rubery/" style="${link}">Rubery &amp; Rednal</a> and <a href="/gutter-cleaning-walsall/" style="${link}">Walsall</a> often call us puzzled because water is pouring down the wall right on the boundary even though they cleared their side the year before. In almost every case, the culprit is the shared outlet or hopper.</p>

${ctaTop}

<nav style="background: #f8fafc; border: 1px solid #e5e7eb; border-radius: 12px; padding: 24px 28px; margin: 32px 0;">
  <h2 style="font-size: 1.2rem; font-weight: 800; color: #0f172a; margin: 0 0 16px 0;">Table of Contents</h2>
  <ol style="margin: 0; padding-left: 20px; color: #334155; line-height: 1.8; font-size: 0.95rem;">
    <li><a href="#why-hopppers-block-first" style="${link}">Why Shared Downpipes &amp; Hoppers Block Twice as Fast</a></li>
    <li><a href="#real-area-examples" style="${link}">What We Find Inside Blocked Outlets Across the West Midlands</a></li>
    <li><a href="#boundary-damp-risk" style="${link}">Why Boundary Overflows Cause Damp Faster Than Mid-Wall Leaks</a></li>
    <li><a href="#how-we-clear-shared-runs" style="${link}">How Ground-Level Vacuum Clearing Handles Shared Outlets</a></li>
    <li><a href="#faq" style="${link}">Frequently Asked Questions</a></li>
  </ol>
</nav>

<h2 id="why-hopppers-block-first" style="${h2}">1. Why Shared Downpipes and Hoppers Block Twice as Fast</h2>
<p>A standard semi-detached front or rear gutter only carries rainwater from one roof pitch into its downpipe. When two neighbours share an outlet — as explained in our <a href="/blog/gutter-cleaning-semi-detached-shared-boundary-birmingham/" style="${link}">semi-detached shared boundary guide</a> — that single 68mm pipe handles twice the roof area and twice the <a href="/services/roof-cleaning/" style="${link}">roof moss</a>.</p>

<ul>
  <li><strong>Double sediment load:</strong> Silt from concrete interlocking tiles washes from both roofs into one outlet, settling into a thick plug.</li>
  <li><strong>Box &amp; corner hoppers slow water down:</strong> Older square hoppers (common on <a href="/blog/terraced-house-gutters/" style="${link}">terraced houses</a> and bay-fronted semis) act like catch-basins where twigs and sycamore seeds snag before entering the vertical pipe.</li>
  <li><strong>Hidden valley inflows:</strong> Where a pitched porch or extension meets the main roof, valley water rushes straight into the corner hopper during heavy downpours.</li>
</ul>

<figure style="${figure}">
  <img src="${IMG_RUBERY_BEFORE}" alt="Silt and moss blocking a white uPVC gutter in Rubery & Rednal B45 before vacuum cleaning" style="${imgStyle}" />
  <figcaption style="${caption}">Dark silt and moss washed off concrete interlocking roof tiles in Rubery &amp; Rednal (B45) before vacuum clearance.</figcaption>
</figure>

<h2 id="real-area-examples" style="${h2}">2. What We Find Inside Blocked Outlets Across the West Midlands</h2>
<p>In <a href="/gutter-cleaning-rubery/" style="${link}">Rubery &amp; Rednal (B45)</a> and <a href="/gutter-cleaning-walsall/" style="${link}">Walsall</a>, concrete roof tiles shed steady amounts of moss and grit every time it rains. That heavy wet sludge travels down the gutter fall until it hits the outlet grille or swan-neck bend.</p>

<p>Once the outlet narrows by even 30%, light rain still trickles through — which is why homeowners often miss the early <a href="/blog/downpipe-blocked-signs-birmingham-homes/" style="${link}">signs of a blocked downpipe</a> until a heavy storm sends water cascading over the hopper rim.</p>

<figure style="${figure}">
  <img src="${IMG_WALSALL_BEFORE}" alt="Thick moss and debris blocking a gutter run in Walsall before cleaning" style="${imgStyle}" />
  <figcaption style="${caption}">Thick moss and leaves holding standing water in a Walsall gutter run before ground-based clearing.</figcaption>
</figure>

<h2 id="boundary-damp-risk" style="${h2}">3. Why Boundary Overflows Cause Damp Faster Than Mid-Wall Leaks</h2>
<p>Because shared downpipes sit right on the party-wall line or inside a narrow side alley, overflowing water hits the same patch of brickwork repeatedly. Over time this saturates mortar joints, stains <a href="/services/upvc-cleaning/" style="${link}">fascias and soffits</a>, and weighs down brackets — leading to <a href="/blog/gutter-sagging-standing-water/" style="${link}">gutter sagging and standing water</a> or <a href="/blog/dripping-gutter-joints/" style="${link}">dripping gutter joints</a>.</p>

<p>If a joint or bracket on the shared run has already pulled loose, a quick <a href="/services/gutter-repairs/" style="${link}">gutter repair</a> after cleaning restores the fall so water drains cleanly down the pipe instead of backing up toward next door.</p>

<figure style="${figure}">
  <img src="${IMG_WALSALL_AFTER}" alt="Clean cleared gutter channel in Walsall after WOW Gutters vacuum clean" style="${imgStyle}" />
  <figcaption style="${caption}">The same Walsall gutter run cleared to the base and draining freely after vacuum extraction and pole-camera check.</figcaption>
</figure>

<h2 id="how-we-clear-shared-runs" style="${h2}">4. How Ground-Level Vacuum Clearing Handles Shared Outlets</h2>
<ol>
  <li><strong>Pole-camera inspection:</strong> Using our wireless <a href="/services/gutter-inspection/" style="${link}">gutter inspection camera</a>, we check your gutter run, the shared hopper, and the outlet mouth before starting.</li>
  <li><strong>High-reach vacuum extraction:</strong> We vacuum silt, moss and leaves from ground level without resting ladders against shared brickwork, porches or conservatories.</li>
  <li><strong>Downpipe &amp; flow check:</strong> Every outlet is checked so water clears freely down the vertical pipe.</li>
  <li><strong>Before &amp; after photo proof:</strong> You receive clear photos of the cleared channel and outlet — ideal for sharing with a neighbour or landlord.</li>
</ol>
<p>To check what a clean costs for your home, view our <a href="/gutter-cleaning-prices/" style="${link}">gutter cleaning prices</a> or try the <a href="/gutter-cleaning-calculator/" style="${link}">instant price calculator</a>, or read our <a href="/blog/gutter-cleaning-cost-guide/" style="${link}">UK gutter cleaning cost guide</a>.</p>

${ctaBox}

<h2 id="faq" style="${h2}">Frequently Asked Questions</h2>
<div style="margin-top: 20px;">
  ${faq(
    'Can you clear a shared downpipe hopper from my side of the property?',
    'In most cases yes — our high-reach vacuum poles can clear right up to and inside the shared hopper mouth from your own driveway or garden. If a blockage sits further along a neighbour’s roof, we show you on the pole camera so you can agree access together.'
  )}
  ${faq(
    'Why does my gutter overflow when my own section looks clear?',
    'Water can back up from a choked shared downpipe, a blocked swan-neck bend, or debris washed down from the adjoining roof. Checking the outlet with a pole camera spots the restriction immediately.'
  )}
  ${faq(
    'How much does it cost to clear gutters with a shared downpipe?',
    'Standard cleans cost £100 for a 2-bed home and £110 for a 3-bed home, including outlet checks and before &amp; after photos. See our <a href="/gutter-cleaning-prices/" style="' + link + '">prices page</a> or <a href="/quote/" style="' + link + '">request a free quote</a>.'
  )}
</div>

<h2 id="book" style="${h2}">Book Your Gutter &amp; Hopper Clean Today</h2>
<p>Stop boundary overflows before they mark your brickwork or soak the party wall. Check our <a href="/gutter-cleaning-prices/" style="${link}">prices</a>, <a href="/quote/" style="${link}">request a free quote online</a>, or <a href="/contact/" style="${link}">contact WOW Gutters Ltd</a> on <a href="tel:07421433910" style="${link}">07421 433910</a> for fast service across Birmingham and the West Midlands.</p>
`,
};
