import type { BlogPost } from './blogTypes';

const IMG_HERO   = '/blog-images/soffits-gutter-cleaning/soffits-gutter-cleaning-hero.webp';
const IMG_BEFORE = '/blog-images/soffits-gutter-cleaning/soffits-gutter-cleaning-before.webp';
const IMG_AFTER  = '/blog-images/soffits-gutter-cleaning/soffits-gutter-cleaning-after.webp';

const link = 'color: #19C58B; font-weight: 700; text-decoration: none;';

const ctaTop = `
<blockquote style="border-left: 4px solid #19C58B; padding: 16px 20px; margin: 24px 0; background: #f0fdf4; border-radius: 0 8px 8px 0; color: #1e293b;">
  <strong>📞 WOW Gutters Ltd — Birmingham's roofline cleaning specialists:</strong>
  <a href="tel:07421433910" style="color: #0f172a; font-weight: 700; text-decoration: none;">07421 433910</a><br/>
  Ground-based vacuum &amp; wash systems · Live camera roofline inspection · Before &amp; after photos on every visit
</blockquote>`;

const ctaBox = `
<div style="background: linear-gradient(135deg, #f0fdf4 0%, #ffffff 100%); border: 2px solid #19C58B; border-radius: 16px; padding: 28px 32px; margin: 40px 0; box-shadow: 0 4px 20px rgba(25,197,139, 0.12);">
  <h3 style="font-size: 1.4rem; font-weight: 900; color: #0f172a; margin: 0 0 12px 0; line-height: 1.3;">RESTORE YOUR BIRMINGHAM ROOFLINE SAFELY</h3>
  <p style="color: #334155; font-size: 0.98rem; line-height: 1.75; margin: 0 0 20px 0;">WOW Gutters Ltd clears gutters and washes fascias, soffits, and bargeboards across Birmingham and the West Midlands from ground level up to four storeys. Every service includes live camera inspection and timestamped before-and-after photographs. Fully insured professional team.</p>
  <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px; background: #ffffff; border: 1px solid #cbd5e1; border-radius: 12px; padding: 18px 24px;">
    <div>
      <span style="display: block; font-weight: 800; color: #0f172a; font-size: 1rem;">Get a transparent quote for your roofline</span>
      <span style="display: block; color: #64748b; font-size: 0.825rem; margin-top: 2px;">Prompt booking across Birmingham, Solihull &amp; West Midlands</span>
    </div>
    <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 12px;">
      <a href="/quote/" style="display: inline-flex; align-items: center; justify-content: center; gap: 8px; background: #19C58B; color: #ffffff; font-size: 0.95rem; font-weight: 700; padding: 12px 22px; border-radius: 8px; text-decoration: none; box-shadow: 0 2px 8px rgba(25,197,139, 0.3);">
        <span>&#9658;</span> Get Free Quote
      </a>
      <a href="tel:07421433910" style="display: inline-flex; align-items: center; justify-content: center; gap: 8px; background: #0f172a; color: #ffffff; font-size: 0.95rem; font-weight: 700; padding: 12px 22px; border-radius: 8px; text-decoration: none;">
        <span>📞</span> 07421 433910
      </a>
    </div>
  </div>
</div>`;

export const fasciaSoffitCleaningGuideBlogPost: BlogPost = {
  id: 'fascia-soffit-cleaning-guide',
  seoTitle: 'Fascia and Soffit Cleaning Birmingham: What It Does and Doesn’t | WOW Gutters Ltd',
  title: 'Fascia and Soffit Cleaning in Birmingham: What It Does, What It Doesn’t and When to Do It',
  excerpt:
    'Green, streaked or dull fascias and soffits? What cleaning achieves, what it can’t fix, how it fits with gutter cleaning and what to ask before you book. Call 07421 433910.',
  shortSummary:
    'A guide to fascia and soffit cleaning in Birmingham and the West Midlands: why they discolour, what cleaning achieves, what it cannot fix, how it fits with gutter cleaning and what to ask a contractor.',
  image: IMG_HERO,
  heroVideo: '/gutter-cleaning-video.mp4',
  date: '2026-11-18',
  featured: true,
  category: 'Roofline',
  author: 'WOW Gutters Ltd Technical Team',
  authorRole: 'Gutter & Roofline Specialists',
  authorBio:
    'WOW Gutters Ltd provides fully insured, ground-based gutter cleaning and camera inspection across Birmingham and the West Midlands.',
  breadcrumbName: 'Fascia & Soffit Cleaning',
  quickAnswer:
    'Fascia and soffit cleaning removes surface algae, road grime, and dirty overflow streaks from your roofline, restoring uPVC brightness and making structural inspection possible. It cannot repair soft rotten timber, cracked plastic, or peeling paint caused by damp. For lasting results, gutters must always be vacuumed clear first so dirty rainwater does not immediately re-stain the cleaned boards.',
  content: `
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": "Fascia and Soffit Cleaning in Birmingham: What It Does, What It Doesn't and When to Do It",
  "description": "A guide to fascia and soffit cleaning in Birmingham and the West Midlands: why they discolour, what cleaning achieves, what it cannot fix, how it fits with gutter cleaning and what to ask a contractor.",
  "author": { "@type": "Organization", "name": "WOW Gutters Ltd", "url": "https://wowgutters.co.uk" },
  "publisher": { "@type": "Organization", "name": "WOW Gutters Ltd" },
  "mainEntityOfPage": "https://wowgutters.co.uk/blog/fascia-soffit-cleaning-guide"
}
</script>

<h1 style="font-size:2rem;font-weight:800;margin-bottom:1rem;">Fascia and Soffit Cleaning in Birmingham: What It Does, What It Doesn’t and When to Do It</h1>

<p>Fascias and soffits frame the entire perimeter of your home, yet they are the architectural features most homeowners only notice once they have turned dull, grey, streaky, or bright green with algae. In <a href="https://wowgutters.co.uk/gutter-cleaning-birmingham/" style="${link}">Birmingham</a> and across the wider <a href="https://wowgutters.co.uk/gutter-cleaning-birmingham/" style="${link}">West Midlands</a>, damp winters, humid summers, and heavy tree canopies combine to create ideal conditions for biological staining on exterior plastics and timber.</p>

<p>This guide explains why fascias and soffits discolour, what professional cleaning can realistically achieve, what it cannot repair, and why gutter clearing must always come first. It provides straightforward, objective guidance to help you protect your property and avoid wasted expenditure.</p>

${ctaTop}

<figure style="margin: 32px 0;">
  <img src="${IMG_HERO}" alt="Clean white uPVC fascias, soffits, and gutters on a Birmingham residential property" style="width: 100%; border-radius: 12px; border: 1px solid #e2e8f0;" loading="lazy" />
  <figcaption style="text-align: center; color: #64748b; font-size: 0.875rem; margin-top: 8px;">Restored uPVC roofline — clean fascias, ventilated soffits, and free-flowing guttering framing a residential home.</figcaption>
</figure>

<nav style="background: #f8fafc; border: 1px solid #e5e7eb; border-radius: 12px; padding: 24px 28px; margin: 32px 0;">
  <h2 style="font-size: 1.1rem; font-weight: 800; color: #0f172a; margin: 0 0 16px 0;">On This Page</h2>
  <ol style="margin: 0; padding-left: 20px; color: #334155; line-height: 1.9; font-size: 0.95rem;">
    <li><a href="#what-are-fascias-soffits" style="${link}">What Fascias and Soffits Actually Are</a></li>
    <li><a href="#why-they-get-dirty" style="${link}">Why Rooflines Discolour: The Four Main Causes</a></li>
    <li><a href="#what-cleaning-achieves" style="${link}">What Cleaning Achieves vs What It Cannot Fix</a></li>
    <li><a href="#gutters-first" style="${link}">The Golden Rule: Clean the Gutters First</a></li>
    <li><a href="#ground-inspection" style="${link}">Ten-Minute Ground-Level Roofline Checklist</a></li>
    <li><a href="#when-to-do-it" style="${link}">When to Schedule Roofline Cleaning</a></li>
    <li><a href="#doorstep-warning" style="${link}">Doorstep Caller Warnings</a></li>
    <li><a href="#questions-to-ask" style="${link}">What to Ask Before You Book</a></li>
    <li><a href="#faq" style="${link}">FAQ</a></li>
  </ol>
</nav>

<h2 id="what-are-fascias-soffits" style="font-size: 1.5rem; font-weight: 800; color: #0f172a; margin-top: 40px;">What Fascias and Soffits Actually Are</h2>

<p>Together with the gutter channels, fascias and soffits form the <strong>roofline</strong>—the weatherproofing envelope that seals the joint where your roof rafters meet external brick walls:</p>

<ul style="padding-left: 20px; line-height: 1.9; color: #334155;">
  <li style="margin-bottom: 12px;"><strong>The Fascia Board:</strong> The vertical board running directly along the lower roof edge. It carries the weight of the gutter brackets, supports the bottom row of roof tiles, and shields the rafter feet from driving rain.</li>
  <li style="margin-bottom: 12px;"><strong>The Soffit Board:</strong> The horizontal board fitted underneath the roof overhang, bridging the gap between the back of the fascia and the exterior wall. Soffits often incorporate small ventilation strips or vents to allow airflow into the roof attic, preventing condensation and dry rot in timber rafters.</li>
  <li style="margin-bottom: 12px;"><strong>Bargeboards:</strong> The sloping boards fitted to the gable ends of pitched roofs. They perform the same protective function as fascias on non-guttered edges.</li>
</ul>

<p>In older Birmingham properties (such as Victorian villas in Moseley or Edwardian terraces in Harborne), these boards were originally constructed from painted softwood. Most post-1980s homes feature cellular white, black, or woodgrain uPVC plastic.</p>

<h2 id="why-they-get-dirty" style="font-size: 1.5rem; font-weight: 800; color: #0f172a; margin-top: 40px;">Why Rooflines Discolour: The Four Main Causes</h2>

<p>Rooflines attract and accumulate grime in four distinct ways:</p>

<div style="margin: 32px 0;">

  <!-- Card 1 -->
  <div style="border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden; margin-bottom: 20px; background: #ffffff;">
    <div style="background: #19C58B; color: #ffffff; padding: 14px 20px; display: flex; align-items: center; gap: 12px;">
      <span style="font-size: 1.25rem; font-weight: 900; min-width: 32px; color: #ffffff;">1</span>
      <strong style="font-size: 1.05rem; color: #ffffff;">Algae, Lichen and Moss Spores</strong>
    </div>
    <div style="padding: 20px 24px; color: #334155; line-height: 1.8; background: #ffffff;">
      <p style="margin: 0; color: #334155;">Microscopic airborne spores settle on damp plastic. North-facing elevations and shaded elevations beneath mature oak, beech, or sycamore trees remain wet for extended periods, providing ideal humidity for green algae and black mould colonisation.</p>
    </div>
  </div>

  <!-- Card 2 -->
  <div style="border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden; margin-bottom: 20px; background: #ffffff;">
    <div style="background: #0f172a; color: #ffffff; padding: 14px 20px; display: flex; align-items: center; gap: 12px;">
      <span style="font-size: 1.25rem; font-weight: 900; min-width: 32px; color: #ffffff;">2</span>
      <strong style="font-size: 1.05rem; color: #ffffff;">Gutter Overflow Streaks</strong>
    </div>
    <div style="padding: 20px 24px; color: #334155; line-height: 1.8; background: #ffffff;">
      <p style="margin: 0; color: #334155;">When gutters become blocked with silt and leaves, rainwater spills over the edges. Silt-laden water trickles down the face of the fascia and under the soffit, leaving stubborn brown and black vertical lines that bake into the surface during summer sun.</p>
    </div>
  </div>

  <!-- Card 3 -->
  <div style="border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden; margin-bottom: 20px; background: #ffffff;">
    <div style="background: #19C58B; color: #ffffff; padding: 14px 20px; display: flex; align-items: center; gap: 12px;">
      <span style="font-size: 1.25rem; font-weight: 900; min-width: 32px; color: #ffffff;">3</span>
      <strong style="font-size: 1.05rem; color: #ffffff;">Airborne Dust and Traffic Film</strong>
    </div>
    <div style="padding: 20px 24px; color: #334155; line-height: 1.8; background: #ffffff;">
      <p style="margin: 0; color: #334155;">Across urban Birmingham commuter routes, diesel particulates, road grit, and chimney smoke drift upward and cling to electrostatic plastic. Soffits sit completely sheltered from direct rain, meaning this oily grime layer never gets naturally rinsed away.</p>
    </div>
  </div>

  <!-- Card 4 -->
  <div style="border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden; margin-bottom: 20px; background: #ffffff;">
    <div style="background: #0f172a; color: #ffffff; padding: 14px 20px; display: flex; align-items: center; gap: 12px;">
      <span style="font-size: 1.25rem; font-weight: 900; min-width: 32px; color: #ffffff;">4</span>
      <strong style="font-size: 1.05rem; color: #ffffff;">UV Oxidation and Paint Degradation</strong>
    </div>
    <div style="padding: 20px 24px; color: #334155; line-height: 1.8; background: #ffffff;">
      <p style="margin: 0; color: #334155;">Prolonged sun exposure gradually degrades the outer layer of older uPVC, creating a chalky white film. On timber fascias, solar heat and winter moisture cause painted finishes to blister, crack, and flake away.</p>
    </div>
  </div>

</div>

<p>Notice cause number two: dirty streaking on a fascia board is almost always a <strong>gutter maintenance symptom</strong> rather than simple cosmetic dirt. As explained in our guide to <a href="https://wowgutters.co.uk/blog/roofline-cleaning-birmingham/" style="${link}">roofline cleaning in Birmingham</a>, gutters, fascias, and soffits form a single interconnected system that tends to fail together.</p>

<h2 id="what-cleaning-achieves" style="font-size: 1.5rem; font-weight: 800; color: #0f172a; margin-top: 40px;">What Cleaning Achieves vs What It Cannot Fix</h2>

<p>Professional fascia and soffit cleaning dramatically refreshes your property's exterior, but it is important to be completely realistic about its technical limits.</p>

<p><strong>What Cleaning Achieves:</strong></p>
<ul style="padding-left: 20px; line-height: 1.9; color: #334155;">
  <li>Strips away surface algae, lichen colonies, traffic soot, and organic dirt films.</li>
  <li>Restores original gloss and bright white appearance to sound uPVC boards.</li>
  <li>Cleans soffit ventilation grilles, restoring necessary airflow to roof spaces.</li>
  <li>Enables thorough visual inspection by removing masking layers of grime.</li>
</ul>

<p><strong>What Cleaning Cannot Fix:</strong></p>
<ul style="padding-left: 20px; line-height: 1.9; color: #334155;">
  <li><strong>Rotten or Decayed Timber:</strong> Washing softened wood does not strengthen it. Rotted backing boards or rafter feet require timber replacement by a joiner.</li>
  <li><strong>Blistered or Peeling Paint:</strong> Cleaning is not painting. Washing cannot restore flaking paintwork, and repainting over damp, rotted wood will peel again within weeks.</li>
  <li><strong>Brittle or Warped Plastic:</strong> Discoloured, chalked, or heat-warped plastic that has reached the end of its useful lifespan cannot be restored by washing alone.</li>
  <li><strong>Structural Leaks or Detached Brackets:</strong> A wash does not seal separated joints, replace snapped gutter clips, or correct sagging fall angles.</li>
</ul>

<figure style="margin: 32px 0;">
  <img src="${IMG_BEFORE}" alt="Algae-stained and blackened uPVC soffit and fascia before cleaning" style="width: 100%; border-radius: 12px; border: 1px solid #e2e8f0;" loading="lazy" />
  <figcaption style="text-align: center; color: #64748b; font-size: 0.875rem; margin-top: 8px;">Heavy green algae colonies and road grime on soffits before ground-based wash extraction.</figcaption>
</figure>

<h2 id="gutters-first" style="font-size: 1.5rem; font-weight: 800; color: #0f172a; margin-top: 40px;">The Golden Rule: Clean the Gutters First</h2>

<p>Never wash fascias while leaving the gutter channels full of silt and decomposing leaves. The very first heavy rainstorm will cause contaminated water to spill over the front lip, running directly down your newly cleaned fascia boards and ruining the work.</p>

<p>The correct, professional roofline sequence is always:</p>

<ol style="padding-left: 20px; line-height: 1.9; color: #334155;">
  <li style="margin-bottom: 12px;"><strong>Vacuum the Gutter Channels:</strong> Clear all debris, moss, and dense silt down to the bare channel floor.</li>
  <li style="margin-bottom: 12px;"><strong>Unblock &amp; Flow-Test Downpipes:</strong> Ensure water drains cleanly through all swan-necks and offset bends.</li>
  <li style="margin-bottom: 12px;"><strong>Inspect Joints &amp; Brackets with Camera:</strong> Confirm there are no weeping union leaks or loose clips behind the gutter.</li>
  <li style="margin-bottom: 12px;"><strong>Wash Fascias, Soffits &amp; Gutter Undersides:</strong> Use gentle pure-water wash systems from ground level to restore exterior surfaces without forcing high-pressure water under roof tiles.</li>
  <li style="margin-bottom: 12px;"><strong>Assess Any Defects:</strong> If timber is found to be soft or brackets broken, arrange repairs prior to any painting.</li>
</ol>

<p>At WOW Gutters Ltd, our ground-based equipment combines industrial vacuum extraction with high-reach cleaning poles reaching up to four storeys, allowing the gutters and roofline to be serviced safely in one visit. See our <a href="https://wowgutters.co.uk/fascia-soffit-cleaning/" style="${link}">fascia and soffit cleaning service</a> for details.</p>

<h2 id="ground-inspection" style="font-size: 1.5rem; font-weight: 800; color: #0f172a; margin-top: 40px;">Ten-Minute Ground-Level Roofline Checklist</h2>

<p>You do not need to climb an extension ladder to assess your roofline condition. Take ten minutes in clear daylight to walk your home's perimeter and check for these five signs:</p>

<ul style="padding-left: 20px; line-height: 1.9; color: #334155;">
  <li style="margin-bottom: 10px;"><strong>Vertical Staining Under Unions:</strong> A dark or green streak positioned directly beneath a gutter joint indicates a failed rubber seal that is leaking dirty water over the fascia.</li>
  <li style="margin-bottom: 10px;"><strong>Paint Blistering or Flaking:</strong> On painted timber fascias, bubbling paint signals that moisture is penetrating behind the board from gutter overflow.</li>
  <li style="margin-bottom: 10px;"><strong>Gaps Along the Soffit-Wall Junction:</strong> A visible sag or gap where the soffit meets external brickwork suggests supporting noggins have weakened or rotted.</li>
  <li style="margin-bottom: 10px;"><strong>Green Algae Carpets on Soffit Panels:</strong> Widespread green discoloration indicates poor roof ventilation or chronic moisture retention under the eaves.</li>
  <li style="margin-bottom: 10px;"><strong>Bird or Squirrel Activity:</strong> Chewed gaps or nesting materials protruding from the soffit corner signify structural timber degradation requiring immediate attention.</li>
</ul>

<p>Our companion guide on <a href="https://wowgutters.co.uk/blog/soffit-damage-west-midlands-homes-early-signs/" style="${link}">soffit damage in West Midlands homes</a> details how to catch these early warnings before internal ceilings are affected. Always follow the Health and Safety Executive's <a href="https://www.hse.gov.uk/work-at-height/" target="_blank" rel="noopener noreferrer" style="${link}">guidance on working at height</a> and avoid ladder risks.</p>

<figure style="margin: 32px 0;">
  <img src="${IMG_AFTER}" alt="Brilliant clean uPVC fascia and soffits after specialist wash in Birmingham" style="width: 100%; border-radius: 12px; border: 1px solid #e2e8f0;" loading="lazy" />
  <figcaption style="text-align: center; color: #64748b; font-size: 0.875rem; margin-top: 8px;">Fascia and soffit surfaces restored to spotless white condition without scaffolding or ladders.</figcaption>
</figure>

<h2 id="when-to-do-it" style="font-size: 1.5rem; font-weight: 800; color: #0f172a; margin-top: 40px;">When to Schedule Roofline Cleaning</h2>

<p>While gutter clearing timing is dictated by autumn leaf drop, fascia and soffit cleaning is largely non-seasonal. However, three occasions make particular sense:</p>

<ul style="padding-left: 20px; line-height: 1.9; color: #334155;">
  <li style="margin-bottom: 12px;"><strong>Alongside Your Annual Gutter Clean:</strong> Combining gutter clearing with fascia washing saves on dual callouts and ensures channels are empty before surfaces are cleaned.</li>
  <li style="margin-bottom: 12px;"><strong>Late Spring (April to June):</strong> Spring brings dry, sunny weather that highlights winter algae staining, making it a great time to refresh curb appeal before summer.</li>
  <li style="margin-bottom: 12px;"><strong>Before Selling Your Property:</strong> The roofline is one of the first features surveyors and prospective buyers notice from the driveway. Clean white fascias signal proactive home maintenance.</li>
</ul>

<h2 id="doorstep-warning" style="font-size: 1.5rem; font-weight: 800; color: #0f172a; margin-top: 40px;">Doorstep Caller Warnings</h2>

<p>Across Birmingham suburbs, rogue doorstep traders regularly knock on doors claiming fascias are "rotted through" or offering on-the-spot high-pressure jet washing. High-pressure pressure washers should <strong>never</strong> be aimed upward beneath eaves, as the water jet easily penetrates soffit vents, drenching loft insulation and ceilings.</p>

<p>Never agree to work on the spot from uninvited cold callers. Check consumer advice from <a href="https://www.citizensadvice.org.uk/" target="_blank" rel="noopener noreferrer" style="${link}">Citizens Advice</a> and <a href="https://www.ageuk.org.uk/" target="_blank" rel="noopener noreferrer" style="${link}">Age UK</a> on handling doorstep callers safely.</p>

<h2 id="questions-to-ask" style="font-size: 1.5rem; font-weight: 800; color: #0f172a; margin-top: 40px;">What to Ask Before You Book</h2>

<p>Ensure your chosen contractor satisfies these five essential standards:</p>

<ol style="padding-left: 20px; line-height: 1.9; color: #334155;">
  <li style="margin-bottom: 10px;"><strong>Do you clear the gutters and flow-test downpipes before washing the fascias?</strong></li>
  <li style="margin-bottom: 10px;"><strong>Do you work safely from ground level with high-reach poles, avoiding ladder damage to brackets?</strong></li>
  <li style="margin-bottom: 10px;"><strong>What happens if your inspection camera reveals soft timber or broken joint clips?</strong></li>
  <li style="margin-bottom: 10px;"><strong>Can you supply proof of current public liability insurance?</strong></li>
  <li style="margin-bottom: 10px;"><strong>Do you provide dated before-and-after photographs for property records?</strong></li>
</ol>

<p>You can verify WOW Gutters Ltd independently on verified trade platforms including <a href="https://www.fyple.co.uk/company/wow-gutters-ltd-texh084/" target="_blank" rel="noopener noreferrer" style="${link}">Fyple</a>, <a href="https://ratingsplus.co.uk/city/birmingham/gutter-cleaners/wow-gutters-ltd" target="_blank" rel="noopener noreferrer" style="${link}">RatingsPlus</a> and <a href="https://www.friday-ad.co.uk/business/-/wow-gutters-ltd/7124953" target="_blank" rel="noopener noreferrer" style="${link}">Friday-Ad</a>.</p>

${ctaBox}

<h2 id="faq" style="font-size: 1.5rem; font-weight: 800; color: #0f172a; margin-top: 40px;">FAQ: Fascia &amp; Soffit Cleaning</h2>

<div style="margin-top: 24px;">

  <details style="border: 1px solid #e2e8f0; border-radius: 8px; margin-bottom: 10px; overflow: hidden; background: #ffffff;">
    <summary style="cursor: pointer; padding: 18px 22px; font-size: 1rem; font-weight: 700; color: #0f172a; list-style: none; display: flex; align-items: center; justify-content: space-between; gap: 12px; user-select: none; background: #fff;">
      <span>What is the difference between fascia and soffit?</span>
      <span style="flex-shrink: 0; width: 24px; height: 24px; border-radius: 50%; background: #19C58B; color: #fff; display: flex; align-items: center; justify-content: center; font-size: 1.1rem; line-height: 1; font-weight: 400;">+</span>
    </summary>
    <div style="padding: 0 22px 18px; color: #475569; line-height: 1.75; border-top: 1px solid #f1f5f9;">
      <p style="margin: 16px 0 0;">The fascia is the vertical board facing outwards along the roof edge to which the gutter brackets are fixed. The soffit is the horizontal underside panel that connects the fascia to the brick wall beneath the eaves overhang.</p>
    </div>
  </details>

  <details style="border: 1px solid #e2e8f0; border-radius: 8px; margin-bottom: 10px; overflow: hidden; background: #ffffff;">
    <summary style="cursor: pointer; padding: 18px 22px; font-size: 1rem; font-weight: 700; color: #0f172a; list-style: none; display: flex; align-items: center; justify-content: space-between; gap: 12px; user-select: none; background: #fff;">
      <span>Why do uPVC fascias turn green?</span>
      <span style="flex-shrink: 0; width: 24px; height: 24px; border-radius: 50%; background: #19C58B; color: #fff; display: flex; align-items: center; justify-content: center; font-size: 1.1rem; line-height: 1; font-weight: 400;">+</span>
    </summary>
    <div style="padding: 0 22px 18px; color: #475569; line-height: 1.75; border-top: 1px solid #f1f5f9;">
      <p style="margin: 16px 0 0;">Green staining is caused by airborne algae and moss spores that thrive on damp, shaded plastic surfaces. It is frequently accelerated by blocked gutters overflowing dirty rainwater down the face of the board.</p>
    </div>
  </details>

  <details style="border: 1px solid #e2e8f0; border-radius: 8px; margin-bottom: 10px; overflow: hidden; background: #ffffff;">
    <summary style="cursor: pointer; padding: 18px 22px; font-size: 1rem; font-weight: 700; color: #0f172a; list-style: none; display: flex; align-items: center; justify-content: space-between; gap: 12px; user-select: none; background: #fff;">
      <span>Can cleaning repair flaking paint or soft timber?</span>
      <span style="flex-shrink: 0; width: 24px; height: 24px; border-radius: 50%; background: #19C58B; color: #fff; display: flex; align-items: center; justify-content: center; font-size: 1.1rem; line-height: 1; font-weight: 400;">+</span>
    </summary>
    <div style="padding: 0 22px 18px; color: #475569; line-height: 1.75; border-top: 1px solid #f1f5f9;">
      <p style="margin: 16px 0 0;">No. Cleaning removes grime and biological growth so timber condition can be accurately seen, but it cannot repair rot. Soft timber requires assessment and replacement by a carpenter prior to repainting.</p>
    </div>
  </details>

  <details style="border: 1px solid #e2e8f0; border-radius: 8px; margin-bottom: 10px; overflow: hidden; background: #ffffff;">
    <summary style="cursor: pointer; padding: 18px 22px; font-size: 1rem; font-weight: 700; color: #0f172a; list-style: none; display: flex; align-items: center; justify-content: space-between; gap: 12px; user-select: none; background: #fff;">
      <span>Why should gutters be cleared before cleaning fascias?</span>
      <span style="flex-shrink: 0; width: 24px; height: 24px; border-radius: 50%; background: #19C58B; color: #fff; display: flex; align-items: center; justify-content: center; font-size: 1.1rem; line-height: 1; font-weight: 400;">+</span>
    </summary>
    <div style="padding: 0 22px 18px; color: #475569; line-height: 1.75; border-top: 1px solid #f1f5f9;">
      <p style="margin: 16px 0 0;">If gutters remain blocked, the next rainfall causes dirty silt water to cascade over the lip, immediately re-streaking your clean boards. Clearing channels first ensures long-lasting visual results.</p>
    </div>
  </details>

  <details style="border: 1px solid #e2e8f0; border-radius: 8px; margin-bottom: 10px; overflow: hidden; background: #ffffff;">
    <summary style="cursor: pointer; padding: 18px 22px; font-size: 1rem; font-weight: 700; color: #0f172a; list-style: none; display: flex; align-items: center; justify-content: space-between; gap: 12px; user-select: none; background: #fff;">
      <span>Can all fascias and soffits be cleaned from the ground?</span>
      <span style="flex-shrink: 0; width: 24px; height: 24px; border-radius: 50%; background: #19C58B; color: #fff; display: flex; align-items: center; justify-content: center; font-size: 1.1rem; line-height: 1; font-weight: 400;">+</span>
    </summary>
    <div style="padding: 0 22px 18px; color: #475569; line-height: 1.75; border-top: 1px solid #f1f5f9;">
      <p style="margin: 16px 0 0;">Our telescopic systems reach up to four storeys from ground level. Reach depends on ground clearance, conservatories, narrow side passages, and boundary fences. We assess access during our quote process.</p>
    </div>
  </details>

  <details style="border: 1px solid #e2e8f0; border-radius: 8px; margin-bottom: 10px; overflow: hidden; background: #ffffff;">
    <summary style="cursor: pointer; padding: 18px 22px; font-size: 1rem; font-weight: 700; color: #0f172a; list-style: none; display: flex; align-items: center; justify-content: space-between; gap: 12px; user-select: none; background: #fff;">
      <span>What areas do you cover in Birmingham and the West Midlands?</span>
      <span style="flex-shrink: 0; width: 24px; height: 24px; border-radius: 50%; background: #19C58B; color: #fff; display: flex; align-items: center; justify-content: center; font-size: 1.1rem; line-height: 1; font-weight: 400;">+</span>
    </summary>
    <div style="padding: 0 22px 18px; color: #475569; line-height: 1.75; border-top: 1px solid #f1f5f9;">
      <p style="margin: 16px 0 0;">WOW Gutters Ltd provides fascia, soffit, and gutter cleaning across <a href="https://wowgutters.co.uk/gutter-cleaning-birmingham/" style="${link}">Birmingham</a>, <a href="https://wowgutters.co.uk/gutter-cleaning-solihull/" style="${link}">Solihull</a>, <a href="https://wowgutters.co.uk/gutter-cleaning-sutton-coldfield/" style="${link}">Sutton Coldfield</a>, <a href="https://wowgutters.co.uk/gutter-cleaning-wolverhampton/" style="${link}">Wolverhampton</a>, <a href="https://wowgutters.co.uk/gutter-cleaning-walsall/" style="${link}">Walsall</a>, <a href="https://wowgutters.co.uk/gutter-cleaning-dudley/" style="${link}">Dudley</a> and <a href="https://wowgutters.co.uk/gutter-cleaning-birmingham/" style="${link}">all West Midlands areas</a>.</p>
    </div>
  </details>

</div>

<h2 style="font-size: 1.4rem; font-weight: 800; color: #0f172a; margin-top: 40px;">Related Technical Guides &amp; Services</h2>
<ul style="padding-left: 20px; line-height: 1.9; color: #334155;">
  <li><a href="https://wowgutters.co.uk/blog/high-reach-gutter-vacuum/" style="${link}">High-Reach Gutter Vacuum Cleaning in Birmingham: How It Works and What It Can Reach</a></li>
  <li><a href="https://wowgutters.co.uk/blog/soffit-damage-west-midlands-homes-early-signs/" style="${link}">Soffit Damage in West Midlands Homes: Early Signs You Shouldn't Ignore</a></li>
  <li><a href="https://wowgutters.co.uk/blog/roofline-cleaning-birmingham/" style="${link}">Roofline Cleaning in Birmingham: Gutters, Fascias &amp; Soffits Explained</a></li>
  <li><a href="https://wowgutters.co.uk/blog/clogged-gutter-symptoms/" style="${link}">Clogged Gutter Symptoms: 9 Warning Signs Birmingham Homeowners Miss</a></li>
  <li><a href="https://wowgutters.co.uk/blog/gutter-maintenance-schedule/" style="${link}">Gutter Maintenance Schedule: A Month-by-Month Guide for Birmingham Homes</a></li>
  <li><a href="https://wowgutters.co.uk/fascia-soffit-cleaning/" style="${link}">Our Birmingham Fascia and Soffit Cleaning Services</a></li>
</ul>

<p style="margin-top: 32px; padding: 20px; background: #f8fafc; border-radius: 10px; color: #334155; line-height: 1.75;">WOW Gutters Ltd provides fully insured, ground-based gutter cleaning and camera inspection across Birmingham and the West Midlands, with before and after photographs on every job.<br/><br/>
📞 <a href="tel:07421433910" style="${link}">07421 433910</a> | 📋 <a href="https://wowgutters.co.uk/quote/" style="${link}">Request a quote</a> | 📧 <a href="mailto:support@wowgutters.co.uk" style="${link}">support@wowgutters.co.uk</a></p>
`,
};
