import type { BlogPost } from './blogTypes';

const IMG_HERO = '/jobs/gutter-camera-inspection-silt-before-cleaning.webp';
const IMG_BEFORE = '/jobs/gutter-cleaning-before-silt-white-gutter.webp';
const IMG_AFTER = '/jobs/gutter-cleaning-after-clear-black-gutter-outlet.webp';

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
  <strong>📞 Gutters overflowing with no leaves in sight?</strong><br/>
  Book ground-level <a href="/services/gutter-cleaning/" style="${link}">gutter vacuum cleaning</a> with live <a href="/services/gutter-inspection/" style="${link}">camera inspection</a> from £100 across <a href="/" style="${link}">Birmingham &amp; the West Midlands</a>.<br/>
  <a href="tel:07421433910" style="color: #0f172a; font-weight: 700; text-decoration: none;">Call 07421 433910</a> · <a href="/quote/" style="${link}">Get a free quote</a>
</blockquote>`;

const ctaBox = `
<div style="background: linear-gradient(135deg, #f0fdf4 0%, #ffffff 100%); border: 2px solid #19C58B; border-radius: 16px; padding: 28px 32px; margin: 40px 0; box-shadow: 0 4px 20px rgba(25,197,139, 0.12);">
  <h3 style="font-size: 1.4rem; font-weight: 900; color: #0f172a; margin: 0 0 12px 0; line-height: 1.3; text-transform: uppercase;">CLEAR HIDDEN SILT &amp; OUTLET PLUGS WITHOUT LADDERS</h3>
  <p style="color: #334155; font-size: 0.98rem; line-height: 1.75; margin: 0 0 20px 0;">Our high-reach vacuum system removes heavy roof grit, wet silt, and outlet blockages across <a href="/" style="${link}">Birmingham</a>, <a href="/gutter-cleaning-solihull/" style="${link}">Solihull</a>, <a href="/gutter-cleaning-sutton-coldfield/" style="${link}">Sutton Coldfield</a>, <a href="/gutter-cleaning-walsall/" style="${link}">Walsall</a>, and <a href="/gutter-cleaning-dudley/" style="${link}">Dudley</a> — complete with before &amp; after photos.</p>
  <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px; background: #ffffff; border: 1px solid #cbd5e1; border-radius: 12px; padding: 18px 24px;">
    <div>
      <span style="display: block; font-weight: 800; color: #0f172a; font-size: 1rem;">Book a full ground-level gutter clean</span>
      <span style="display: block; color: #64748b; font-size: 0.825rem; margin-top: 2px;">View <a href="/gutter-cleaning-prices/" style="${link}">fixed prices</a> or use our <a href="/gutter-cleaning-calculator/" style="${link}">gutter cleaning calculator</a></span>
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
<p>Many homeowners look up from the garden during heavy rain, see water pouring over the front lip of the gutter, and feel confused because there are no weeds sticking up and no nearby trees dropping leaves. In reality, a gutter does not need to be packed to the brim with foliage to overflow. Across <a href="/" style="${link}">gutter cleaning in Birmingham</a> and the West Midlands, some of the worst water spills happen inside channels that look almost empty from ground level.</p>

<p>The culprit is usually a dense layer of fine roof grit, wet silt, and a tight plug sitting right inside the downpipe outlet. Left untouched, that thin sludge slows drainage to a trickle and sends rainwater straight over the edge during the next downpour.</p>

${ctaTop}

<h2 style="${h2}">1. Roof Grit &amp; Tile Sand Settle Out of Sight</h2>
<p>Every concrete or clay roof tile slowly sheds tiny sand granules, dust, and airborne soot whenever it rains. Because this material is heavy, it does not float away like dry leaves. Instead, it sinks straight to the bottom of the gutter trough and forms a flat, gritty carpet.</p>

<p>From the driveway or pavement, you cannot see below the front rim of the gutter, so the roofline looks completely clear. Meanwhile, two or three centimetres of wet grit reduce the channel&rsquo;s capacity and act like a sponge that holds standing water long after the rain stops. Over time, that extra weight contributes to <a href="/blog/gutter-sagging-standing-water/" style="${link}">sagging gutter runs and standing water</a>.</p>

<figure style="${figure}">
  <img src="${IMG_HERO}" alt="Pole camera view showing fine wet silt and debris sitting in the bottom of a gutter channel" style="${imgStyle}" />
  <figcaption style="${caption}">A pole-mounted gutter camera reveals heavy silt and grit lying flat below the gutter rim where it is invisible from the ground.</figcaption>
</figure>

<h2 style="${h2}">2. Single Outlet Plugs Stop the Entire Run</h2>
<p>Even if 95% of your guttering is completely clear, rainwater still has to exit through a narrow 68 mm downpipe opening. A single clump of wet moss, a handful of pine needles, a stray tennis ball, or a small piece of broken tile mortar wedged over the outlet grid behaves just like a bath plug.</p>

<p>Water backs up quietly along the whole length of the eaves until it spills over the weakest or lowest point — often nowhere near the actual blockage. That is why checking only the spot where water is dripping rarely solves the problem; our <a href="/services/gutter-cleaning/" style="${link}">ground-level gutter cleaning service</a> clears the full channel and checks every outlet and <a href="/blog/downpipe-blocked-signs-birmingham-homes/" style="${link}">downpipe</a>.</p>

<figure style="${figure}">
  <img src="${IMG_BEFORE}" alt="White uPVC gutter channel coated in dark wet silt and grime before vacuum cleaning" style="${imgStyle}" />
  <figcaption style="${caption}">Before: Fine dark silt and wet roof grit coating the bottom of a gutter channel, slowing water flow toward the outlet.</figcaption>
</figure>

<h2 style="${h2}">3. Why Hosepipes &amp; Quick Brushes Make Silt Worse</h2>
<p>Trying to flush out heavy silt from ground level with a garden hose or pushing it along with a dry brush often moves the sludge straight into the swan-neck bend at the top of the downpipe. Once gritty mud compacts inside that bend, simple rainfall cannot wash it through, and water starts backing up immediately.</p>

<p>By contrast, high-powered <a href="/services/gutter-cleaning/" style="${link}">gutter vacuum cleaning</a> lifts wet silt, heavy sand, and compacted moss directly out of the channel and into the collection drum — without forcing debris down your drainpipes and without leaning ladders on your fascias.</p>

<figure style="${figure}">
  <img src="${IMG_AFTER}" alt="Cleared black uPVC gutter channel and open downpipe outlet after vacuum cleaning" style="${imgStyle}" />
  <figcaption style="${caption}">After: Silt, grit, and outlet debris removed completely so rainwater drains freely into the downpipe.</figcaption>
</figure>

<h2 style="${h2}">4. Valley Gutters &amp; High-Flow Corners</h2>
<p>On L-shaped homes, hipped roofs, and properties with dormer or bay projections, two roof slopes meet at a valley and dump a concentrated stream of rainwater into one short section of gutter. Even a light build-up of roof grit at the bottom of a valley causes rainwater to overshoot the outer edge of the gutter during heavy West Midlands storms.</p>

<p>If your home has awkward rear elevations or narrow side paths where ladders cannot fit, see how our modular carbon-fibre poles reach tight spots in our guide on <a href="/blog/bay-window-porch-lean-to-gutters/" style="${link}">bay window, porch &amp; lean-to gutters</a>.</p>

<h2 style="${h2}">Fixed Gutter Cleaning Prices Across Birmingham &amp; the West Midlands</h2>
<p>Every clean with WOW Gutters Ltd is fully insured, carried out from the ground up to four storeys, and includes before-and-after camera photos so you can see the cleared channels and outlets yourself:</p>
<ul>
  <li><strong>2-bed home:</strong> £100</li>
  <li><strong>3-bed home:</strong> £110</li>
  <li><strong>Premium service (4+ bed / larger homes):</strong> from £200</li>
</ul>
<p>Check full details on our <a href="/gutter-cleaning-prices/" style="${link}">gutter cleaning prices page</a>, get an instant estimate with our <a href="/gutter-cleaning-calculator/" style="${link}">gutter cleaning cost calculator</a>, or browse our <a href="/gutter-cleaning-birmingham/" style="${link}">Birmingham areas and postcodes</a>.</p>

${ctaBox}

<h2 style="${h2}">Frequently Asked Questions</h2>
${faq('Why does my gutter overflow when I cannot see any weeds or leaves?', 'Heavy roof tile grit and wet silt settle flat in the bottom of the gutter below the rim, or a small clump of moss plugs the narrow downpipe outlet. Both are invisible from ground level until a camera inspects inside the channel.')}
${faq('Do you clear the downpipe outlet as well as the gutter channel?', 'Yes. Every gutter clean includes clearing the channels, vacuuming around the downpipe outlets, and checking that water can flow freely.')}
${faq('How much does it cost to clear silted gutters in Birmingham?', 'Our fixed prices are £100 for a 2-bed home, £110 for a 3-bed home, and from £200 for our Premium Service on 4+ bed properties, with no call-out fee and before &amp; after photos included.')}
${faq('How often should gutters be vacuum-cleaned to stop silt build-up?', 'Most UK homes benefit from an annual gutter clean in late autumn, or twice a year if your roof sheds heavy moss or sits close to tall trees.')}

<h2 style="${h2}">Related Gutter Cleaning Guides</h2>
<ul>
  <li><a href="/blog/bay-window-porch-lean-to-gutters/" style="${link}">Bay Window, Porch &amp; Lean-To Gutters: Blockage &amp; Clearing Guide</a></li>
  <li><a href="/blog/downpipe-blocked-signs-birmingham-homes/" style="${link}">7 Clear Signs Your Downpipe Is Blocked on a Birmingham Home</a></li>
  <li><a href="/blog/overflowing-gutters-birmingham-damage/" style="${link}">Overflowing Gutters in Birmingham: Water Damage Risks &amp; Prevention</a></li>
  <li><a href="/blog/gutter-sagging-standing-water/" style="${link}">Gutter Sagging &amp; Standing Water: Causes, Risks &amp; How to Fix It</a></li>
  <li><a href="/blog/gutter-cleaning-cost-guide/" style="${link}">UK Gutter Cleaning Cost Guide</a> · <a href="/contact/" style="${link}">Contact WOW Gutters Ltd</a></li>
</ul>
`;

export const hiddenGutterSiltOutletBlogPost: BlogPost = {
  id: 'hidden-gutter-silt-outlet-blockages',
  title: 'Why Gutters Still Overflow When They Look Empty: Hidden Silt & Outlet Blockages',
  seoTitle: 'Why Gutters Overflow When Looking Empty | WOW Gutters Ltd',
  excerpt: 'Think your gutters are clear because you cannot see leaves? Heavy roof grit, fine silt, and outlet plugs still cause overflows. Ground-level cleaning from £100.',
  shortSummary: 'Why gutters that look empty from the ground still overflow during rain due to hidden roof grit, wet silt, and plugged downpipe outlets — and how vacuum cleaning clears them.',
  quickAnswer: 'Gutters that look clear from the ground often overflow because heavy roof tile grit and wet silt settle below the rim, or a small clump of moss plugs the downpipe outlet. Ground-level vacuum cleaning with a pole camera removes all silt and outlet plugs from £100.',
  image: IMG_HERO,
  date: '2026-12-10',
  lastUpdated: '10 December 2026',
  category: 'Gutter Cleaning Guides',
  author: 'Abid Nazir',
  authorRole: 'Founder & Lead Gutter Technician, WOW Gutters Ltd',
  authorBio: 'Abid Nazir founded WOW Gutters Ltd in Birmingham (Apt 11, 38 Ryland Street, B16 8DD), providing Rated 4.9★ on Google ground-level vacuum gutter cleaning and inspections across the West Midlands.',
  breadcrumbName: 'Hidden Silt & Outlet Blockages',
  featured: true,
  content,
};
