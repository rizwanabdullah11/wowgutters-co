import type { BlogPost } from './blogTypes';

const IMG_HERO = '/jobs/ground-based-gutter-vacuum-camera-view.webp';
const IMG_BEFORE = '/jobs/gutter-cleaning-before-leaves-moss-blocked-gutter.webp';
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
  <strong>📞 No side gate or narrow alleyway?</strong><br/>
  WOW Gutters Ltd cleans rear and side gutters with lightweight carbon-fibre vacuum poles — no ladders carried through your living room. <a href="/services/gutter-cleaning/" style="${link}">Ground-level gutter cleaning</a> from £100.<br/>
  <a href="tel:07421433910" style="color: #0f172a; font-weight: 700; text-decoration: none;">Call 07421 433910</a> · <a href="/quote/" style="${link}">Get a free quote</a>
</blockquote>`;

const ctaBox = `
<div style="background: linear-gradient(135deg, #f0fdf4 0%, #ffffff 100%); border: 2px solid #19C58B; border-radius: 16px; padding: 28px 32px; margin: 40px 0; box-shadow: 0 4px 20px rgba(25,197,139, 0.12);">
  <h3 style="font-size: 1.4rem; font-weight: 900; color: #0f172a; margin: 0 0 12px 0; line-height: 1.3; text-transform: uppercase;">CLEAR AWKWARD &amp; HARD-TO-REACH GUTTERS FROM THE GROUND</h3>
  <p style="color: #334155; font-size: 0.98rem; line-height: 1.75; margin: 0 0 20px 0;">Whether your property is a mid-terrace with no side gate, a linked-detached home with a side extension, or a house with a rear conservatory, book <a href="/services/gutter-cleaning/" style="${link}">gutter vacuum cleaning</a> across <a href="/" style="${link}">Birmingham</a>, <a href="/gutter-cleaning-solihull/" style="${link}">Solihull</a>, <a href="/gutter-cleaning-sutton-coldfield/" style="${link}">Sutton Coldfield</a>, and <a href="/gutter-cleaning-walsall/" style="${link}">Walsall</a>.</p>
  <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px; background: #ffffff; border: 1px solid #cbd5e1; border-radius: 12px; padding: 18px 24px;">
    <div>
      <span style="display: block; font-weight: 800; color: #0f172a; font-size: 1rem;">Need rear or narrow-alley gutters cleared?</span>
      <span style="display: block; color: #64748b; font-size: 0.825rem; margin-top: 2px;">See our <a href="/gutter-cleaning-prices/" style="${link}">fixed prices</a> or <a href="/gutter-cleaning-calculator/" style="${link}">instant price calculator</a></span>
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
<p>One of the most common questions homeowners ask before booking <a href="/" style="${link}">gutter cleaning in Birmingham</a> is: <em>&ldquo;We don&rsquo;t have a side gate &mdash; can you still clean the back gutters?&rdquo;</em> Across mid-terraced streets, linked-detached estates, and homes with full-width side extensions, awkward access stops many traditional ladder cleaners from even quoting.</p>

<p>Because <a href="/services/gutter-cleaning/" style="${link}">WOW Gutters Ltd</a> cleans from ground level using modular carbon-fibre vacuum poles and pole-mounted inspection cameras, lack of a wide side passage rarely stops a full clean. Here is exactly how different no-access layouts are handled safely without dragging ladders through your house or leaning weight on delicate roofs.</p>

${ctaTop}

<h2 style="${h2}">Why Traditional Ladders Fail Without Side Access</h2>
<p>A standard two-section or three-section aluminium ladder needs three things to be used safely: a wide enough path to carry it upright or horizontally, level ground at the base at roughly a 75-degree angle, and an unobstructed wall line to rest against. On modern and period West Midlands properties, all three are regularly missing:</p>
<ul>
  <li><strong>Mid-terraced homes:</strong> No side passageway at all, or a shared rear entry tunnel with tight 90-degree brick corners that a rigid 4-metre ladder cannot turn through.</li>
  <li><strong>Linked-detached houses and side extensions:</strong> A garage, utility room, or side return built right up to the boundary fence leaves zero gap down the flank wall.</li>
  <li><strong>Narrow side alleys:</strong> Victorian and 1930s semis in <a href="/gutter-cleaning-kings-heath/" style="${link}">Kings Heath</a> and <a href="/gutter-cleaning-bournville/" style="${link}">Bournville</a> often have 70–90 cm brick alleys where you cannot angle a ladder out from the wall.</li>
  <li><strong>Rear conservatories and lean-tos:</strong> Even when you can step into the back garden, a glass or polycarbonate roof sits directly underneath the main first-floor eaves, blocking ladder placement completely.</li>
</ul>

<figure style="${figure}">
  <img src="${IMG_HERO}" alt="Ground-based gutter vacuum pole and camera reaching high gutters without ladders" style="${imgStyle}" />
  <figcaption style="${caption}">Modular carbon-fibre vacuum poles and a live inspection camera allow gutters up to four storeys high to be cleared from narrow paths or tight back gardens.</figcaption>
</figure>

<h2 style="${h2}">5 Ways We Clean Rear &amp; Tight-Access Gutters Safely</h2>

<h3 style="font-size: 1.15rem; font-weight: 700; color: #0f172a; margin-top: 24px;">1. Compact Carbon-Fibre Sections Through Tight Spaces</h3>
<p>Unlike a bulky aluminium ladder, our carbon-fibre vacuum poles break down into short 1.5-metre sections that weigh very little and carry easily in a protective bag. Even if the only route to the garden is a narrow shared tunnel, a stepped path, or (with your permission) a quick walk-through via a ground-floor hallway, there are no metal rails scraping paintwork or doorframes.</p>

<h3 style="font-size: 1.15rem; font-weight: 700; color: #0f172a; margin-top: 24px;">2. Long-Reach Vacuum Hose From the Street or Driveway</h3>
<p>Our high-powered gutter vacuum unit stays parked safely on the drive or kerbside, and lightweight flexible suction hose extends around or through the access route to the rear garden. That means heavy machinery never needs to be wheeled over lawns, patios, or narrow gravel paths.</p>

<h3 style="font-size: 1.15rem; font-weight: 700; color: #0f172a; margin-top: 24px;">3. Vertical Pole Setup in Narrow Side Alleys</h3>
<p>In tight side alleys where a ladder cannot be angled away from the wall, vacuum poles are assembled vertically section by section straight up into the gutter line. We can clear flank-wall channels, <a href="/blog/shared-downpipes-corner-hoppers/" style="${link}">corner hoppers</a>, and high eaves without needing lateral swing room.</p>

<h3 style="font-size: 1.15rem; font-weight: 700; color: #0f172a; margin-top: 24px;">4. Swan-Neck Nozzles Over Conservatories &amp; Extensions</h3>
<p>If a single-storey kitchen extension or conservatory blocks direct upward access to the upstairs gutter, curved swan-neck and angled carbon attachments reach cleanly across the lower roof from the patio. We also clear the lower <a href="/blog/bay-window-porch-lean-to-gutters/" style="${link}">conservatory and lean-to gutters</a> at the same time so rainwater doesn&rsquo;t spill onto the glazing.</p>

<h3 style="font-size: 1.15rem; font-weight: 700; color: #0f172a; margin-top: 24px;">5. Live Pole Camera Before &amp; After Verification</h3>
<p>On hard-to-see rear elevations, you should never have to take a tradesperson&rsquo;s word for it. Our pole-mounted <a href="/services/gutter-inspection/" style="${link}">gutter camera inspection</a> shows compacted moss, leaves, and silt before we start, and we send clear before-and-after photos once the channels and downpipes are flowing.</p>

<figure style="${figure}">
  <img src="${IMG_BEFORE}" alt="Blocked gutter channel packed with wet leaves and moss before vacuum clearance" style="${imgStyle}" />
  <figcaption style="${caption}">Before: Rear and side gutters left uncleaned because of awkward access quickly fill with compacted moss and wet leaves.</figcaption>
</figure>

<h2 style="${h2}">What About Locked Rear Gates or Shared Alleyways?</h2>
<p>If your home is a mid-terrace with a rear alley gate or a shared entry, simply let us know when you request a <a href="/quote/" style="${link}">free quote</a>. In most cases, we only need someone home for five minutes to unlock the rear gate — or if you have a key-safe or side-entry code, we can work while you are at work and send your before-and-after photos by WhatsApp or email.</p>

<p>If a section of guttering needs a physical bracket or seal repair rather than vacuum clearing, let us know the height and access details upfront. Our <a href="/services/gutter-repairs/" style="${link}">gutter repair service</a> starts from £30 for accessible joints and brackets, and we always assess safe access before starting work.</p>

<figure style="${figure}">
  <img src="${IMG_AFTER}" alt="Clean black uPVC gutter channel and clear outlet after vacuum cleaning" style="${imgStyle}" />
  <figcaption style="${caption}">After: Completely cleared gutter channel and unobstructed downpipe outlet, verified by pole camera.</figcaption>
</figure>

<h2 style="${h2}">How Much Does Ground-Level Gutter Cleaning Cost?</h2>
<p>Having narrow access or no side gate does not add hidden ladder-hire fees on standard two-storey and three-storey homes. Our fixed pricing is based on property size:</p>
<ul>
  <li><strong>2-bed home:</strong> £100</li>
  <li><strong>3-bed home:</strong> £110</li>
  <li><strong>Premium service (4+ bed / larger properties):</strong> from £200</li>
  <li><strong>Exterior fascia &amp; soffit wash:</strong> £90 (see our <a href="/services/upvc-cleaning/" style="${link}">uPVC cleaning service</a>)</li>
</ul>
<p>You can check the exact breakdown on our <a href="/gutter-cleaning-prices/" style="${link}">gutter cleaning prices page</a>, test your property details in our <a href="/gutter-cleaning-calculator/" style="${link}">gutter cleaning cost calculator</a>, or read our full <a href="/blog/gutter-cleaning-cost-guide/" style="${link}">UK gutter cleaning cost guide</a>.</p>

${ctaBox}

<h2 style="${h2}">Frequently Asked Questions</h2>
${faq('Can you clean back gutters if there is no side gate at all?', 'Yes. Because our carbon-fibre poles pack down into short, clean, lightweight sections, we can reach the rear via a shared entry alley or, with your permission, walk neatly through a ground-floor hallway without dragging dirty ladders.')}
${faq('Can you reach upstairs gutters above a conservatory or rear extension?', 'Yes. We use angled swan-neck vacuum attachments to reach up and across single-storey conservatories, porches, and kitchen extensions without resting weight on the lower roof.')}
${faq('Do you charge extra for mid-terrace or narrow-alley properties?', 'Standard 2-bed (£100) and 3-bed (£110) fixed prices apply to normal residential homes. If a property is four bedrooms or larger, or needs specialised access, we confirm the fixed price before starting via our <a href="/quote/" style="color:#047857;font-weight:700;text-decoration:none;">quote form</a>.')}
${faq('How do I know the rear gutters are actually clear if I cannot see them?', 'Every clean includes a pole camera check and before-and-after photos sent straight to you, so you can see the cleared channels and downpipe outlets yourself.')}

<h2 style="${h2}">Related Gutter Guides &amp; Local Services</h2>
<ul>
  <li><a href="/blog/bay-window-porch-lean-to-gutters/" style="${link}">Bay Window, Porch &amp; Lean-To Gutters: How We Clean &amp; Unblock Them</a></li>
  <li><a href="/blog/shared-downpipes-corner-hoppers/" style="${link}">Shared Downpipes &amp; Corner Hoppers on Semi-Detached &amp; Terraced Homes</a></li>
  <li><a href="/blog/gutter-sagging-standing-water/" style="${link}">Gutter Sagging &amp; Standing Water: Causes, Risks &amp; How to Fix It</a></li>
  <li><a href="/blog/downpipe-blocked-signs-birmingham-homes/" style="${link}">7 Clear Signs Your Downpipe Is Blocked on a Birmingham Home</a></li>
  <li><a href="/services/roof-cleaning/" style="${link}">Roof Moss Removal &amp; Cleaning</a> · <a href="/gutter-cleaning-birmingham/" style="${link}">Birmingham Districts &amp; Postcodes</a> · <a href="/contact/" style="${link}">Contact WOW Gutters Ltd</a></li>
</ul>
`;

export const noSideAccessGutterCleaningBlogPost: BlogPost = {
  id: 'gutter-cleaning-no-side-access',
  title: 'Gutter Cleaning With No Side Access: How We Reach Rear Gutters',
  seoTitle: 'Gutter Cleaning With No Side Access | WOW Gutters Ltd',
  excerpt: 'No side gate or narrow alley? Learn how ground-level carbon-fibre vacuum poles clean rear gutters safely from £100 across Birmingham & the West Midlands.',
  shortSummary: 'How modular carbon-fibre vacuum poles and live cameras clear rear gutters safely on mid-terraces, side-extended homes, and narrow alleys without ladders.',
  quickAnswer: 'Yes — gutters on homes with no side access can be cleaned safely from ground level using short, modular carbon-fibre vacuum poles and angled swan-neck nozzles. Fixed prices start at £100 for a 2-bed home and £110 for a 3-bed home, fully insured with before & after photos.',
  image: IMG_HERO,
  date: '2026-12-09',
  lastUpdated: '9 December 2026',
  category: 'Gutter Cleaning Guides',
  author: 'Abid Nazir',
  authorRole: 'Founder & Lead Gutter Technician, WOW Gutters Ltd',
  authorBio: 'Abid Nazir founded WOW Gutters Ltd in Birmingham (Apt 11, 38 Ryland St, Birmingham B16 8DD), providing Rated 4.9★ on Google ground-level vacuum gutter cleaning, inspections, and repairs across the West Midlands.',
  breadcrumbName: 'No Side Access Gutter Cleaning',
  featured: true,
  content,
};
