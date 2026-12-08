import type { BlogPost } from './blogTypes';

const IMG_HERO = '/jobs/gutter-cleaning-after-clear-black-gutter-outlet.webp';
const IMG_BLACK_BEFORE = '/jobs/gutter-cleaning-before-leaves-silt-black-gutter.webp';
const IMG_WHITE_BEFORE = '/jobs/gutter-cleaning-before-silt-white-gutter.webp';

const link = 'color: #047857; font-weight: 700; text-decoration: none;';
const h2 = 'font-size: 1.5rem; font-weight: 800; color: #0f172a; margin-top: 40px;';
const figure = 'margin: 28px 0;';
const imgStyle = 'width: 100%; height: auto; border-radius: 12px; border: 1px solid #e2e8f0; display: block;';
const caption = 'text-align: center; color: #64748b; font-size: 0.875rem; margin-top: 8px;';

const faq = (q: string, a: string) => `
  <details style="border: 1px solid #e2e8f0; border-radius: 8px; margin-bottom: 10px; overflow: hidden;">
    <summary style="cursor: pointer; padding: 18px 22px; font-size: 1rem; font-weight: 700; color: #0f172a; list-style: none; display: flex; align-items: center; justify-content: center; justify-content: space-between; gap: 12px; user-select: none; background: #fff;">
      <span>${q}</span>
      <span style="flex-shrink: 0; width: 24px; height: 24px; border-radius: 50%; background: #047857; color: #fff; display: flex; align-items: center; justify-content: center; font-size: 1.1rem; line-height: 1; font-weight: 400;">+</span>
    </summary>
    <div style="padding: 0 22px 18px; color: #475569; line-height: 1.75; border-top: 1px solid #f1f5f9;">
      <p style="margin: 16px 0 0;">${a}</p>
    </div>
  </details>`;

const ctaTop = `
<blockquote style="border-left: 4px solid #19C58B; padding: 16px 20px; margin: 24px 0; background: #f0fdf4; border-radius: 0 8px 8px 0; color: #1e293b;">
  <strong>📞 Need inside-and-out gutter &amp; fascia cleaning?</strong><br/>
  WOW Gutters Ltd provides ladder-free <a href="/services/gutter-cleaning/" style="${link}">gutter vacuum cleaning</a> and <a href="/services/upvc-cleaning/" style="${link}">exterior uPVC cleaning</a> across Birmingham and the West Midlands.<br/>
  <a href="tel:07421433910" style="color: #0f172a; font-weight: 700; text-decoration: none;">Call 07421 433910</a> · <a href="/quote/" style="${link}">Get a free quote</a>
</blockquote>`;

const ctaBox = `
<div style="background: linear-gradient(135deg, #f0fdf4 0%, #ffffff 100%); border: 2px solid #19C58B; border-radius: 16px; padding: 28px 32px; margin: 40px 0; box-shadow: 0 4px 20px rgba(25,197,139, 0.12);">
  <h3 style="font-size: 1.4rem; font-weight: 900; color: #0f172a; margin: 0 0 12px 0; line-height: 1.3; text-transform: uppercase;">CLEAR CHANNELS &amp; RESTORE BRIGHT uPVC FASCIA LINES</h3>
  <p style="color: #334155; font-size: 0.98rem; line-height: 1.75; margin: 0 0 20px 0;">Whether your home has classic black, bright white or modern anthracite grey guttering, book a ground-level <a href="/services/gutter-cleaning/" style="${link}">gutter clean</a> or <a href="/services/upvc-cleaning/" style="${link}">fascia &amp; soffit wash</a> across <a href="/" style="${link}">Birmingham</a>, <a href="/gutter-cleaning-solihull/" style="${link}">Solihull</a>, <a href="/gutter-cleaning-sutton-coldfield/" style="${link}">Sutton Coldfield</a>, and <a href="/gutter-cleaning-coventry/" style="${link}">Coventry</a>.</p>
  <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px; background: #ffffff; border: 1px solid #cbd5e1; border-radius: 12px; padding: 18px 24px;">
    <div>
      <span style="display: block; font-weight: 800; color: #0f172a; font-size: 1rem;">Ready to clean your gutters &amp; uPVC?</span>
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

export const blackWhiteGreyUpvcGuttersBlogPost: BlogPost = {
  id: 'black-white-grey-upvc-gutters-cleaning',
  seoTitle: 'Black vs White vs Grey uPVC Gutters: Cleaning & Leaks',
  title: 'Black vs White vs Grey uPVC Gutters: Which Shows Dirt, Algae and Leaks Fastest?',
  excerpt:
    'Comparing black, white and anthracite grey uPVC gutters in the UK: algae staining, heat expansion at joints, and safe ground-level cleaning. Call 07421 433910.',
  image: IMG_HERO,
  date: '2026-12-08',
  views: '0',
  author: 'WOW Gutters Ltd Technical Team',
  authorRole: 'Professional Gutter Cleaning & Repair Specialists',
  category: 'Guides',
  lastUpdated: '2026-12-08',
  featured: true,
  quickAnswer:
    'White uPVC gutters show green algae, overflow streaks and tiger striping fastest on the outside, while black and anthracite grey uPVC absorb more summer sun, expand further and are slightly more prone to creaking or slipped union seals if brackets are tight. Regardless of colour, annual ground-level vacuum clearing and soft exterior washing keep every uPVC system leak-free.',
  breadcrumbName: 'Black vs White vs Grey Gutters',
  shortSummary: 'Black vs White uPVC Gutters',
  content: `
<p>Most modern homes across <a href="/" style="${link}">Birmingham</a> and the West Midlands are fitted with uPVC guttering — usually in gloss black, white, brown or anthracite grey. While the internal drainage job is identical, the colour of your uPVC makes a noticeable difference to how quickly dirt shows up, how much the plastic moves in summer sun, and how leaks appear from the garden.</p>

<p>If you are comparing <a href="/blog/cast-iron-vs-upvc-gutter-cleaning/" style="${link}">cast iron vs uPVC guttering</a>, planning a <a href="/services/gutter-installation/" style="${link}">new gutter installation</a>, or trying to figure out why your white fascia has dark streaks while next door&apos;s black run looks clean, here is what we see every week on real jobs.</p>

${ctaTop}

<nav style="background: #f8fafc; border: 1px solid #e5e7eb; border-radius: 12px; padding: 24px 28px; margin: 32px 0;">
  <h2 style="font-size: 1.2rem; font-weight: 800; color: #0f172a; margin: 0 0 16px 0;">Table of Contents</h2>
  <ol style="margin: 0; padding-left: 20px; color: #334155; line-height: 1.8; font-size: 0.95rem;">
    <li><a href="#white-upvc" style="${link}">White uPVC Gutters: Algae &amp; Overflow Streaks Show First</a></li>
    <li><a href="#black-grey-upvc" style="${link}">Black &amp; Anthracite Grey uPVC: Heat Expansion &amp; Joint Movement</a></li>
    <li><a href="#comparison-table" style="${link}">Side-by-Side Comparison by Gutter Colour</a></li>
    <li><a href="#cleaning-inside-outside" style="${link}">Cleaning Inside the Channel vs Washing the Outside</a></li>
    <li><a href="#faq" style="${link}">Frequently Asked Questions</a></li>
  </ol>
</nav>

<h2 id="white-upvc" style="${h2}">1. White uPVC Gutters: Algae and Overflow Streaks Show First</h2>
<p>White uPVC is popular on older semis and conservatories, but it acts like a highlighter for any overflow. When leaves or silt slow the water down, dirty rainwater spills over the front lip and leaves vertical grey or green streaks down the gutter face and onto the <a href="/blog/fascia-soffit-cleaning-guide/" style="${link}">fascia board</a>.</p>

<p>North-facing elevations in leafy areas such as <a href="/gutter-cleaning-solihull/" style="${link}">Solihull</a> and <a href="/gutter-cleaning-sutton-coldfield/" style="${link}">Sutton Coldfield</a> also pick up green algae quickly where surfaces stay shaded. Regular <a href="/services/upvc-cleaning/" style="${link}">exterior uPVC cleaning</a> with purified water or <a href="/services/hot-wash-cleaning/" style="${link}">hot wash cleaning</a> lifts that film without abrasive scrubbing.</p>

<figure style="${figure}">
  <img src="${IMG_WHITE_BEFORE}" alt="Fine silt and cobwebs inside a white uPVC gutter before cleaning" style="${imgStyle}" />
  <figcaption style="${caption}">Fine silt and cobwebs inside a white uPVC gutter — invisible from the patio until it overflows down the white face.</figcaption>
</figure>

<h2 id="black-grey-upvc" style="${h2}">2. Black and Anthracite Grey uPVC: Heat Expansion and Joint Movement</h2>
<p>Black and dark anthracite grey uPVC hide external algae and soot far better than white, so they often look tidy from the driveway even when the channel is full of leaves. However, dark plastic absorbs significantly more solar heat on south-facing roofs.</p>

<p>Over a warm UK summer, a 4-metre black uPVC length expands and contracts noticeably more than white. If debris weight is also holding the run down — causing <a href="/blog/gutter-sagging-standing-water/" style="${link}">sagging and standing water</a> — that extra thermal movement can work rubber gaskets loose at <a href="/blog/dripping-gutter-joints/" style="${link}">union joints</a> or create a ticking noise on sunny mornings.</p>

<figure style="${figure}">
  <img src="${IMG_BLACK_BEFORE}" alt="Black uPVC gutter packed with leaves, silt and cobwebs before vacuum cleaning" style="${imgStyle}" />
  <figcaption style="${caption}">Leaves, silt and cobwebs packed inside a black uPVC gutter before ground-based vacuum extraction.</figcaption>
</figure>

<h2 id="comparison-table" style="${h2}">3. Side-by-Side Comparison by Gutter Colour</h2>
<div style="overflow-x: auto; margin: 20px 0;">
<table style="width: 100%; border-collapse: collapse; font-size: 0.95rem; border: 1px solid #e2e8f0;">
  <thead>
    <tr>
      <th style="text-align: left; padding: 10px 14px; background: #f1f5f9; color: #0f172a; font-weight: 700; border-bottom: 1px solid #e2e8f0;">Colour</th>
      <th style="text-align: left; padding: 10px 14px; background: #f1f5f9; color: #0f172a; font-weight: 700; border-bottom: 1px solid #e2e8f0;">Outside dirt visibility</th>
      <th style="text-align: left; padding: 10px 14px; background: #f1f5f9; color: #0f172a; font-weight: 700; border-bottom: 1px solid #e2e8f0;">Common issue to watch</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td style="padding: 10px 14px; border-bottom: 1px solid #e2e8f0; font-weight: 700;">White uPVC</td>
      <td style="padding: 10px 14px; border-bottom: 1px solid #e2e8f0;">High — green algae &amp; overflow streaks show fast</td>
      <td style="padding: 10px 14px; border-bottom: 1px solid #e2e8f0;">Tiger striping on front lip &amp; stained white fascias</td>
    </tr>
    <tr>
      <td style="padding: 10px 14px; border-bottom: 1px solid #e2e8f0; font-weight: 700;">Black uPVC</td>
      <td style="padding: 10px 14px; border-bottom: 1px solid #e2e8f0;">Low — hides grime from the street</td>
      <td style="padding: 10px 14px; border-bottom: 1px solid #e2e8f0;">Higher thermal expansion &amp; hidden blockages until overflow</td>
    </tr>
    <tr>
      <td style="padding: 10px 14px; border-bottom: 1px solid #e2e8f0; font-weight: 700;">Anthracite Grey</td>
      <td style="padding: 10px 14px; border-bottom: 1px solid #e2e8f0;">Low-Medium — chalking/dust on matte finishes</td>
      <td style="padding: 10px 14px; border-bottom: 1px solid #e2e8f0;">Heat movement on south elevations &amp; joint drips</td>
    </tr>
  </tbody>
</table>
</div>

<h2 id="cleaning-inside-outside" style="${h2}">4. Cleaning Inside the Channel vs Washing the Outside</h2>
<ol>
  <li><strong>Inside first (<a href="/services/gutter-cleaning/" style="${link}">gutter vacuum cleaning</a>):</strong> Removing leaves, moss and wet silt from ground level stops dirty overspill, which is the number-one cause of streaked white and grey fascias.</li>
  <li><strong>Pole-camera check (<a href="/services/gutter-inspection/" style="${link}">gutter inspection</a>):</strong> Confirms every black, white or grey outlet is clear and spots any stretched union seals for <a href="/services/gutter-repairs/" style="${link}">gutter repair</a>.</li>
  <li><strong>Outside wash (<a href="/services/upvc-cleaning/" style="${link}">uPVC &amp; fascia cleaning</a>):</strong> Soft brushes and purified water restore gloss without scratching dark or white finishes.</li>
</ol>
<p>Check our <a href="/gutter-cleaning-prices/" style="${link}">fixed gutter &amp; fascia cleaning prices</a> or use the <a href="/gutter-cleaning-calculator/" style="${link}">instant price calculator</a> to see the combined cost for your property.</p>

${ctaBox}

<h2 id="faq" style="${h2}">Frequently Asked Questions</h2>
<div style="margin-top: 20px;">
  ${faq(
    'Which uPVC gutter colour is easiest to keep looking clean?',
    'Black and anthracite grey hide external algae and traffic film far better than white, though white uPVC expands slightly less in direct summer sun. Both still need annual internal clearing so debris never overflows.'
  )}
  ${faq(
    'Can you clean both the inside of my gutters and the outside of white fascias in one visit?',
    'Yes. We clear the gutter channels with our high-reach vacuum first, then wash the exterior gutter faces, fascias and soffits from ground level — £90 for standard fascia &amp; soffit cleaning alongside £100/£110 gutter clearing.'
  )}
  ${faq(
    'Why do black gutters sometimes click or creak on sunny mornings?',
    'Dark uPVC absorbs heat faster than white, causing the lengths to expand inside their brackets. Keeping channels light and checking brackets during an annual clean helps prevent joints from working loose.'
  )}
</div>

<h2 id="book" style="${h2}">Book Your Gutter &amp; uPVC Clean Today</h2>
<p>Keep your gutters clear inside and bright outside across <a href="/gutter-cleaning-birmingham/" style="${link}">Birmingham districts</a>, <a href="/gutter-cleaning-walsall/" style="${link}">Walsall</a> and the West Midlands. View our <a href="/gutter-cleaning-prices/" style="${link}">prices</a>, <a href="/quote/" style="${link}">request a free quote online</a>, or <a href="/contact/" style="${link}">contact WOW Gutters Ltd</a> on <a href="tel:07421433910" style="${link}">07421 433910</a>.</p>
`,
};
