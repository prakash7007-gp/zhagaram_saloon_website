import { photo } from '../assets/images'

export const galleryCategories = ['All', 'Hair', 'Makeup', 'Bridal', 'Skin', 'Nails', 'Spa']

export const galleryItems = [
  {
    id: 'g01',
    category: 'Bridal',
    src: photo('photo-1617627143750-d86bc21e42bb', 900, 1125),
    alt: 'Bride in a red and gold ensemble with traditional jewellery',
    caption: 'A traditional bridal portrait in red and gold.',
  },
  {
    id: 'g02',
    category: 'Hair',
    src: photo('photo-1560066984-138dadb4c035', 900, 1125),
    alt: 'Hair stylist working on a client’s blow-dry',
    caption: 'A soft, face-framing finish at the hair chair.',
  },
  {
    id: 'g03',
    category: 'Makeup',
    src: photo('photo-1487412947147-5cebf100ffc2', 900, 1125),
    alt: 'Close-up of luminous evening makeup',
    caption: 'Skin first, then a softly defined eye.',
  },
  {
    id: 'g04',
    category: 'Skin',
    src: photo('photo-1570172619644-dfd03ed5d881', 900, 1125),
    alt: 'Facial treatment in progress with a calming mask',
    caption: 'The signature glow facial, in progress.',
  },
  {
    id: 'g05',
    category: 'Nails',
    src: photo('photo-1519014816548-bf5fe059798b', 900, 1125),
    alt: 'Manicured hands with a neutral polish',
    caption: 'A quiet, polished neutral for everyday.',
  },
  {
    id: 'g06',
    category: 'Bridal',
    src: photo('photo-1595959183082-7b570b7e08e2', 900, 1125),
    alt: 'Bride in a softly lit portrait with a veil',
    caption: 'An engagement morning, soft and luminous.',
  },
  {
    id: 'g07',
    category: 'Hair',
    src: photo('photo-1595476108010-b4d1f102b1b1', 900, 1125),
    alt: 'Rich, dimensional hair colour being applied',
    caption: 'Dimensional colour, mapped to the skin tone.',
  },
  {
    id: 'g08',
    category: 'Spa',
    src: photo('photo-1544161515-4ab6ce6db874', 900, 1125),
    alt: 'A calm spa room with warm lighting',
    caption: 'The body ritual room, before you arrive.',
  },
  {
    id: 'g09',
    category: 'Makeup',
    src: photo('photo-1524504388940-b1c1722653e1', 900, 1125),
    alt: 'Editorial beauty portrait with dewy skin',
    caption: 'An editorial finish for a special evening.',
  },
  {
    id: 'g10',
    category: 'Bridal',
    src: photo('photo-1583939003579-730e3918a45a', 900, 1125),
    alt: 'Traditional bridal styling and jewellery',
    caption: 'Drape, jewellery and a composed bridal finish.',
  },
  {
    id: 'g11',
    category: 'Nails',
    src: photo('photo-1604654894610-df63bc536371', 900, 1125),
    alt: 'Nail art detail in warm neutral tones',
    caption: 'A single gold line, drawn by hand.',
  },
  {
    id: 'g12',
    category: 'Hair',
    src: photo('photo-1516975080664-ed2fc6a32937', 900, 1125),
    alt: 'Glossy, healthy hair with soft waves',
    caption: 'Gloss, movement and a natural fall.',
  },
  {
    id: 'g13',
    category: 'Skin',
    src: photo('photo-1560750588-73207b1ef5b8', 900, 1125),
    alt: 'Relaxing facial massage in a spa setting',
    caption: 'A slow facial massage to close the ritual.',
  },
  {
    id: 'g14',
    category: 'Makeup',
    src: photo('photo-1594736797933-d0501ba2fe65', 900, 1125),
    alt: 'Makeup artist perfecting a soft occasion look',
    caption: 'The final check in the mirror.',
  },
  {
    id: 'g15',
    category: 'Spa',
    src: photo('photo-1540555700478-4be289fbecef', 900, 1125),
    alt: 'Warm spa detail with oils and soft towels',
    caption: 'Warm oils, pressed flowers, a quiet hour.',
  },
  {
    id: 'g16',
    category: 'Hair',
    src: photo('photo-1562322140-8baeececf3df', 900, 1125),
    alt: 'Salon styling with a round brush',
    caption: 'The finishing blow-dry.',
  },
  {
    id: 'g17',
    category: 'Nails',
    src: photo('photo-1632345031435-8727f6897d53', 900, 1125),
    alt: 'Minimal nail art on elegant hands',
    caption: 'Small details, entirely personal.',
  },
  {
    id: 'g18',
    category: 'Skin',
    src: photo('photo-1571875257727-256c39da42af', 900, 1125),
    alt: 'Skincare ritual with a hydrating mask',
    caption: 'Hydration, light and a little stillness.',
  },
]

export const instagramImages = [
  {
    id: 'i1',
    src: photo('photo-1617627143750-d86bc21e42bb', 700, 700),
    alt: 'Bridal portrait in red and gold',
  },
  {
    id: 'i2',
    src: photo('photo-1487412947147-5cebf100ffc2', 700, 700),
    alt: 'Evening makeup close-up',
  },
  {
    id: 'i3',
    src: photo('photo-1595476108010-b4d1f102b1b1', 700, 700),
    alt: 'Hair colour artistry',
  },
  {
    id: 'i4',
    src: photo('photo-1570172619644-dfd03ed5d881', 700, 700),
    alt: 'Facial ritual at the salon',
  },
  {
    id: 'i5',
    src: photo('photo-1604654894610-df63bc536371', 700, 700),
    alt: 'Minimal nail art details',
  },
  {
    id: 'i6',
    src: photo('photo-1595959183082-7b570b7e08e2', 700, 700),
    alt: 'Soft bridal beauty portrait',
  },
]

/**
 * Before / after data. The comparison component is fully configurable —
 * replace these with consented client transformations when available.
 */
export const transformations = [
  {
    id: 't1',
    title: 'The occasion finish',
    service: 'Hair styling & makeup',
    before: photo('photo-1508214751196-bcfd4ca60f91', 1200, 900),
    after: photo('photo-1524504388940-b1c1722653e1', 1200, 900),
    beforeAlt: 'Natural portrait before styling',
    afterAlt: 'Polished occasion portrait after styling',
    note: 'Illustrative portfolio imagery.',
  },
  {
    id: 't2',
    title: 'The bridal morning',
    service: 'Bridal makeup, hair & draping',
    before: photo('photo-1595959183082-7b570b7e08e2', 1200, 900),
    after: photo('photo-1617627143750-d86bc21e42bb', 1200, 900),
    beforeAlt: 'Soft daytime bridal portrait',
    afterAlt: 'Traditional bridal portrait after styling',
    note: 'Illustrative portfolio imagery.',
  },
]
