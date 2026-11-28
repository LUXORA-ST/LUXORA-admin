import type { Product } from '#/types/product'

export const mockProducts: Product[] = [
  {
    id: 'classic-leather-tote',
    name: 'Classic Leather Tote',
    description:
      'A clean-lined everyday tote in rich pebbled leather, finished with a spacious interior and softly structured handles.',
    salePrice: 35000,
    originalPrice: 45000,
    images: [
      {
        id: 'classic-leather-tote-1',
        url: '/products/classic-tote-1.webp',
        alt: 'Classic leather tote in a warm neutral tone',
      },
      {
        id: 'classic-leather-tote-2',
        url: '/products/classic-tote-2.webp',
        alt: 'Classic leather tote styled for everyday carry',
      },
    ],
    status: 'active',
    collectionId: 'everyday-collection',
    createdAt: '2026-11-18T09:20:00.000Z',
    updatedAt: '2026-11-18T09:20:00.000Z',
  },
  {
    id: 'everyday-shoulder-bag',
    name: 'Everyday Shoulder Bag',
    description:
      'An easy shoulder silhouette with a secure zip closure, polished hardware and just enough room for daily essentials.',
    salePrice: 28500,
    originalPrice: 36000,
    images: [
      {
        id: 'everyday-shoulder-bag-1',
        url: '/products/everyday-shoulder-1.webp',
        alt: 'Everyday shoulder bag with a refined silhouette',
      },
      {
        id: 'everyday-shoulder-bag-2',
        url: '/products/everyday-shoulder-2.webp',
        alt: 'Everyday shoulder bag detail',
      },
    ],
    status: 'active',
    collectionId: 'everyday-collection',
    createdAt: '2026-11-16T11:05:00.000Z',
    updatedAt: '2026-11-16T11:05:00.000Z',
  },
  {
    id: 'mini-crossbody-bag',
    name: 'Mini Crossbody Bag',
    description:
      'A compact crossbody designed for light days, with an adjustable strap and a softly rounded shape.',
    salePrice: 42000,
    originalPrice: 52000,
    images: [
      {
        id: 'mini-crossbody-bag-1',
        url: '/products/mini-crossbody-1.webp',
        alt: 'Mini crossbody bag in a neutral finish',
      },
      {
        id: 'mini-crossbody-bag-2',
        url: '/products/mini-crossbody-2.webp',
        alt: 'Mini crossbody bag with adjustable strap',
      },
    ],
    status: 'active',
    collectionId: 'everyday-collection',
    createdAt: '2026-11-12T14:40:00.000Z',
    updatedAt: '2026-11-12T14:40:00.000Z',
  },
  {
    id: 'structured-satchel',
    name: 'Structured Satchel',
    description:
      'A polished satchel with a defined shape, elegant top handle and detachable shoulder strap for versatile wear.',
    salePrice: 48000,
    originalPrice: 58000,
    images: [
      {
        id: 'structured-satchel-1',
        url: '/products/structured-satchel-1.webp',
        alt: 'Structured satchel with a top handle',
      },
      {
        id: 'structured-satchel-2',
        url: '/products/structured-satchel-2.webp',
        alt: 'Structured satchel in a rich finish',
      },
    ],
    status: 'active',
    collectionId: 'new-arrivals',
    createdAt: '2026-11-20T08:15:00.000Z',
    updatedAt: '2026-11-20T08:15:00.000Z',
  },
  {
    id: 'soft-hobo-bag',
    name: 'Soft Hobo Bag',
    description:
      'A relaxed hobo shape in supple leather, made for effortless days and elegant evenings alike.',
    salePrice: 39500,
    originalPrice: 47500,
    images: [
      {
        id: 'soft-hobo-bag-1',
        url: '/products/soft-hobo-1.webp',
        alt: 'Soft hobo bag with a relaxed silhouette',
      },
      {
        id: 'soft-hobo-bag-2',
        url: '/products/soft-hobo-2.webp',
        alt: 'Soft hobo bag with a curved profile',
      },
    ],
    status: 'active',
    collectionId: 'new-arrivals',
    createdAt: '2026-11-19T16:10:00.000Z',
    updatedAt: '2026-11-19T16:10:00.000Z',
  },
  {
    id: 'evening-clutch',
    name: 'Evening Clutch',
    description:
      'A refined clutch with a slim profile and subtle shine, designed to complete occasion dressing.',
    salePrice: 55000,
    originalPrice: 68000,
    images: [
      {
        id: 'evening-clutch-1',
        url: '/products/evening-clutch-1.webp',
        alt: 'Evening clutch with a sleek finish',
      },
      {
        id: 'evening-clutch-2',
        url: '/products/evening-clutch-2.webp',
        alt: 'Evening clutch styled for an occasion',
      },
    ],
    status: 'active',
    collectionId: 'elegance-redefined',
    createdAt: '2026-11-10T10:30:00.000Z',
    updatedAt: '2026-11-10T10:30:00.000Z',
  },
  {
    id: 'quilted-flap-bag',
    name: 'Quilted Flap Bag',
    description:
      'A timeless quilted flap bag with a polished chain strap and a softly structured front flap.',
    salePrice: 62500,
    originalPrice: 78000,
    images: [
      {
        id: 'quilted-flap-bag-1',
        url: '/products/quilted-flap-1.webp',
        alt: 'Quilted flap bag with chain strap',
      },
      {
        id: 'quilted-flap-bag-2',
        url: '/products/quilted-flap-2.webp',
        alt: 'Quilted flap bag detail',
      },
    ],
    status: 'active',
    collectionId: 'elegance-redefined',
    createdAt: '2026-11-08T12:00:00.000Z',
    updatedAt: '2026-11-08T12:00:00.000Z',
  },
  {
    id: 'woven-tote',
    name: 'Woven Tote',
    description:
      'An artisanal woven tote with an open, airy texture and generous interior for weekends and getaways.',
    salePrice: 72000,
    originalPrice: 85000,
    images: [
      {
        id: 'woven-tote-1',
        url: '/products/woven-tote-1.webp',
        alt: 'Woven tote bag with a textured finish',
      },
    ],
    status: 'active',
    collectionId: 'premium-picks',
    createdAt: '2026-11-05T09:45:00.000Z',
    updatedAt: '2026-11-05T09:45:00.000Z',
  },
  {
    id: 'bucket-bag',
    name: 'Signature Bucket Bag',
    description:
      'A modern bucket bag with a drawstring closure and structured base, balancing ease with quiet elegance.',
    salePrice: 45500,
    originalPrice: 56000,
    images: [
      {
        id: 'bucket-bag-1',
        url: '/products/bucket-bag-1.webp',
        alt: 'Signature bucket bag with drawstring closure',
      },
      {
        id: 'bucket-bag-2',
        url: '/products/bucket-bag-2.webp',
        alt: 'Signature bucket bag in a rich neutral tone',
      },
    ],
    status: 'inactive',
    collectionId: 'premium-picks',
    createdAt: '2026-10-28T13:25:00.000Z',
    updatedAt: '2026-10-28T13:25:00.000Z',
  },
  {
    id: 'crescent-shoulder-bag',
    name: 'Crescent Shoulder Bag',
    description:
      'A sculptural crescent silhouette with a soft drape and a compact interior for evenings out.',
    salePrice: 38500,
    originalPrice: 49000,
    images: [
      {
        id: 'crescent-shoulder-bag-1',
        url: '/products/soft-hobo-1.webp',
        alt: 'Crescent shoulder bag with a curved silhouette',
      },
    ],
    status: 'active',
    collectionId: 'new-arrivals',
    createdAt: '2026-11-21T07:30:00.000Z',
    updatedAt: '2026-11-21T07:30:00.000Z',
  },
  {
    id: 'leather-card-holder',
    name: 'Leather Card Holder',
    description:
      'A slim card holder in smooth leather with a secure snap closure and a considered everyday profile.',
    salePrice: 18500,
    originalPrice: 24000,
    images: [
      {
        id: 'leather-card-holder-1',
        url: '/products/mini-crossbody-2.webp',
        alt: 'Leather card holder in a compact finish',
      },
    ],
    status: 'inactive',
    collectionId: 'everyday-collection',
    createdAt: '2026-10-15T15:00:00.000Z',
    updatedAt: '2026-10-15T15:00:00.000Z',
  },
  {
    id: 'top-handle-mini-bag',
    name: 'Top Handle Mini Bag',
    description:
      'A petite top handle bag with polished hardware and a detachable strap for day-to-night wear.',
    salePrice: 51000,
    originalPrice: 64000,
    images: [
      {
        id: 'top-handle-mini-bag-1',
        url: '/products/structured-satchel-1.webp',
        alt: 'Top handle mini bag with polished hardware',
      },
    ],
    status: 'active',
    collectionId: 'elegance-redefined',
    createdAt: '2026-11-14T10:10:00.000Z',
    updatedAt: '2026-11-14T10:10:00.000Z',
  },
  {
    id: 'oversized-weekender',
    name: 'Oversized Weekender',
    description:
      'A generous weekender with a structured base and soft handles, designed for effortless travel.',
    salePrice: 98000,
    originalPrice: 120000,
    images: [
      {
        id: 'oversized-weekender-1',
        url: '/products/woven-tote-1.webp',
        alt: 'Oversized weekender with a textured finish',
      },
    ],
    status: 'active',
    collectionId: 'premium-picks',
    createdAt: '2026-11-02T11:20:00.000Z',
    updatedAt: '2026-11-02T11:20:00.000Z',
  },
  {
    id: 'chain-strap-pouch',
    name: 'Chain Strap Pouch',
    description:
      'A compact pouch with a delicate chain strap, made for elegant evenings and pared-back occasions.',
    salePrice: 33500,
    originalPrice: 42000,
    images: [
      {
        id: 'chain-strap-pouch-1',
        url: '/products/evening-clutch-2.webp',
        alt: 'Chain strap pouch with a refined finish',
      },
    ],
    status: 'active',
    collectionId: 'elegance-redefined',
    createdAt: '2026-11-22T06:40:00.000Z',
    updatedAt: '2026-11-22T06:40:00.000Z',
  },
  {
    id: 'braided-handle-bag',
    name: 'Braided Handle Bag',
    description:
      'A structured bag with a braided top handle and a softly rounded body for a modern finish.',
    salePrice: 67500,
    originalPrice: 82000,
    images: [
      {
        id: 'braided-handle-bag-1',
        url: '/products/bucket-bag-1.webp',
        alt: 'Braided handle bag with a structured body',
      },
    ],
    status: 'inactive',
    collectionId: 'premium-picks',
    createdAt: '2026-10-20T09:00:00.000Z',
    updatedAt: '2026-10-20T09:00:00.000Z',
  },
  {
    id: 'canvas-everyday-tote',
    name: 'Canvas Everyday Tote',
    description:
      'A lightweight canvas tote with leather trim and a roomy interior for easy everyday errands.',
    salePrice: 22500,
    originalPrice: 30000,
    images: [
      {
        id: 'canvas-everyday-tote-1',
        url: '/products/classic-tote-1.webp',
        alt: 'Canvas everyday tote with leather trim',
      },
    ],
    status: 'active',
    collectionId: 'everyday-collection',
    createdAt: '2026-11-17T08:05:00.000Z',
    updatedAt: '2026-11-17T08:05:00.000Z',
  },
]
