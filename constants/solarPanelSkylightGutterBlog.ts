import type { BlogPost } from './blogTypes';

const IMG_HERO = '/blog-images/gutter-vacuum-cleaning-birmingham/gutter-vacuum-cleaning-birmingham-hero.webp';
const IMG_BEFORE = '/blog-images/debris-gutter-cleaning/debris-gutter-cleaning-before.webp';
const IMG_AFTER = '/blog-images/debris-gutter-cleaning/debris-gutter-cleaning-after.webp';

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
  <strong>📞 Solar panels or roof windows above your gutters?</strong><br/>
  WOW Gutters Ltd clears the gutters beneath them from the ground with a <a href="/services/gutter-cleaning/" style="${link}">vacuum and carbon-fibre pole</a>, so nobody climbs onto your panels, tiles or skylight flashing. Fully insured, across <a href="/gutter-cleaning-birmingham/" style="${link}">Birmingham &amp; the West Midlands</a>.<br/>
  <a href="tel:07421433910" style="color: #0f172a; font-weight: 700; text-decoration: none;">Call 07421 433910</a> · <a href="/quote/" style="${link}">Get a free quote</a>
</blockquote>`;

const ctaBox = `
<div style="background: linear-gradient(135deg, #f0fdf4 0%, #ffffff 100%); border: 2px solid #19C58B; border-radius: 16px; padding: 28px 32px; margin: 40px 0; box-shadow: 0 4px 20px rgba(25,197,139, 0.12);">
  <h3 style="font-size: 1.4rem; font-weight: 900; color: #0f172a; margin: 0 0 12px 0; line-height: 1.3; text-transform: uppercase;">GUTTERS UNDER SOLAR PANELS CLEARED WITHOUT CLIMBING</h3>
  <p style="color: #334155; font-size: 0.98rem; line-height: 1.75; margin: 0 0 20px 0;">Book ground-level <a href="/services/gutter-cleaning/" style="${link}">gutter vacuum cleaning</a> in <a href="/gutter-cleaning-solihull/" style="${link}">Solihull</a>, <a href="/gutter-cleaning-sutton-coldfield/" style="${link}">Sutton Coldfield</a>, <a href="/gutter-cleaning-harborne/" style="${link}">Harborne</a>, <a href="/gutter-cleaning-kings-heath/" style="${link}">Kings Heath</a> and across the West Midlands. Fixed prices, no VAT, before &amp; after photos on every job.</p>
  <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px; background: #ffffff; border: 1px solid #cbd5e1; border-radius: 12px; padding: 18px 24px;">
    <div>
      <span style="display: block; font-weight: 800; color: #0f172a; font-size: 1rem;">Not sure what your roof layout needs?</span>
      <span style="display: block; color: #64748b; font-size: 0.825rem; margin-top: 2px;">See <a href="/gutter-cleaning-prices/" style="${link}">fixed prices</a> or use the <a href="/gutter-cleaning-calculator/" style="${link}">gutter cleaning calculator</a></span>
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
<p>Solar panels and roof windows are popular upgrades, and they change what happens to the gutters underneath. Water that used to spread across rough tiles now runs off smooth glass in one fast sheet, and the gaps around panels and skylight frames collect leaves, moss and grit. The gutter below is the first thing to fill up.</p>

<p>The usual advice, "get a ladder and scoop it out", is also the riskiest option on this kind of roof. This guide explains why gutters beneath panels and skylights need attention, why they should be cleaned from the ground, and what a visit from <a href="/services/gutter-cleaning/" style="${link}">WOW Gutters Ltd</a> covers. It is about the gutters, not the panels themselves.</p>

${ctaTop}

<h2 style="${h2}">Why Gutters Under Solar Panels Fill Differently</h2>
<p>A solar array does not just sit on the roof. It changes how water and debris leave it:</p>
<ul>
  <li><strong>Faster, narrower runoff:</strong> Rain and meltwater slide off a smooth panel surface in a concentrated stream, so one section of gutter takes far more water than the rest of the run. A partly blocked section overflows sooner.</li>
  <li><strong>A debris trap at the lower edge:</strong> Leaves, seeds and moss collect against the bottom frame of each panel and under the mounting rails. Wind and the next heavy shower wash that material straight into the gutter.</li>
  <li><strong>Snow and frost in one go:</strong> When snow slips off a panel, it can drop into the gutter all at once rather than melting gradually, which is hard on a gutter that is already full and sagging.</li>
  <li><strong>Roof windows act like small dams:</strong> The flashing around a skylight diverts water sideways into the nearest gutter run, often into an outlet that is already holding silt.</li>
</ul>

<figure style="${figure}">
  <img src="${IMG_HERO}" alt="Before and after gutter vacuum cleaning: a gutter full of leaves beside tiled roof, then the same gutter clear" style="${imgStyle}" />
  <figcaption style="${caption}">Before and after a ground-level vacuum clean: leaves packed along the gutter at the roof edge, then the same run left clear. The same method works under a panel array without anyone going up.</figcaption>
</figure>

<h2 style="${h2}">Why You Should Not Use a Ladder Near Panels or Skylights</h2>
<p>Panels are glass, and glass is slippery when it is wet or covered with moss and algae. The glazing around a roof window is just as unforgiving. Leaning a ladder on the edge of a panel, on skylight flashing or on tiles right beside them puts weight on parts that were never designed to carry it. A ladder rest can crack a panel or bend the flashing, and the person on the ladder is the one who gets hurt if it slips.</p>

<p>Our method avoids all of that. A technician stands on the ground, assembles lightweight <a href="/blog/gutter-vacuum-cleaning-birmingham/" style="${link}">carbon-fibre vacuum poles</a> and reaches the gutter edge from below. The nozzle works inside the gutter only, so nothing touches the panels, the rails or the roof covering. For more on why ladders are the risk, read our guide to the <a href="/blog/gutter-cleaning-dangers/" style="${link}">dangers of DIY gutter cleaning</a> and our explanation of <a href="/blog/ladder-free-gutter-cleaning/" style="${link}">ladder-free gutter cleaning</a>.</p>

<h2 style="${h2}">What Is in the Gutter Under a Panel Array</h2>
<p>The first thing we see through the camera is usually the same: a packed layer of leaf mulch and gritty silt, bound together with moss and cobwebs, sitting right at the outlet where water needs to leave. Left alone, that layer keeps wet material against the gutter and fascia and stops rain reaching the downpipe.</p>

<figure style="${figure}">
  <img src="${IMG_BEFORE}" alt="White uPVC gutter packed with moss and debris beside a mossy concrete tile roof before cleaning" style="${imgStyle}" />
  <figcaption style="${caption}">Before: moss and compacted debris packed along a white uPVC gutter under a concrete tile roof. The same build-up forms at the lower edge of a panel array.</figcaption>
</figure>

<p>Clearing the channel is only half the job. We also check that the outlet is open and that the <a href="/blog/downpipe-blocked-signs-birmingham-homes/" style="${link}">downpipe is not blocked</a> further down, because a blocked outlet is the quickest way to turn a heavy shower into a waterfall down your wall. Where silt has settled at the outlet, it is often the <a href="/blog/hidden-gutter-silt-outlet-blockages/" style="${link}">hidden silt blockage</a> that causes overflow even when the gutter looks tidy from the ground.</p>

<figure style="${figure}">
  <img src="${IMG_AFTER}" alt="The same white uPVC gutter clean and clear after ground-level vacuum cleaning" style="${imgStyle}" />
  <figcaption style="${caption}">After: the same gutter cleared back to clean plastic, so water can run to the downpipe again.</figcaption>
</figure>

<h2 style="${h2}">How Often Gutters Under Panels and Skylights Need Cleaning</h2>
<p>There is no single schedule, because it depends on trees, the roof pitch and how much debris reaches the lower panel edge. As a starting point:</p>
<ul>
  <li><strong>Homes with trees nearby:</strong> clean after leaf fall in late autumn, and again in spring when blossom and <a href="/blog/blocked-gutters-sycamore-seeds/" style="${link}">sycamore seeds</a> come down.</li>
  <li><strong>Homes without overhanging trees:</strong> once a year is usually enough, but check after a storm or a very windy week.</li>
  <li><strong>Anywhere you notice overflow:</strong> if water pours over the front of the gutter during rain, do not wait for the next date on the calendar.</li>
</ul>
<p>Our <a href="/blog/how-often-should-gutters-be-cleaned/" style="${link}">how often to clean gutters</a> guide goes into more detail, and the <a href="/blog/gutter-cleaning-before-winter/" style="${link}">before-winter gutter checklist</a> covers the frost and snow weeks. If you are weighing up leaf guards instead, read <a href="/blog/gutter-guards-birmingham/" style="${link}">whether gutter guards actually work</a> first.</p>

<h2 style="${h2}">What We Do on the Day</h2>
<ol>
  <li><strong>Walk around the property</strong> and look at every gutter run, including the lengths below panels, skylights and any extension.</li>
  <li><strong>Vacuum the gutters from the ground</strong> with carbon-fibre poles, reaching up to four storeys, without anyone going onto the roof.</li>
  <li><strong>Check outlets and downpipes</strong> by camera and with water, so we know the channel actually drains.</li>
  <li><strong>Send before and after photos</strong> of the gutters, so you can see the result without going outside.</li>
</ol>
<p>Everything is fully insured. If we spot a loose bracket, a sagging run or a leaking joint, we tell you and show you the photo. You can then decide whether to book a repair, with no pressure.</p>

<h2 style="${h2}">Fixed Prices for Gutters Under Panels and Skylights</h2>
<p>The price depends on the size of the property, not on whether it has panels or roof windows:</p>
<ul>
  <li><strong>2-bed home:</strong> £100</li>
  <li><strong>3-bed home:</strong> £110</li>
  <li><strong>Premium service (4+ bed and larger properties):</strong> from £200</li>
</ul>
<p>All prices are fixed and quoted up front with no VAT to add. See the full <a href="/gutter-cleaning-prices/" style="${link}">gutter cleaning price list</a> or check your own home with the <a href="/gutter-cleaning-calculator/" style="${link}">gutter cleaning calculator</a>. We also clean in <a href="/gutter-cleaning-near-me/" style="${link}">towns and suburbs near you</a>, and you can read what customers say on our <a href="/reviews/" style="${link}">reviews page</a>.</p>

${ctaBox}

<h2 style="${h2}">Frequently Asked Questions</h2>
${faq('Do you need to go onto my roof to clean the gutters under solar panels?', 'No. We clean from the ground with carbon-fibre vacuum poles that reach up to four storeys. Nobody walks on your panels, tiles or skylights, and the ladder does not rest on them either.')}
${faq('Will cleaning the gutters damage my solar panels or roof windows?', 'Our nozzle works inside the gutter only, and the poles are used from the ground. That is the main reason we avoid ladders and roof access on panel and skylight roofs.')}
${faq('Do you clean the solar panels as well?', 'This service is gutter cleaning, which covers the gutters, outlets and downpipes beneath your panels and skylights. We will tell you what we find on the day, with photos.')}
${faq('How can I tell my gutters under the panels are blocked?', 'Common signs are water spilling over the front edge of the gutter in rain, green or black streaks down the wall, damp fascia boards and plants growing in the gutter. A camera inspection shows the inside of the run without anyone climbing up.')}
${faq('How much does gutter cleaning cost on a house with solar panels?', 'The price follows the size of the property: £100 for a 2-bed, £110 for a 3-bed, and from £200 for 4+ bed and larger homes. The price is fixed and agreed before any work starts, and no VAT is added.')}

<h2 style="${h2}">Related Gutter Cleaning Guides</h2>
<ul>
  <li><a href="/blog/loft-extension-dormer-gutter-cleaning/" style="${link}">Gutter Cleaning for Loft Conversions, Dormers &amp; Rear Extensions</a></li>
  <li><a href="/blog/three-storey-townhouse-gutter-cleaning/" style="${link}">Three-Storey Townhouse Gutter Cleaning Without Ladders</a></li>
  <li><a href="/blog/high-level-gutter-cleaning/" style="${link}">High-Level Gutter Cleaning in Birmingham</a></li>
  <li><a href="/blog/gutter-cleaning-no-side-access/" style="${link}">Gutter Cleaning With No Side Access</a></li>
  <li><a href="/blog/gutter-cleaning-cost-guide/" style="${link}">UK Gutter Cleaning Cost Guide</a> · <a href="/the-gutter-gallery/" style="${link}">Gutter cleaning photo gallery</a></li>
</ul>
`;

export const solarPanelSkylightGutterBlogPost: BlogPost = {
  id: 'solar-panel-skylight-gutter-cleaning',
  title: 'Gutter Cleaning on Homes With Solar Panels and Skylights: Safe Ground-Level Guide',
  seoTitle: 'Gutter Cleaning With Solar Panels & Skylights | WOW Gutters Ltd',
  excerpt:
    'Solar panels and roof windows change how gutters fill. See why ladders are risky near them and how ground-level vacuum cleaning clears gutters from £100.',
  shortSummary: 'Ground-level gutter cleaning beneath solar panels and roof windows, with no ladders on glass, tiles or flashing.',
  quickAnswer:
    'Gutters under solar panels and skylights can be cleaned safely from the ground with carbon-fibre vacuum poles, so nobody walks on the panels, tiles or flashing. WOW Gutters Ltd clears the gutters, outlets and downpipes, sends before and after photos, and charges fixed prices: £100 for a 2-bed, £110 for a 3-bed, and from £200 for 4+ bed homes, with no VAT.',
  image: IMG_HERO,
  date: '2026-12-15',
  lastUpdated: '2026-12-15',
  category: 'Gutter Cleaning Guides',
  author: 'WOW Gutters Ltd Technical Team',
  authorRole: 'Professional Gutter Cleaning & Repair Specialists',
  breadcrumbName: 'Solar Panel & Skylight Gutters',
  featured: true,
  content,
};
