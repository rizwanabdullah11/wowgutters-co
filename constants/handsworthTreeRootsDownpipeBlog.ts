import type { BlogPost } from './blogTypes';

const IMG = '/blog-images/handsworth-image';
const link = 'color: #047857; font-weight: 600; text-decoration: none;';
const h2 = 'font-size: 1.5rem; font-weight: 800; color: #0f172a; margin-top: 40px;';
const figure = 'margin: 24px 0;';
const imgStyle = 'width: 100%; height: auto; border-radius: 8px; display: block;';
const caption = 'font-size: 0.85rem; color: #64748b; margin-top: 8px; text-align: center;';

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

const ctaBox = `
<div style="display: flex; align-items: center; justify-content: space-between; gap: 32px; background: #ffffff; border: 1px solid #e5e7eb; border-radius: 16px; padding: 32px 36px; margin: 40px 0; box-shadow: 0 2px 12px rgba(0,0,0,0.06); flex-wrap: wrap;">
  <div style="flex: 1; min-width: 220px;">
    <h3 style="font-size: 1.6rem; font-weight: 900; color: #0f172a; margin: 0 0 12px 0; line-height: 1.2;">BOOK YOUR HANDSWORTH GUTTER CLEAN</h3>
    <p style="color: #475569; font-size: 0.95rem; line-height: 1.7; margin: 0;">Free quote, no hidden charges. Before and after photos on every B21 job — fully insured service.</p>
  </div>
  <div style="background: #f8fafc; border-radius: 12px; padding: 24px 28px; min-width: 220px; text-align: center; box-shadow: 0 1px 6px rgba(0,0,0,0.06);">
    <a href="/quote/" style="display: flex; align-items: center; justify-content: center; gap: 10px; background: #047857; color: #ffffff; font-size: 1.05rem; font-weight: 700; padding: 14px 28px; border-radius: 8px; text-decoration: none; margin-bottom: 16px;">
      <span style="font-size: 1rem;">&#9658;</span> Get A Free Quote
    </a>
    <p style="color: #64748b; font-size: 0.8rem; margin: 0 0 6px 0;">Call for same-day availability</p>
    <a href="tel:07421433910" style="color: #047857; font-size: 1.4rem; font-weight: 900; text-decoration: none; letter-spacing: -0.5px;">07421 433910</a>
  </div>
</div>`;

export const handsworthTreeRootsDownpipeBlogPost: BlogPost = {
  id: 'tree-roots-downpipe-handsworth',
  seoTitle: 'Tree Roots Blocking a Downpipe in Handsworth B21 | WOW Gutters',
  title: 'We Pulled a Tree Out of a Gutter in Handsworth (B21) — and the Roots Went Down the Downpipe',
  excerpt:
    'A real job in Handsworth B21: a gutter packed with plants and a 1-metre tree whose roots had grown deep inside the downpipe. See the video, the before and after photos, and how to stop it happening to your home.',
  image: `${IMG}/handsworth-gutter-cleaning-hero.webp`,
  date: '2026-11-30',
  views: '0',
  author: 'WOW Gutters Ltd Technical Team',
  authorRole: 'Professional Gutter Cleaning Specialists',
  category: 'Maintenance',
  lastUpdated: '2026-11-30',
  featured: true,
  quickAnswer:
    'On a job in Handsworth B21, WOW Gutters found a gutter overgrown with plants and a self-seeded tree rooted at the downpipe outlet, with roots running deep inside the pipe. We removed the tree and full root mass by hand, cleared the gutter, flow-tested the downpipe and photographed the result. Book a clean at least once a year to stop seeds taking root. Free quote: 07421 433910.',
  breadcrumbName: 'Tree Roots in Downpipe Handsworth B21',
  shortSummary: 'Tree roots blocked downpipe',
  content: `
<p>Most blocked gutters we see across Birmingham are full of leaves, moss and silt. This one in Handsworth, B21, was different.</p>

<p>The gutter running along a lean-to roof was so overgrown it looked like a hedge. And at the downpipe outlet, a young tree around a metre tall had taken root — healthy, leafy and very much alive. When our engineer took hold of it and pulled, the tree kept coming. A long, thick rope of roots slid up out of the downpipe, almost as long as the tree itself.</p>

<p>That root mass had been sitting inside the pipe, stopping rainwater from draining away. Here is what we found, why it happens, and what it could have cost the homeowner if it had been left.</p>

<figure style="${figure}">
  <video controls playsinline preload="none" poster="${IMG}/handsworth-gutter-cleaning-video-poster.webp" width="478" height="850" style="width: 100%; max-width: 420px; height: auto; border-radius: 8px; display: block; margin: 0 auto; background: #000;">
    <source src="${IMG}/handsworth-gutter-cleaning-video.mp4" type="video/mp4" />
    Your browser does not support the video tag.
  </video>
  <figcaption style="${caption}">A metre of tree roots pulled out of a downpipe in Handsworth, B21 — WOW Gutters Ltd</figcaption>
</figure>

<blockquote style="border-left: 4px solid #19C58B; padding: 16px 20px; margin: 24px 0; background: #f0fdf4; border-radius: 0 8px 8px 0; color: #1e293b;">
  <strong>📞 Seen plants growing in your gutters?</strong><br/>
  We are taking bookings in Handsworth and across north-west Birmingham now.<br/>
  <a href="tel:07421433910" style="color: #0f172a; font-weight: 700; text-decoration: none;">Call 07421 433910</a> — free quote, no obligation.
</blockquote>

<h2 style="${h2}">Table of Contents</h2>
<ul>
  <li><a href="#what-we-found" style="${link}">What We Found on This Handsworth Property</a></li>
  <li><a href="#how-trees-grow" style="${link}">How Does a Tree End Up Growing in a Gutter?</a></li>
  <li><a href="#why-serious" style="${link}">Why Roots in a Downpipe Are a Serious Problem</a></li>
  <li><a href="#how-we-cleared-it" style="${link}">How We Cleared It</a></li>
  <li><a href="#warning-signs" style="${link}">Signs Your Gutters Need Attention</a></li>
  <li><a href="#how-often" style="${link}">How Often Should Gutters Be Cleaned in Birmingham?</a></li>
  <li><a href="#faq" style="${link}">FAQs</a></li>
</ul>

<h2 id="what-we-found" style="${h2}">What We Found on This Handsworth Property</h2>

<p>The property has a lean-to with a translucent roof running down a narrow side passage beside a brick wall. The gutter along its edge had not been cleared for a long time, and nature had moved in.</p>

<figure style="${figure}">
  <img src="${IMG}/handsworth-gutter-cleaning-before.webp" alt="Before gutter cleaning in Handsworth B21 — gutter completely overgrown with plants along a lean-to roof" width="1200" height="1600" loading="lazy" style="${imgStyle} max-width: 520px; margin: 0 auto;" />
  <figcaption style="${caption}">Before: the gutter along the lean-to roof, packed with thick plant growth</figcaption>
</figure>

<p>On arrival we found:</p>
<ul>
  <li><strong>Dense plant growth along the full gutter run</strong> — rooted in years of rotted leaves and silt</li>
  <li><strong>A self-seeded tree sapling</strong> about 1 metre tall, growing directly out of the gutter at the downpipe outlet</li>
  <li><strong>A thick root ball</strong> sitting in the gutter where debris had built up</li>
  <li><strong>Roots running deep inside the downpipe</strong> — once pulled out, they hung down almost the full height of the ground-floor wall</li>
  <li><strong>No clear route for rainwater</strong> — with the outlet choked, water could only spill over the gutter edge and down the wall</li>
</ul>

<p>It is the clearest example we have filmed of how a small amount of debris turns into a serious blockage when it is left for a few years.</p>

<h2 id="how-trees-grow" style="${h2}">How Does a Tree End Up Growing in a Gutter?</h2>

<p>It starts small. Seeds are blown in by the wind or dropped by birds. On their own they would wash away — but a gutter that has not been cleaned gives them everything they need:</p>
<ol>
  <li><strong>Soil</strong> — rotting leaves and roof grit break down into a rich, compost-like layer</li>
  <li><strong>Water</strong> — every shower tops it up, and a part-blocked outlet holds water like a plant pot</li>
  <li><strong>Light</strong> — gutters get plenty of it</li>
  <li><strong>Time</strong> — one missed clean becomes two, then three</li>
</ol>

<p>The downpipe outlet is the worst place for this to happen. Debris naturally gathers there, it stays damp the longest, and roots have a ready-made channel to grow down into. Handsworth has plenty of mature trees and green space, so homes here collect more seeds and leaves than most. If your property sits under trees, our guide to <a href="/blog/tree-gutter-cleaning/" style="${link}">gutter cleaning schedules for homes near trees</a> is worth a read.</p>

${ctaBox}

<h2 id="why-serious" style="${h2}">Why Roots in a Downpipe Are a Serious Problem</h2>

<p>A few plants in a gutter can look harmless, even a bit charming. They are not. Left in place, they can cause:</p>
<ul>
  <li><strong>Overflowing gutters</strong> — water spills over the front edge and soaks the wall below</li>
  <li><strong>Damp and mould inside</strong> — saturated walls let moisture through to plaster and window reveals (see <a href="/blog/damp-external-wall-gutters/" style="${link}">how blocked gutters cause damp</a>)</li>
  <li><strong>Damaged brickwork and render</strong> — constant wetting stains walls and, in winter, freezing water can crack them</li>
  <li><strong>Gutter and joint damage</strong> — the weight of wet soil and a growing plant pulls on brackets and can split joints</li>
  <li><strong>Cracked downpipes</strong> — roots expand as they grow and can force pipe joints apart</li>
  <li><strong>Water pooling at ground level</strong> — in side passages, by back doors and around foundations</li>
</ul>

<p>The repair bill for damp, brickwork or a replacement gutter run is many times the cost of a routine clean.</p>

<h2 id="how-we-cleared-it" style="${h2}">How We Cleared It</h2>

<p>Routine gutter cleaning at WOW Gutters is done <strong>from the ground</strong> using our high-reach gutter vacuum system — no ladders for standard cleans, up to 4 storeys, and nobody walking on your roof. A camera on the pole lets us see inside the gutter and show you the result.</p>

<p>A rooted tree with a metre of roots inside the downpipe also needs a hands-on approach. On this job our engineer:</p>
<ol>
  <li><strong>Removed the tree and full root mass by hand</strong> from a short ladder at single-storey height, pulling slowly so the roots came out whole rather than snapping off inside the pipe</li>
  <li><strong>Cleared the plant growth, silt and root debris</strong> from the gutter run and outlet</li>
  <li><strong>Checked the downpipe was flowing freely</strong> from top to bottom</li>
  <li><strong>Inspected the gutter, joints and brackets</strong> for damage caused by the weight of the plants</li>
  <li><strong>Took before and after photos and video</strong> so the homeowner could see exactly what came out</li>
</ol>

<figure style="${figure}">
  <img src="${IMG}/handsworth-gutter-cleaning-after.webp" alt="After gutter cleaning in Handsworth B21 — clear gutter shown on the WOW Gutters vacuum pole camera" width="1280" height="720" loading="lazy" style="${imgStyle}" />
  <figcaption style="${caption}">After: a clear gutter run, checked on our pole camera</figcaption>
</figure>

<p>The result: a clear gutter, a free-flowing downpipe and no more water spilling down the wall. If your downpipe is already overflowing, see our guide to <a href="/blog/downpipe-unblocking-birmingham/" style="${link}">downpipe unblocking in Birmingham</a>.</p>

<h2 id="warning-signs" style="${h2}">Signs Your Gutters Need Attention</h2>

<p>You do not need to wait until a tree appears. Look out for:</p>
<ul>
  <li>Plants, weeds or grass visible along the gutter line (more in <a href="/blog/gutters-full-of-weeds/" style="${link}">gutters full of weeds</a>)</li>
  <li>Water spilling over the gutter edge during rain</li>
  <li>Dark streaks or green staining on brick or render below the gutter</li>
  <li>Dripping from gutter joints</li>
  <li>A downpipe that stays dry in heavy rain — a sign it is blocked higher up</li>
  <li>Damp patches on inside walls or ceilings near the roofline</li>
</ul>

<p>If you spot any of these, book a clean or a <a href="/services/gutter-inspection/" style="${link}">gutter inspection</a> before the problem grows.</p>

<h2 id="how-often" style="${h2}">How Often Should Gutters Be Cleaned in Birmingham?</h2>

<p>For most homes in Handsworth and across Birmingham, we recommend a clean <strong>at least once a year</strong>, ideally in late autumn once the leaves have dropped. Homes near large trees, parks or open ground usually benefit from <strong>twice a year</strong> — once in spring and once in autumn.</p>

<p>Regular cleaning stops seeds getting a foothold in the first place, so you never end up with a job like this one. You can check typical costs on our <a href="/gutter-cleaning-prices/" style="${link}">gutter cleaning prices</a> page.</p>

<h2 style="${h2}">Gutter Cleaning in Handsworth and Nearby Areas</h2>

<p>We clean gutters and unblock downpipes across Handsworth (B21) and nearby areas including <a href="/gutter-cleaning-lozells/" style="${link}">Lozells</a>, <a href="/gutter-cleaning-birchfield/" style="${link}">Birchfield</a>, <a href="/gutter-cleaning-perry-barr/" style="${link}">Perry Barr</a>, <a href="/gutter-cleaning-hamstead/" style="${link}">Hamstead</a> and <a href="/gutter-cleaning-hockley/" style="${link}">Hockley</a>, plus all of <a href="/gutter-cleaning-birmingham/" style="${link}">Birmingham</a> and the West Midlands.</p>

<p>Every WOW Gutters job includes:</p>
<ul>
  <li><strong>Ground-based vacuum cleaning</strong> — safe, fast results without ladders on routine cleans</li>
  <li><strong>Up to 4-storey reach</strong> — houses, flats and commercial buildings</li>
  <li><strong>Before and after photos</strong> with every job</li>
  <li><strong>Fully insured, trained engineers</strong></li>
  <li><strong>Complete downpipe flow testing on every job</strong></li>
  <li><strong>Clear pricing with no hidden costs</strong></li>
</ul>

<p>We also offer <a href="/roof-cleaning/" style="${link}">roof cleaning and moss removal</a> and <a href="/gutter-repairs/" style="${link}">gutter repairs</a> if damage is found.</p>

<h2 id="faq" style="${h2}">FAQ: Plants and Tree Roots in Gutters</h2>

<div style="margin: 24px 0;">
${faq('Can a plant growing in my gutter really damage my house?', 'Yes. The plant blocks the flow of water, so the gutter overflows and soaks the wall. Over time this leads to damp inside, stained or cracked brickwork, and extra weight that can pull the gutter away from the fascia.')}
${faq('Can tree roots grow down inside a downpipe?', 'Yes, as this Handsworth job shows. When a plant takes root at the outlet, its roots follow the damp channel straight down the pipe, which can block it completely.')}
${faq('Should I just pull the plant out myself?', 'We would not recommend it. Working at height is risky, and if the roots snap off inside the downpipe the blockage stays where it is. A professional clean removes the full root mass and checks the pipe is flowing afterwards.')}
${faq('Do you use ladders for gutter cleaning?', 'For routine gutter cleaning, no — we use a ground-based high-reach vacuum system that reaches up to 4 storeys. For unusual jobs such as removing a rooted tree from a low-level gutter, an engineer may work from a short ladder to pull the roots out by hand safely.')}
${faq('How much does gutter cleaning cost in Handsworth?', 'It depends on the size of the property and the condition of the gutters. Call 07421 433910 or use our online quote form with your postcode and house type for a clear, fixed price with no hidden costs.')}
${faq('Do I need to be home during the clean?', 'Not usually. As long as we can get to the outside of the property, we can complete the job and send you the before and after photos.')}
</div>

<h2 style="${h2}">Book Gutter Cleaning in Handsworth Today</h2>

<p>If your gutters have not been cleaned in the last year — or you can see anything growing up there — do not wait for the next downpour to find out how bad it is.</p>

<p>📞 <strong>Call or WhatsApp:</strong> <a href="tel:07421433910" style="${link}">07421 433910</a><br/>
📧 <strong>Email:</strong> <a href="mailto:support@wowgutters.co.uk" style="${link}">support@wowgutters.co.uk</a><br/>
💻 <strong>Free online quote:</strong> <a href="/quote/" style="${link}">wowgutters.co.uk/quote</a><br/>
📍 <strong>Serving:</strong> Handsworth, Handsworth Wood, Lozells, Birchfield, Perry Barr &amp; all B21, B20 and B19 postcodes<br/>
🕒 <strong>Available:</strong> 24 hours a day, 7 days a week</p>
  `,
};
