import type { BlogPost } from './blogTypes';

const IMG_HERO = '/blog-images/gutter-vacuum-cleaning-birmingham/gutter-vacuum-cleaning-birmingham-hero.webp';
const IMG_BEFORE = '/blog-images/gutter-vacuum-cleaning-birmingham/gutter-vacuum-cleaning-birmingham-before.webp';
const IMG_AFTER = '/blog-images/gutter-vacuum-cleaning-birmingham/gutter-vacuum-cleaning-birmingham-after.webp';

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
  <strong>📞 Spotted a dip or standing water in your gutters?</strong><br/>
  WOW Gutters Ltd provides ladder-free <a href="/services/gutter-cleaning/" style="${link}">gutter cleaning</a> and <a href="/services/gutter-repairs/" style="${link}">bracket &amp; fall realignment</a> across Birmingham and the West Midlands.<br/>
  <a href="tel:07421433910" style="color: #0f172a; font-weight: 700; text-decoration: none;">Call 07421 433910</a> · <a href="/quote/" style="${link}">Get a free online quote</a>
</blockquote>`;

const ctaBox = `
<div style="background: linear-gradient(135deg, #f0fdf4 0%, #ffffff 100%); border: 2px solid #19C58B; border-radius: 16px; padding: 28px 32px; margin: 40px 0; box-shadow: 0 4px 20px rgba(25,197,139, 0.12);">
  <h3 style="font-size: 1.4rem; font-weight: 900; color: #0f172a; margin: 0 0 12px 0; line-height: 1.3; text-transform: uppercase;">RESTORE YOUR GUTTER FALL &amp; STOP STANDING WATER</h3>
  <p style="color: #334155; font-size: 0.98rem; line-height: 1.75; margin: 0 0 20px 0;">Standing water in a gutter channel turns light rain into heavy silt, stretched seals, and overflowing fascias. Book a ground-based <a href="/services/gutter-cleaning/" style="${link}">gutter vacuum clean</a> with <a href="/services/gutter-inspection/" style="${link}">real-time camera inspection</a> and before-and-after photos across <a href="/gutter-cleaning-birmingham/" style="${link}">Birmingham</a>, <a href="/gutter-cleaning-solihull/" style="${link}">Solihull</a>, and <a href="/gutter-cleaning-sutton-coldfield/" style="${link}">Sutton Coldfield</a>.</p>
  <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px; background: #ffffff; border: 1px solid #cbd5e1; border-radius: 12px; padding: 18px 24px;">
    <div>
      <span style="display: block; font-weight: 800; color: #0f172a; font-size: 1rem;">Need sagging or pooling gutters checked?</span>
      <span style="display: block; color: #64748b; font-size: 0.825rem; margin-top: 2px;">Transparent <a href="/gutter-cleaning-prices/" style="${link}">pricing</a> · Same-week appointments available</span>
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

export const gutterSaggingStandingWaterBlogPost: BlogPost = {
  id: 'gutter-sagging-standing-water',
  seoTitle: 'Sagging Gutters & Standing Water: Causes & Fixes | WOW Gutters',
  title: 'Gutter Sagging and Standing Water: Why Gutters Lose Their Fall and How Cleaning Fixes It',
  excerpt:
    'Seeing a dip in your gutterline or water sitting in the channel after rain? Learn why gutters lose their fall, how wet silt causes brackets to sag, and how proper cleaning and realignment fix it.',
  image: IMG_HERO,
  date: '2026-12-01',
  views: '0',
  author: 'WOW Gutters Ltd Technical Team',
  authorRole: 'Professional Gutter Cleaning & Repair Specialists',
  category: 'Maintenance',
  lastUpdated: '2026-12-01',
  featured: true,
  quickAnswer:
    'Gutters sag and hold standing water when wet leaves, roof moss, and compacted silt weigh down the uPVC or cast-iron run until brackets slip or fascia screws loosen. Removing that weight with a ground-based gutter vacuum immediately relieves the load, while a camera inspection identifies any brackets or unions that need re-securing to restore the proper drainage fall toward the downpipe.',
  breadcrumbName: 'Gutter Sagging & Standing Water',
  shortSummary: 'Sagging Gutters & Standing Water',
  content: `
<p>A healthy gutter run is never dead level. It is installed with a subtle, consistent slope — known as the <strong>fall</strong> — so every drop of rainwater travels steadily toward the nearest <a href="/blog/downpipe-blocked-signs-birmingham-homes/" style="${link}">downpipe</a>. When you look up after a shower and notice water sitting still in the middle of a run, or see a visible dip along the roofline, your gutter has lost its fall.</p>

<p>Across <a href="/gutter-cleaning-birmingham/" style="${link}">Birmingham</a> and the wider <a href="/" style="${link}">West Midlands</a>, sagging gutters are one of the most common early-stage roofline issues we are called out to inspect. Left unchecked, standing water speeds up <a href="/blog/dripping-gutter-joints/" style="${link}">leaking gutter joints</a>, encourages <a href="/blog/gutters-full-of-weeds/" style="${link}">weeds and grass to take root</a>, and can eventually pull brackets away from the fascia board. Here is why it happens — and why professional <a href="/services/gutter-cleaning/" style="${link}">gutter cleaning</a> is always the first step to fixing it.</p>

${ctaTop}

<nav style="background: #f8fafc; border: 1px solid #e5e7eb; border-radius: 12px; padding: 24px 28px; margin: 32px 0;">
  <h2 style="font-size: 1.2rem; font-weight: 800; color: #0f172a; margin: 0 0 16px 0;">Table of Contents</h2>
  <ol style="margin: 0; padding-left: 20px; color: #334155; line-height: 1.8; font-size: 0.95rem;">
    <li><a href="#what-is-gutter-fall" style="${link}">What Gutter Fall Is and Why It Matters</a></li>
    <li><a href="#why-gutters-sag" style="${link}">4 Reasons Gutters Start Sagging and Holding Water</a></li>
    <li><a href="#damage-from-standing-water" style="${link}">What Standing Water Does to Your Roofline and Walls</a></li>
    <li><a href="#cleaning-before-repair" style="${link}">Why You Must Clean Before Re-Aligning Brackets</a></li>
    <li><a href="#our-process" style="${link}">How WOW Gutters Clears and Checks Sagging Runs</a></li>
    <li><a href="#prevent-repeat-sagging" style="${link}">How to Stop Gutters Sagging Again</a></li>
    <li><a href="#faq" style="${link}">Frequently Asked Questions</a></li>
  </ol>
</nav>

<h2 id="what-is-gutter-fall" style="${h2}">1. What Gutter Fall Is and Why It Matters</h2>
<p>Standard residential guttering in the UK is fitted with a gentle downward gradient toward the outlet — typically around 1:350 to 1:600 depending on the roof length and profile. You cannot usually spot that slope from the street, yet it is what keeps rainwater moving briskly instead of sitting stagnant.</p>

<p>Once a section drops even 10–15 millimetres below its brackets, that dip acts like a shallow trough. Water pools there after every rainstorm, trapping fine roof grit, moss fragments, and airborne seeds. Instead of flushing clean, the trough collects heavier sediment week after week — making the dip deeper and harder for brackets to support.</p>

<h2 id="why-gutters-sag" style="${h2}">2. Four Reasons Gutters Start Sagging and Holding Water</h2>
<ul>
  <li><strong>Waterlogged silt and roof moss:</strong> Dry autumn leaves are light, but once they decompose into wet silt alongside <a href="/services/roof-cleaning/" style="${link}">roof moss</a>, a single 4-metre gutter length can hold tens of kilograms of dead weight. That sustained load bows uPVC lengths between brackets.</li>
  <li><strong>Brackets spaced too far apart:</strong> Older installations often have fascia brackets spaced over a metre apart (rather than the recommended 800mm–1,000mm maximum, or closer near angles and outlets). Under winter rain or snow load, wide spans flex downward.</li>
  <li><strong>Soft or rotting timber fascias:</strong> If overflowing water has been tracking behind the gutter onto an older wooden fascia, the screws holding the brackets lose their bite and slowly pull forward. Regular <a href="/services/upvc-cleaning/" style="${link}">fascia and soffit cleaning</a> helps spot timber decay early.</li>
  <li><strong>Thermal expansion and slipped unions:</strong> Dark uPVC gutters expand in summer sun and contract in winter frost. Over several years, this movement can nudge a union joint out of alignment or snap a brittle clip.</li>
</ul>

<figure style="${figure}">
  <img src="${IMG_BEFORE}" alt="Blocked and weighed-down residential gutter holding wet silt and debris before vacuum cleaning" style="${imgStyle}" />
  <figcaption style="${caption}">Compacted wet moss and silt weighing down a gutter channel prior to ground-based vacuum clearance.</figcaption>
</figure>

<h2 id="damage-from-standing-water" style="${h2}">3. What Standing Water Does to Your Roofline and Walls</h2>
<p>Standing water in a gutter is never harmless. Even if it is not pouring over the front edge today, a sagging section creates four knock-on problems:</p>
<ul>
  <li><strong>Stretched rubber seals:</strong> Constant moisture and freeze-thaw cycles in winter flatten the EPDM gaskets inside union joints, turning a quiet dip into <a href="/blog/dripping-gutter-joints/" style="${link}">constantly dripping gutter joints</a>.</li>
  <li><strong>Gutter weeds and seedlings:</strong> Wet silt is an ideal seedbed. Once grass or sycamore seedlings establish, their roots lock debris in place — a pattern we detail in our guide to <a href="/blog/gutters-full-of-weeds/" style="${link}">gutters full of weeds</a>.</li>
  <li><strong>Sudden overspill in heavy downpours:</strong> Because half the channel capacity is already occupied by pooled water and silt, a sharp Midlands downpour overflows straight down external brickwork, raising the risk of <a href="/blog/prevent-damp-winter/" style="${link}">penetrating damp</a>.</li>
  <li><strong>Shortened roofline lifespan:</strong> Keeping channels light and free-flowing is one of the simplest ways to protect your fascias, soffits, and eaves, as explained in <a href="/blog/roofline-damage-prevention/" style="${link}">how gutter cleaning extends your roofline life</a>.</li>
</ul>

<h2 id="cleaning-before-repair" style="${h2}">4. Why You Must Clean Before Re-Aligning Brackets</h2>
<p>A common mistake homeowners make is pushing a sagging gutter back up from a ladder while it is still full of wet debris. Forcing a heavy, waterlogged channel upward stresses the remaining clips and often cracks aged uPVC or bends the bracket arm.</p>

<p>In many cases, once a professional <a href="/services/gutter-cleaning/" style="${link}">gutter vacuum clean</a> removes the trapped silt and standing water, a slightly bowed uPVC section springs back toward its original line on its own. Only after the channel is completely empty can you accurately check the fall with a spirit level or water test and decide whether any brackets or unions need <a href="/services/gutter-repairs/" style="${link}">gutter repair</a>.</p>

<figure style="${figure}">
  <img src="${IMG_AFTER}" alt="Clean empty gutter channel after ground-based vacuum cleaning by WOW Gutters Ltd" style="${imgStyle}" />
  <figcaption style="${caption}">The same gutter run cleared to the base with a high-reach vacuum, relieving weight on every bracket.</figcaption>
</figure>

<h2 id="our-process" style="${h2}">5. How WOW Gutters Clears and Checks Sagging Runs</h2>
<p>At <a href="/" style="${link}">WOW Gutters Ltd</a>, we tackle sagging and pooling gutters safely from ground level before recommending any repair work:</p>
<ol>
  <li><strong>High-reach camera survey:</strong> Using a wireless pole camera, our <a href="/services/gutter-inspection/" style="${link}">gutter inspection</a> checks the full roofline for pooled water, slipped seals, missing clips, and blocked downpipe bends.</li>
  <li><strong>Ground-based vacuum extraction:</strong> Our industrial gutter vacuum clears wet silt, moss, and standing water up to three storeys high without resting heavy ladders against bowed guttering.</li>
  <li><strong>Downpipe &amp; flow check:</strong> We verify that outlets and downpipes clear freely so water cannot back up into the run.</li>
  <li><strong>Targeted bracket &amp; joint repairs:</strong> Where a bracket has pulled loose or a joint seal has perished, we carry out straightforward <a href="/services/gutter-repairs/" style="${link}">gutter repairs</a> to restore the correct drainage fall.</li>
  <li><strong>Before &amp; after photo proof:</strong> You receive clear camera photos showing the cleared channel and repaired sections.</li>
</ol>

<h2 id="prevent-repeat-sagging" style="${h2}">6. How to Stop Gutters Sagging Again</h2>
<p>Once your gutters are clean and draining properly, keeping them light is straightforward:</p>
<ul>
  <li>Book an annual <a href="/services/gutter-cleaning/" style="${link}">gutter clean</a> (or twice yearly if you have overhanging trees in leaf-heavy suburbs like <a href="/gutter-cleaning-sutton-coldfield/" style="${link}">Sutton Coldfield</a> or <a href="/gutter-cleaning-solihull/" style="${link}">Solihull</a>).</li>
  <li>Check the <a href="/gutter-cleaning-prices/" style="${link}">gutter cleaning prices</a> guide so you know how affordable preventative clearing is compared to fascia replacement.</li>
  <li>Follow our <a href="/blog/stop-gutters-blocking/" style="${link}">guide to stopping gutters from blocking again</a> and address heavy <a href="/services/roof-cleaning/" style="${link}">roof moss</a> if tiles are shedding into the channel every week.</li>
</ul>

${ctaBox}

<h2 id="faq" style="${h2}">Frequently Asked Questions</h2>
<div style="margin-top: 20px;">
  ${faq(
    'Will cleaning a sagging gutter fix it, or does it need new brackets?',
    'If the gutter has only bowed slightly under the weight of wet silt and moss, removing the debris often allows uPVC to recover its shape. If brackets have snapped, pulled out of the fascia, or slipped down, we can re-secure or replace them during a <a href="/services/gutter-repairs/" style="' + link + '">gutter repair</a> visit.'
  )}
  ${faq(
    'Is standing water in a gutter normal after heavy rain?',
    'No. A correctly angled gutter should drain almost completely within minutes of rain stopping. A shallow puddle that lingers hours later indicates either a low spot (loss of fall) or a partial blockage near the <a href="/blog/downpipe-blocked-signs-birmingham-homes/" style="' + link + '">downpipe outlet</a>.'
  )}
  ${faq(
    'How much does it cost to clear and check sagging gutters in Birmingham?',
    'Most standard 2-bed and 3-bed homes cost £100–£110 for a full ground-based vacuum clean and camera inspection. You can view transparent rates on our <a href="/gutter-cleaning-prices/" style="' + link + '">prices page</a> or <a href="/quote/" style="' + link + '">request a free quote</a>.'
  )}
  ${faq(
    'Can you reach gutters above conservatories or extensions without leaning ladders on them?',
    'Yes. Our carbon-fibre vacuum poles reach cleanly over conservatories, porches, and single-storey extensions from the ground, avoiding any pressure on fragile roof panels or sagging gutter sections.'
  )}
</div>

<h2 id="book" style="${h2}">Book a Gutter Clean &amp; Fall Inspection Today</h2>
<p>If you have spotted water pooling in your gutters or a dip along your roofline, do not wait for a joint to split or a bracket to give way. Check our <a href="/gutter-cleaning-prices/" style="${link}">gutter cleaning prices</a>, <a href="/quote/" style="${link}">request a free quote online</a>, or <a href="/contact/" style="${link}">contact WOW Gutters Ltd</a> on <a href="tel:07421433910" style="${link}">07421 433910</a> for fast, ladder-free service across Birmingham and the West Midlands.</p>
`,
};
