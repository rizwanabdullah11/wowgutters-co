/**
 * Real WOW Gutters job photos (supplied by the owner, Nov 2026) — files in /public/jobs/.
 *
 * Only describe what the photo actually shows. Do NOT add a town/street to a job unless the
 * owner has confirmed where it was — add `area` once known (it is shown in the caption + alt).
 */
export type RealJobPhoto = { src: string; alt: string; label: 'Before' | 'After' | 'Camera view' | 'During' | 'Before & after' };

export type RealGutterJob = {
  id: string;
  title: string;
  summary: string;
  area?: string;
  date?: string;
  /** 16:9 photos — shown full width instead of the portrait before/after grid. */
  landscape?: boolean;
  photos: RealJobPhoto[];
};

export const REAL_GUTTER_JOBS: RealGutterJob[] = [
  {
    id: 'leaves-silt-black-gutter',
    title: 'Leaves and silt cleared from a black uPVC gutter',
    summary:
      'The gutter under concrete roof tiles was packed with leaves, silt and cobwebs. After the clean the channel is empty and the outlet is clear, so rainwater can reach the downpipe again.',
    photos: [
      {
        src: '/jobs/gutter-cleaning-before-leaves-silt-black-gutter.webp',
        alt: 'Before gutter cleaning – leaves, silt and cobwebs packed in a black uPVC gutter',
        label: 'Before',
      },
      {
        src: '/jobs/gutter-cleaning-after-clear-black-gutter-outlet.webp',
        alt: 'After gutter cleaning – clear black uPVC gutter with the outlet open',
        label: 'After',
      },
    ],
  },
  {
    id: 'leaves-moss-blocked-gutter',
    title: 'Heavy leaf and moss blockage removed',
    summary:
      'Leaves, moss from the roof tiles and cobwebs had built up along the gutter run and around the bracket. Cleared back to a bare, clean gutter.',
    photos: [
      {
        src: '/jobs/gutter-cleaning-before-leaves-moss-blocked-gutter.webp',
        alt: 'Before gutter cleaning – gutter blocked with leaves and moss from the roof',
        label: 'Before',
      },
      {
        src: '/jobs/gutter-cleaning-after-clean-black-gutter.webp',
        alt: 'After gutter cleaning – clean black gutter run with no debris',
        label: 'After',
      },
    ],
  },
  {
    id: 'ground-based-camera',
    title: 'Cleaned from the ground with a camera on the pole',
    summary:
      'Our operative works from the ground with the vacuum unit on the patio — no ladder against the house. The pole camera shows silt in the gutter before it is removed, and the same camera is used to check the result.',
    date: '20 July 2026',
    photos: [
      {
        src: '/jobs/gutter-camera-inspection-silt-before-cleaning.webp',
        alt: 'Gutter camera view of silt in a gutter, with the gutter vacuum unit on the patio below',
        label: 'Camera view',
      },
      {
        src: '/jobs/ground-based-gutter-vacuum-camera-view.webp',
        alt: 'Pole camera view along a gutter while a WOW Gutters operative works from the ground',
        label: 'Camera view',
      },
    ],
  },
  {
    id: 'silt-white-gutter',
    title: 'Silt and cobwebs in a white uPVC gutter',
    summary:
      'Fine silt and cobwebs line the bottom of this white gutter — easy to miss from the ground, but enough to slow the water and feed moss. This is the kind of build-up our camera shows you before we clean.',
    photos: [
      {
        src: '/jobs/gutter-cleaning-before-silt-white-gutter.webp',
        alt: 'Before gutter cleaning – silt and cobwebs in a white uPVC gutter',
        label: 'Before',
      },
    ],
  },
];

/**
 * Real jobs tied to a town page (owner confirmed the location). Shown high on that town page
 * only, so the photos stay unique to one page.
 */
/*
 * Solihull (brief, Nov 29 2026): /gutter-cleaning-solihull/ shows a "Recent Gutter Cleaning in
 * Solihull" section as soon as a `solihull` key is added below. Use ONLY real jobs supplied by
 * the owner — put photos in /public/area-pages/solihull-page/ (WebP, under 150 KB, max 1200px
 * wide, descriptive names). Example shape (fill in real details, then uncomment inside the map):
 *
 *   solihull: [
 *     {
 *       id: 'solihull-knowle-b93-leaf-moss-gutter-<month>-<year>',
 *       title: '<what was cleared> on a Knowle B93 <house type>',
 *       summary: '<one or two sentences on what was found and cleared>',
 *       area: 'Knowle B93',
 *       date: '<day month year>',
 *       landscape: true,
 *       photos: [
 *         { src: '/area-pages/solihull-page/knowle-b93-gutter-cleaning-before-<what>.webp', alt: 'Before gutter cleaning – <what the photo shows>', label: 'Before' },
 *         { src: '/area-pages/solihull-page/knowle-b93-gutter-cleaning-after-clear-gutter.webp', alt: 'After gutter cleaning – <what the photo shows>', label: 'After' },
 *       ],
 *     },
 *     // + one each for Shirley and Dorridge (or other Solihull areas actually worked in)
 *   ],
 */
export const REAL_AREA_GUTTER_JOBS: Record<string, RealGutterJob[]> = {
  solihull: [
    {
      id: 'solihull-b91-moss-gutter-dec-2026',
      title: 'Moss and debris cleared from a Solihull B91 gutter',
      summary:
        'Moss from the concrete roof tiles and dark debris had built up along this black uPVC gutter run. We cleared the full length from ground level using our high-reach vacuum (unit visible beside the bins in the before shot) and checked the result with our pole camera: the after photo shows the channel clear and empty.',
      area: 'Solihull B91',
      date: '7 December 2026',
      landscape: true,
      photos: [
        {
          src: '/area-pages/solihull-page/solihull-gutter-cleaning-before-b91.jpeg',
          alt: 'Before gutter cleaning in Solihull B91 – black uPVC gutter packed with moss and debris below concrete roof tiles',
          label: 'Before',
        },
        {
          src: '/area-pages/solihull-page/solihull-gutter-cleaning-after-b91.jpeg',
          alt: 'After gutter cleaning in Solihull B91 – the same black gutter run completely cleared and empty',
          label: 'After',
        },
      ],
    },
  ],
  'selly-oak': [
    {
      id: 'selly-oak-b29-leaves-moss-gutter-dec-2026',
      title: 'Leaves and moss cleared from a Selly Oak B29 gutter',
      summary:
        'Autumn leaves, moss and dark debris had packed this black uPVC gutter run below concrete roof tiles. We cleared the full length from ground level using our high-reach vacuum and checked the result with our pole camera: the after photo shows the channel clear and draining. Before at 14:38, after at 14:45.',
      area: 'Selly Oak B29',
      date: '5 December 2026',
      landscape: true,
      photos: [
        {
          src: '/area-pages/selly-oak-page/selly-oak-gutter-cleaning-before-b29.jpeg',
          alt: 'Before gutter cleaning in Selly Oak B29 – black uPVC gutter packed with leaves and moss below concrete roof tiles',
          label: 'Before',
        },
        {
          src: '/area-pages/selly-oak-page/selly-oak-gutter-cleaning-after-b29.jpeg',
          alt: 'After gutter cleaning in Selly Oak B29 – the same black gutter run cleared and draining',
          label: 'After',
        },
      ],
    },
  ],
  bournville: [
    {
      id: 'bournville-b30-leaf-moss-gutter-dec-2026',
      title: 'Leaves and moss cleared from a Bournville B30 gutter',
      summary:
        'Autumn leaves and moss off the concrete roof tiles had packed this black uPVC gutter run along an extension roof. We cleared the full length from ground level using our high-reach vacuum (nozzle visible at the bottom of the before shot) and checked the result with our pole camera: the after photo shows the channel completely clear up to the lead flashing. Before at 13:30, after at 13:35.',
      area: 'Bournville B30',
      date: '1 December 2026',
      landscape: true,
      photos: [
        {
          src: '/area-pages/bournville-page/gutter-cleaning-bournville-b30-before.jpeg',
          alt: 'Before gutter cleaning in Bournville B30 – black uPVC gutter packed with autumn leaves and moss below concrete roof tiles',
          label: 'Before',
        },
        {
          src: '/area-pages/bournville-page/gutter-cleaning-bournville-b30-after.jpeg',
          alt: 'After gutter cleaning in Bournville B30 – the same black gutter run completely cleared up to the lead flashing',
          label: 'After',
        },
      ],
    },
  ],
  'kings-heath': [
    {
      id: 'kings-heath-b14-moss-packed-gutter-nov-2026',
      title: 'Moss-packed gutter cleared on a Kings Heath home',
      summary:
        'Moss growing between the concrete roof tiles had washed down and packed this black gutter solid with moss and soil. We cleared it from the ground with our vacuum and checked it with the pole camera: the after photo shows the same run empty and wet, with the water free to reach the downpipe. Before at 09:26, after at 09:52.',
      area: 'Kings Heath B14',
      date: '19 November 2026',
      landscape: true,
      photos: [
        {
          src: '/area-pages/kings-heath-page/kings-heath-b14-gutter-cleaning-before-moss-packed-gutter.webp',
          alt: 'Before gutter cleaning – black gutter packed with moss and soil below mossy concrete roof tiles',
          label: 'Before',
        },
        {
          src: '/area-pages/kings-heath-page/kings-heath-b14-gutter-cleaning-after-clear-gutter.webp',
          alt: 'After gutter cleaning – the same black gutter run cleared and empty',
          label: 'After',
        },
      ],
    },
  ],
  evesham: [
    {
      id: 'evesham-wr11-leaf-moss-gutter-nov-2026',
      title: 'Leaves, moss and sludge cleared from a WR11 gutter',
      summary:
        'Wet autumn leaves, clumps of moss off the concrete roof tiles and a layer of dark sludge had filled this gutter, with standing water on top. We cleared it from the ground using our high-reach vacuum pole, which you can see resting on the roof. The after photo shows the same run cleared along its length.',
      area: 'Evesham WR11',
      date: 'November 2026',
      photos: [
        {
          src: '/area-pages/evesham-page/evesham-wr11-gutter-cleaning-before-leaves-moss-blocked-gutter.webp',
          alt: 'Before gutter cleaning – gutter filled with wet leaves, moss and sludge below concrete roof tiles',
          label: 'Before',
        },
        {
          src: '/area-pages/evesham-page/evesham-wr11-gutter-cleaning-after-clear-gutter.webp',
          alt: 'After gutter cleaning – the same gutter run cleared, with the vacuum pole on the roof',
          label: 'After',
        },
      ],
    },
  ],
  rubery: [
    {
      id: 'rubery-rednal-b45-silt-moss-gutter-nov-2026',
      title: 'Silt and moss cleared from a B45 gutter',
      summary:
        'Dark silt and moss washed off the concrete interlocking roof tiles had settled along this white gutter, slowing the water before it could reach the downpipe. We cleared it from the ground with our vacuum and checked it with the pole camera: the after photo shows the same run clean and draining. Before at 11:50, after at 11:57.',
      area: 'Rubery & Rednal B45',
      date: '16 November 2026',
      landscape: true,
      photos: [
        {
          src: '/area-pages/rubery-rednal-page/rubery-rednal-b45-gutter-cleaning-before-silt-moss-gutter.webp',
          alt: 'Before gutter cleaning – silt and moss along a white gutter below concrete interlocking roof tiles',
          label: 'Before',
        },
        {
          src: '/area-pages/rubery-rednal-page/rubery-rednal-b45-gutter-cleaning-after-clear-gutter.webp',
          alt: 'After gutter cleaning – the same white gutter run cleared and draining',
          label: 'After',
        },
      ],
    },
  ],
  birmingham: [
    {
      id: 'birmingham-b9-leaf-blocked-gutter-nov-2026',
      title: 'Leaf-blocked gutter cleared on a B9 Birmingham home',
      summary:
        'Autumn leaves had packed this black gutter along its full length, with moss growing from the edge of the concrete roof tiles. We cleared it from the ground with our vacuum and checked it with the pole camera: the after photo shows the same run empty down to the downpipe outlet. Before at 12:07, after at 12:14.',
      area: 'Birmingham B9',
      date: '13 November 2026',
      landscape: true,
      photos: [
        {
          src: '/area-pages/birmingham-page/birmingham-b9-gutter-cleaning-before-leaves-blocked-gutter.webp',
          alt: 'Before gutter cleaning – black gutter packed with autumn leaves below concrete roof tiles',
          label: 'Before',
        },
        {
          src: '/area-pages/birmingham-page/birmingham-b9-gutter-cleaning-after-clear-gutter.webp',
          alt: 'After gutter cleaning – the same gutter run empty down to the downpipe outlet',
          label: 'After',
        },
      ],
    },
  ],
  walsall: [
    {
      id: 'walsall-moss-blocked-gutter-nov-2026',
      title: 'Moss-packed gutter cleared on a Walsall home',
      summary:
        'Thick moss from the concrete roof tiles had filled this gutter run, with leaves and silt underneath, so rainwater was sitting in the gutter instead of reaching the downpipe. We cleared it from the ground with our vacuum and checked it with the pole camera: the after photo shows the same run empty and draining. Before at 12:33, after at 12:46.',
      area: 'Walsall',
      date: '9 November 2026',
      landscape: true,
      photos: [
        {
          src: '/area-pages/walsall-page/walsall-gutter-cleaning-before-moss-blocked-gutter.webp',
          alt: 'Before gutter cleaning – gutter packed with moss and debris under concrete roof tiles',
          label: 'Before',
        },
        {
          src: '/area-pages/walsall-page/walsall-gutter-cleaning-after-clear-gutter.webp',
          alt: 'After gutter cleaning – the same gutter run cleared and draining',
          label: 'After',
        },
      ],
    },
  ],
  // Dec 10 2026: owner-supplied pole-camera photos; date and time are stamped on each photo.
  kingstanding: [
    {
      id: 'kingstanding-b44-leaf-blocked-gutter-dec-2026',
      title: 'Leaf-packed gutter cleared on a Kingstanding B44 home',
      summary:
        'The front gutter of this Kingstanding home was packed with wet leaves and debris along its full length, with moss growing on the concrete roof tiles above. We cleared it from the ground with our high-reach vacuum and checked it with the pole camera: the after photo shows the same run cleared back to the black gutter. Before at 10:50, after at 10:53.',
      area: 'Kingstanding B44',
      date: '7 December 2026',
      landscape: true,
      photos: [
        {
          src: '/area-pages/kingstanding-page/kingstanding-gutter-cleaning-before-b44.jpeg',
          alt: 'Before gutter cleaning in Kingstanding B44 – black gutter packed with wet leaves and debris below concrete roof tiles',
          label: 'Before',
        },
        {
          src: '/area-pages/kingstanding-page/kingstanding-gutter-cleaning-after-b44.jpeg',
          alt: 'After gutter cleaning in Kingstanding B44 – the same black gutter run cleared of leaves',
          label: 'After',
        },
      ],
    },
  ],
  oldbury: [
    {
      id: 'oldbury-b69-moss-blocked-gutter-dec-2026',
      title: 'Moss-filled gutter cleared on an Oldbury B69 home',
      summary:
        'This white uPVC gutter above a single-storey roof at the back of an Oldbury home was completely filled with thick moss and debris from the concrete roof tiles. We cleared the run from the ground with our high-reach vacuum and checked it with the pole camera: the after photo shows the channel emptied along its length.',
      area: 'Oldbury B69',
      date: '10 December 2026',
      landscape: true,
      photos: [
        {
          src: '/area-pages/oldbury-page/oldbury-gutter-cleaning-before-b69.jpeg',
          alt: 'Before gutter cleaning in Oldbury B69 – white uPVC gutter filled with thick moss above a single-storey roof',
          label: 'Before',
        },
        {
          src: '/area-pages/oldbury-page/oldbury-gutter-cleaning-after-b69.jpeg',
          alt: 'After gutter cleaning in Oldbury B69 – the same white gutter run cleared of moss',
          label: 'After',
        },
      ],
    },
  ],
  // Dec 15 2026: owner-supplied before/after photos (job date not given, so none is shown).
  redditch: [
    {
      id: 'redditch-b98-debris-blocked-gutter-dec-2026',
      title: 'Debris-filled gutter cleared on a Redditch B98 home',
      summary:
        'This white uPVC gutter beside a grey ribbed roof was packed with dark soil-like debris along its length. We cleared the run from the ground with our high-reach vacuum: the after photo shows the channel emptied, with only light staining left on the gutter surface.',
      area: 'Redditch B98',
      photos: [
        {
          src: '/area-pages/redditch-page/redditch-gutter-cleaning-before-B98.jpeg',
          alt: 'Before gutter cleaning in Redditch B98 – white uPVC gutter packed with dark debris beside a grey ribbed roof',
          label: 'Before',
        },
        {
          src: '/area-pages/redditch-page/redditch-gutter-cleaning-after-B98.jpeg',
          alt: 'After gutter cleaning in Redditch B98 – the same white gutter run cleared of debris',
          label: 'After',
        },
      ],
    },
  ],
  // Dec 12 2026: owner-supplied pole-camera photos; date and time are stamped on each photo.
  malvern: [
    {
      id: 'malvern-wr14-moss-debris-gutter-dec-2026',
      title: 'Dark debris cleared from a Malvern WR14 gutter',
      summary:
        'This white gutter above a lean-to roof at the back of a Malvern home was lined with dark, wet debris, with moss growing on the concrete roof tiles above. We cleared it from the ground with our high-reach vacuum and checked it with the pole camera: the after photo shows the white channel clear again. Before at 10:26, after at 10:28.',
      area: 'Malvern WR14',
      date: '12 December 2026',
      landscape: true,
      photos: [
        {
          src: '/area-pages/malvern-page/malvern-gutter-cleaning-before-wr14.jpeg',
          alt: 'Before gutter cleaning in Malvern WR14 – white gutter filled with dark debris below mossy concrete roof tiles',
          label: 'Before',
        },
        {
          src: '/area-pages/malvern-page/malvern-gutter-cleaning-after-wr14.jpeg',
          alt: 'After gutter cleaning in Malvern WR14 – the same white gutter run cleared, above a lean-to roof',
          label: 'After',
        },
      ],
    },
  ],
};

export function realGutterJobsFor(slug: string): RealGutterJob[] | undefined {
  return REAL_AREA_GUTTER_JOBS[slug];
}
