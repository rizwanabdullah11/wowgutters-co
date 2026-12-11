import type { BlogPost } from './blogTypes';

const IMG_HERO = '/jobs/ground-based-gutter-vacuum-camera-view.webp';
const IMG_BEFORE = '/jobs/gutter-cleaning-before-leaves-silt-black-gutter.webp';
const IMG_AFTER = '/jobs/gutter-cleaning-after-clean-black-gutter.webp';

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
  <strong>📞 Need 3rd-floor townhouse gutters cleared without scaffolding?</strong><br/>
  WOW Gutters Ltd reaches up to four storeys from ground level using carbon-fibre vacuum poles and a live <a href="/services/gutter-inspection/" style="${link}">gutter camera inspection</a> across <a href="/" style="${link}">Birmingham &amp; the West Midlands</a>.<br/>
  <a href="tel:07421433910" style="color: #0f172a; font-weight: 700; text-decoration: none;">Call 07421 433910</a> · <a href="/quote/" style="${link}">Get a free quote</a>
</blockquote>`;

const ctaBox = `
<div style="background: linear-gradient(135deg, #f0fdf4 0%, #ffffff 100%); border: 2px solid #19C58B; border-radius: 16px; padding: 28px 32px; margin: 40px 0; box-shadow: 0 4px 20px rgba(25,197,139, 0.12);">
  <h3 style="font-size: 1.4rem; font-weight: 900; color: #0f172a; margin: 0 0 12px 0; line-height: 1.3; text-transform: uppercase;">CLEAN THREE-STOREY TOWNHOUSE GUTTERS SAFELY FROM THE GROUND</h3>
  <p style="color: #334155; font-size: 0.98rem; line-height: 1.75; margin: 0 0 20px 0;">Book ladder-free <a href="/services/gutter-cleaning/" style="${link}">high-reach gutter vacuum cleaning</a> across <a href="/" style="${link}">Birmingham</a>, <a href="/gutter-cleaning-solihull/" style="${link}">Solihull</a>, <a href="/gutter-cleaning-dickens-heath/" style="${link}">Dickens Heath</a>, <a href="/gutter-cleaning-sutton-coldfield/" style="${link}">Sutton Coldfield</a>, and <a href="/gutter-cleaning-walsall/" style="${link}">Walsall</a> — fully insured with before &amp; after photos.</p>
  <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px; background: #ffffff; border: 1px solid #cbd5e1; border-radius: 12px; padding: 18px 24px;">
    <div>
      <span style="display: block; font-weight: 800; color: #0f172a; font-size: 1rem;">Ready to clear your 3rd-floor gutters?</span>
      <span style="display: block; color: #64748b; font-size: 0.825rem; margin-top: 2px;">Check our <a href="/gutter-cleaning-prices/" style="${link}">fixed prices</a> or <a href="/gutter-cleaning-calculator/" style="${link}">gutter cleaning calculator</a></span>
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
<p>Three-storey townhouses are everywhere across modern West Midlands developments and classic Victorian terraces — from <a href="/gutter-cleaning-dickens-heath/" style="${link}">Dickens Heath</a> and <a href="/gutter-cleaning-solihull/" style="${link}">Solihull</a> to central <a href="/" style="${link}">Birmingham</a>. They give families great living space, but their 9-to-10-metre roofline height creates a real headache when it comes to <a href="/services/gutter-cleaning/" style="${link}">gutter cleaning</a>.</p>

<p>Standard domestic ladders simply cannot reach third-floor eaves safely, and hiring scaffolding or a cherry picker just to scoop out leaves costs far more than the clean itself. Here is how ground-level carbon-fibre vacuum cleaning clears three-storey townhouse gutters completely without scaffolding, ladders, or guesswork.</p>

${ctaTop}

<h2 style="${h2}">Why Three-Storey Townhouses Are Tricky for Traditional Cleaners</h2>
<p>A typical two-storey house has gutters around 5 to 5.5 metres above the ground. Add a third floor — or dormer windows set into a mansard roof — and the gutter line jumps to roughly 8.5 to 10.5 metres. That extra height introduces three problems:</p>
<ul>
  <li><strong>Narrow pavements and tight frontages:</strong> Many townhouses open straight onto a paved footpath or single-car bay with no space to set a long triple-extension ladder at a safe 75-degree angle.</li>
  <li><strong>Integrated garages and Juliette balconies:</strong> Projecting canopies, garage roofs, and upper balconies sit directly beneath the third-floor eaves, blocking straight ladder runs.</li>
  <li><strong>Shared mid-terrace gutter runs:</strong> When three or four townhouses share one continuous gutter run, leaves and <a href="/blog/hidden-gutter-silt-outlet-blockages/" style="${link}">hidden roof silt</a> washed from one roof quickly collect at a neighbour&rsquo;s <a href="/blog/downpipe-blocked-signs-birmingham-homes/" style="${link}">downpipe outlet</a>.</li>
</ul>

<figure style="${figure}">
  <img src="${IMG_HERO}" alt="Ground-based carbon-fibre gutter vacuum pole and camera inspecting high eaves" style="${imgStyle}" />
  <figcaption style="${caption}">Lightweight carbon-fibre vacuum poles reach up to four storeys from ground level, letting the operator see straight inside 3rd-floor gutters via a live camera.</figcaption>
</figure>

<h2 style="${h2}">How Ground-Level Vacuum Poles Reach 3rd-Floor Gutters</h2>
<p>Instead of climbing 10 metres up an unstable ladder, our technicians stay firmly on the pavement or patio and assemble interlocking carbon-fibre suction poles up to the gutter line. Because carbon fibre stays rigid without feeling heavy, we can guide a curved nozzle cleanly along the full third-floor channel.</p>

<p>A pole-mounted <a href="/services/gutter-inspection/" style="${link}">gutter inspection camera</a> sends a live video feed down to a ground-level screen. That means we can spot compacted moss, wet leaves, and silt pockets behind dormers or above porches — and verify that every outlet is open before packing up.</p>

<figure style="${figure}">
  <img src="${IMG_BEFORE}" alt="Blocked black gutter channel filled with wet leaves and dark silt before cleaning" style="${imgStyle}" />
  <figcaption style="${caption}">Before: Third-floor gutters often go years without cleaning because they are hard to see from the street, allowing leaves and silt to build up.</figcaption>
</figure>

<h2 style="${h2}">What Gets Cleared on a Townhouse Visit</h2>
<p>On a three-storey townhouse, a thorough <a href="/services/gutter-cleaning/" style="${link}">gutter clean</a> covers more than just the top roof:</p>
<ul>
  <li><strong>Main third-floor front and rear gutters</strong> — vacuumed end to end from the ground.</li>
  <li><strong>Dormer and porch gutters</strong> — including lower canopy and bay-window runs that catch falling moss from the main roof.</li>
  <li><strong>Downpipe outlets and hoppers</strong> — cleared of leaf plugs so rainwater flows freely down all three storeys without <a href="/blog/gutter-sagging-standing-water/" style="${link}">standing water or sagging brackets</a>.</li>
  <li><strong>Before &amp; after photo proof</strong> — sent straight to you so you can inspect the third-floor channels without climbing anything.</li>
</ul>

<figure style="${figure}">
  <img src="${IMG_AFTER}" alt="Clean black uPVC gutter channel after vacuum cleaning" style="${imgStyle}" />
  <figcaption style="${caption}">After: Every section of the channel is cleared back to clean uPVC, with free-flowing drainage into the downpipe.</figcaption>
</figure>

<h2 style="${h2}">Fixed Gutter Cleaning Prices (No Scaffolding Needed)</h2>
<p>Working from the ground eliminates scaffolding and cherry-picker hire completely. Our fixed pricing is based on property size:</p>
<ul>
  <li><strong>2-bed home:</strong> £100</li>
  <li><strong>3-bed home:</strong> £110</li>
  <li><strong>Premium service (4+ bed / larger properties):</strong> from £200</li>
</ul>
<p>Check the full breakdown on our <a href="/gutter-cleaning-prices/" style="${link}">gutter cleaning prices page</a>, run your details through our <a href="/gutter-cleaning-calculator/" style="${link}">gutter cleaning calculator</a>, or read our <a href="/blog/gutter-cleaning-cost-guide/" style="${link}">UK gutter cleaning cost guide</a>. You can also browse all <a href="/gutter-cleaning-birmingham/" style="${link}">Birmingham areas and postcodes</a> we cover.</p>

${ctaBox}

<h2 style="${h2}">Frequently Asked Questions</h2>
${faq('Can you really reach 3rd-floor townhouse gutters without scaffolding?', 'Yes. Our modular carbon-fibre vacuum poles reach up to four storeys from ground level, so three-storey townhouses are cleaned safely from the pavement or garden without scaffolding.')}
${faq('What if my townhouse has a rear conservatory or single-storey extension?', 'We use angled swan-neck attachments on the carbon-fibre poles to reach over lower roofs and clear the upper 3rd-floor gutters without putting weight on your conservatory or extension.')}
${faq('How do I see what was in my 3rd-floor gutters?', 'Every visit includes a pole camera check and before-and-after photos sent to your phone or email, so you have clear visual proof of the work.')}
${faq('How much does gutter cleaning cost for a 3-storey townhouse?', 'A 3-bed home is £110 and 4+ bed properties are on our Premium Service from £200 — fixed before work starts with no call-out fee and full insurance.')}

<h2 style="${h2}">Related Gutter Cleaning Guides</h2>
<ul>
  <li><a href="/blog/hidden-gutter-silt-outlet-blockages/" style="${link}">Why Gutters Still Overflow When They Look Empty: Hidden Silt &amp; Outlet Blockages</a></li>
  <li><a href="/blog/high-reach-gutter-vacuum-cleaning/" style="${link}">High-Reach Gutter Vacuum Cleaning: How It Works Up to 4 Storeys</a></li>
  <li><a href="/blog/downpipe-blocked-signs-birmingham-homes/" style="${link}">7 Clear Signs Your Downpipe Is Blocked on a Birmingham Home</a></li>
  <li><a href="/blog/gutter-sagging-standing-water/" style="${link}">Gutter Sagging &amp; Standing Water: Causes, Risks &amp; How to Fix It</a></li>
  <li><a href="/blog/gutter-cleaning-cost-guide/" style="${link}">UK Gutter Cleaning Cost Guide</a> · <a href="/contact/" style="${link}">Contact WOW Gutters Ltd</a></li>
</ul>
`;

export const threeStoreyTownhouseGutterBlogPost: BlogPost = {
  id: 'three-storey-townhouse-gutter-cleaning',
  title: 'Three-Storey Townhouse Gutter Cleaning: How We Clean High Eaves Without Scaffolding',
  seoTitle: 'Three-Storey Townhouse Gutter Cleaning | WOW Gutters Ltd',
  excerpt: 'Own a three-storey townhouse? Learn how ground-level carbon-fibre vacuum poles reach 3rd-floor gutters up to 4 storeys without scaffolding. Fixed prices from £100.',
  shortSummary: 'How ground-level carbon-fibre vacuum poles and live inspection cameras clean 3rd-floor townhouse gutters up to four storeys safely without scaffolding or ladders.',
  quickAnswer: 'Yes — three-storey townhouse gutters can be cleaned safely from ground level without scaffolding using modular carbon-fibre vacuum poles that reach up to four storeys, guided by a live pole camera. Fixed prices are £110 for a 3-bed home and from £200 for 4+ bed homes.',
  image: IMG_HERO,
  date: '2026-12-11',
  lastUpdated: '11 December 2026',
  category: 'Gutter Cleaning Guides',
  author: 'Abid Nazir',
  authorRole: 'Founder & Lead Gutter Technician, WOW Gutters Ltd',
  authorBio: 'Abid Nazir founded WOW Gutters Ltd in Birmingham (Apt 11, 38 Ryland Street, B16 8DD), providing Rated 4.9★ on Google ground-level vacuum gutter cleaning and inspections across the West Midlands.',
  breadcrumbName: 'Three-Storey Townhouse Gutter Cleaning',
  featured: true,
  content,
};
