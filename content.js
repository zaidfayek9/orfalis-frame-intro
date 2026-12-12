/* ------------------------------------------------------------------
   CONTENT LAYER — the only place brand content lives.
   Swap this file to re-skin the whole site for another brand.
   Components, layout, motion and styles read from here; none of them
   hard-code a name, price, photo, phone number or link.
   Copy here matches the approved build exactly.
------------------------------------------------------------------- */
window.CONTENT = {
  brand: {
    name: 'Orfalis',
    tagline: 'Handcrafted ethereal jewelry by Eman Atef. Based in Egypt.',
    location: 'Handcrafted in Egypt',
    founded: '2017'
  },

  nav: [
    { label: 'Home', href: 'index.html', current: true },
    { label: 'Shop', href: 'shop.html' },
    { label: 'The Museum', href: 'museum.html' },
    { label: 'Our Story', href: 'story.html' },
    { label: 'Contact', href: 'contact.html' }
  ],

  social: { instagram: { label: 'Instagram', href: 'https://instagram.com/orfaliis' } },

  hero: {
    eyebrow: 'Handcrafted in Egypt',
    title: 'Where Stories Become Keepsakes.',
    lead: 'Discover handmade pieces inspired by moments, memories and timeless beauty.',
    ctas: [
      { label: 'Explore Collections', href: 'shop.html', variant: 'primary' },
      { label: 'Watch the Film', href: '#film', variant: 'secondary' }
    ],
    /* reorder these three lines to change which image opens the hero */
    /* real archive photos only (never generated) */
    slides: [
      { desktop: 'photos/hero-1-desktop.jpg', mobile: 'photos/hero-1-mobile.jpg', pos: '50% 50%',
        alt: 'A butterfly comb with pearl strands in her hair, in a sunlit forest' },
      { desktop: 'photos/hero-2-desktop.jpg', mobile: 'photos/hero-2-mobile.jpg', pos: '50% 50%',
        alt: 'Four butterfly rings on a hand against lace and white silk' },
      { desktop: 'photos/hero-3-desktop.jpg', mobile: 'photos/hero-3-mobile.jpg', pos: '50% 50%',
        alt: 'An opal butterfly necklace hanging over an old book in the grass' }
    ]
  },

  featured: {
    eyebrow: 'Featured',
    title: 'Pieces With a Story',
    pieces: [
      { label: 'Meadowlight', name: 'Aurora', price: '1,500 – 1,800 EGP', cta: 'View Aurora',
        href: 'product.html?p=aurora',
        image: 'photos/f-aurora.jpg', alt: 'Three Meadowlight butterfly necklaces on a tree trunk',
        line: 'A dreamy world of glowing wings.' },
      { label: 'The Emblem', name: 'The Emblem Locket', price: 'Price on request', cta: 'View The Emblem',
        href: 'product.html?p=emblem-locket',
        image: 'photos/f-emblem.jpg', alt: 'Emblem locket designs on monogram cards with wax seals',
        line: 'A letter on one face. A face you love on the other.' },
      { label: 'Victorian Lockets', name: 'The Victorian Locket', price: 'Price on request', cta: 'View the Locket',
        href: 'product.html?p=victorian-locket',
        image: 'photos/f-victorian.jpg', alt: 'Victorian locket necklaces worn over lace',
        line: 'The piece that started the studio, still keeping what matters close.' },
      { label: 'Orfalis Brides', name: 'Orfalis Brides', price: null, cta: 'View Bridal',
        href: 'product.html?p=brides-pearl-set',
        image: 'photos/f-brides.jpg', alt: 'Pearl pieces arranged on a stand before a mirror',
        line: 'Pieces made for the day you keep.' }
    ]
  },

  museum: {
    eyebrow: 'The Museum',
    title: 'The pieces introduce themselves.',
    lead: 'Three chapters for every piece: who it is, what it is made of, where it came from, and how to take it home.',
    cta: 'Discover My Story',
    exhibits: [
      { name: 'The Emblem', href: 'product.html?p=emblem-locket', image: 'photos/m-emblem.jpg', tone: 'light',
        alt: 'The Emblem pendant, engraved with a monogram',
        meta: 'Silver, gold plate, hand engraving',
        line: 'I keep a letter on one face, and a face you love on the other.' },
      { name: 'Aurora', href: 'product.html?p=aurora', image: 'photos/m-aurora.jpg',
        alt: 'A Meadowlight butterfly pendant resting on fabric',
        meta: 'Glass wing, crystal tassel, beaded chain',
        line: 'I come from Meadowlight, where the wings glow.' },
      { name: 'The Victorian Locket', href: 'product.html?p=victorian-locket', image: 'photos/m-victorian.jpg',
        alt: 'Victorian lockets with painted portraits, on an old letter',
        meta: 'Hand-painted portrait, antique setting',
        line: 'I have been keeping small things close since 2017.' }
    ]
  },

  instagram: {
    eyebrow: 'Instagram',
    title: 'Follow the Studio',
    body: 'New work, process and pieces first on @orfaliis.',
    cta: { label: 'Open Instagram', href: 'https://instagram.com/orfaliis' },
    items: [
      { src: 'photos/ig1.jpg', alt: 'Meadowlight butterfly pendant on green gingham' },
      { src: 'photos/ig2.jpg', alt: 'Gold sun earrings on a plate before a painted landscape' },
      { src: 'photos/ig3.jpg', alt: 'Lockets with coloured stones on old letters' },
      { src: 'photos/ig4.jpg', alt: 'A round gold pendant on a floral plate' },
      { src: 'photos/ig5.jpg', alt: 'Gold sunburst earrings in daylight' },
      { src: 'photos/ig6.jpg', alt: 'Green butterfly earrings held in the hand, outdoors' }
    ]
  },

  gifting: {
    eyebrow: 'Gifting',
    title: 'The Art of Gifting',
    body: 'Every piece leaves the studio in a box, wrapped in tissue, with a printed card.',
    cta: { label: 'Ask About Gifting', href: 'contact.html#help' },
    image: 'photos/gift.jpg',
    alt: 'An Emblem locket in a navy box with letters and a wax seal'
  },

  reviews: {
    eyebrow: 'Reviews',
    title: 'In Their Words',
    empty: 'Reviews are being collected.'
  },

  footer: {
    brand: 'Handcrafted ethereal jewelry by Eman Atef. Based in Egypt.',
    columns: [
      { title: 'Explore', links: [
        { label: 'Home', href: 'index.html' }, { label: 'Shop', href: 'shop.html' },
        { label: 'The Museum', href: 'museum.html' }, { label: 'Our Story', href: 'story.html' }, { label: 'Contact', href: 'contact.html' } ] },
      { title: 'Help', links: [
        { label: 'How to Order', href: 'contact.html#ordering' }, { label: 'Shipping', href: 'contact.html#shipping' },
        { label: 'Custom Orders', href: 'contact.html#custom' }, { label: 'Payment & Returns', href: 'contact.html#payment' } ] },
      { title: 'Contact', links: [
        { label: 'Instagram', href: 'https://instagram.com/orfaliis' }, { label: 'Ask the studio', href: 'contact.html' } ] }
    ],
    legal: [ { label: 'Privacy Policy', href: 'privacy.html' }, { label: 'Terms & Conditions', href: 'terms.html' } ],
    copyright: '© 2026 Orfalis. All rights reserved.'
  }
};

/* ============ Video band (mid page) ============
   Wide 8:3 band, not the hero. Plays only while on screen, pauses when it
   leaves, drops the media when far away. Two sources so the desktop cut
   (1920x720 landscape) and the mobile cut can differ. src stays null until the
   files arrive: the band shows the poster until the film is ready. */
window.CONTENT.video = {
  title: 'Nine years, one studio, every piece made by hand.',
  poster: 'photos/video-poster.jpg',
  posterAlt: 'A woman in white releasing butterflies in a garden',
  desktop: 'video/film-desktop.mp4',
  mobile: 'video/film.mp4',
  posterWide: 'photos/video-poster-desktop.jpg',
  labels: { play: 'Play video', pause: 'Pause video', mute: 'Mute video', unmute: 'Unmute video' }
};

/* ============ Shop page ============ */
window.CONTENT.shop = {
  eyebrow: 'Shop',
  title: 'The Shop',
  intro: 'Explore the collections.',
  cardCta: 'Explore Collection',
  cardCtaSoon: 'Collection page coming soon',
  craftLine: 'Every piece is made by hand in the studio.',
  backToShop: 'Back to the Shop',
  collections: [
    /* slug is the collection page; a collection with no piece has none and renders as a plain card */
    { slug: 'meadowlight', name: 'Meadowlight', line: 'A dreamy world of glowing wings.',
      description: 'Butterfly pieces in brass, Chinese gold and resin, in Pink, Green and Blue. Designs and colours can be mixed and matched.',
      image: 'photos/f-aurora.jpg', alt: 'Three Meadowlight butterfly necklaces on a tree trunk', href: 'collection-meadowlight.html' },
    { slug: 'emblem', name: 'The Emblem', line: 'A letter, a face, a keepsake.',
      description: 'A custom locket: a decorative letter you choose on one face, and a portrait on the other. Antique brass, gold and silver.',
      image: 'photos/f-emblem.jpg', alt: 'Emblem locket designs on monogram cards with wax seals', href: 'collection-emblem.html' },
    { slug: 'victorian-lockets', name: 'Victorian Lockets', line: 'The pieces that started the studio.',
      description: 'Portrait lockets in the versions the studio has published: shell pearls, gold with black and white, and the olive branch.',
      image: 'photos/f-victorian.jpg', alt: 'Victorian locket necklaces worn over lace', href: 'collection-victorian-lockets.html' },
    { slug: 'marigold', name: 'Marigold', line: 'Gilded pearls, delicate florals and a touch of old-world charm.',
      description: '', image: 'photos/ig4.jpg', alt: 'A round gold pendant on a floral plate', href: null },
    { slug: 'safiya', name: 'Safiya', line: 'Pearls for long summer evenings.',
      description: '', image: 'photos/ig2.jpg', alt: 'Gold sun earrings on a plate before a painted landscape', href: null },
    { slug: 'brides', name: 'Orfalis Brides', line: 'Made for the day you keep.',
      description: 'Bridal pieces. The pieces, materials and details are confirmed with the studio.',
      image: 'photos/f-brides.jpg', alt: 'Pearl pieces arranged on a stand before a mirror', href: 'collection-brides.html' }
  ]
};

/* ============ Pieces ============
   One entry per piece that has its own page: product.html?p=<slug>.
   Only confirmed facts go in here (Orfalis_Product_Facts_6_Collections,
   11 Dec 2026). Anything unconfirmed stays out of the specs and shows as
   "Price on request" or in the quiet line. */
window.CONTENT.pieces = [
  {
    slug: 'emblem-locket',
    collection: 'The Emblem', collectionSlug: 'emblem',
    name: 'The Emblem Locket',
    price: 'Price on request', priceNote: '', availability: '',
    story: 'A custom locket: a decorative letter you choose on one face, and a portrait on the other.',
    image: 'photos/f-emblem.jpg',
    alt: 'Emblem locket designs on monogram cards with wax seals',
    gallery: [
      { src: 'photos/m-emblem.jpg', alt: 'The Emblem pendant, engraved with a monogram' },
      { src: 'photos/f-emblem.jpg', alt: 'Emblem locket designs on monogram cards with wax seals' },
      { src: 'photos/gift.jpg', alt: 'An Emblem locket in a navy box with letters and a wax seal' }
    ],
    specs: [
      { label: 'Material', value: 'Antique brass, gold, silver' },
      { label: 'Finish', value: 'The three materials are the finish options.' },
      { label: 'Type', value: 'Locket' },
      { label: 'Shipping & Returns', value: 'Shipping is quoted before dispatch.' }
    ],
    quietNote: 'Size, production time and care are confirmed with the studio before ordering.',
    notices: ['Made by hand in Egypt.']
  },
  {
    slug: 'aurora',
    collection: 'Meadowlight', collectionSlug: 'meadowlight',
    name: 'Aurora',
    price: '1,500 – 1,800 EGP', priceNote: 'Pink 1,500 · Green 1,550 · Blue 1,800 EGP.', availability: '',
    story: 'A Meadowlight butterfly piece. The designs and the colours can be mixed and matched.',
    image: 'photos/f-aurora.jpg',
    alt: 'Three Meadowlight butterfly necklaces on a tree trunk',
    gallery: [
      { src: 'photos/f-aurora.jpg', alt: 'Three Meadowlight butterfly necklaces on a tree trunk' },
      { src: 'photos/m-aurora.jpg', alt: 'A Meadowlight butterfly pendant resting on fabric' }
    ],
    specs: [
      { label: 'Material', value: 'Brass, Chinese gold, resin' },
      { label: 'Finish', value: 'Chinese gold' },
      { label: 'Colours', value: 'Pink, Green, Blue' },
      { label: 'Shipping & Returns', value: 'Shipping is quoted before dispatch.' }
    ],
    quietNote: 'Size, production time and care are confirmed with the studio before ordering.',
    notices: ['Made by hand in Egypt.', 'Every butterfly differs in colour by up to 10%, so each piece is unique.']
  },
  {
    slug: 'victorian-locket',
    collection: 'Victorian Lockets', collectionSlug: 'victorian-lockets',
    name: 'The Victorian Locket',
    price: 'Price on request', priceNote: '', availability: '',
    story: 'A portrait locket, in the versions the studio has published: shell pearls, gold with black and white, and the olive branch.',
    image: 'photos/f-victorian.jpg',
    alt: 'Victorian locket necklaces worn over lace',
    gallery: [
      { src: 'photos/f-victorian.jpg', alt: 'Victorian locket necklaces worn over lace' },
      { src: 'photos/m-victorian.jpg', alt: 'Victorian lockets with painted portraits, on an old letter' }
    ],
    specs: [
      { label: 'Type', value: 'Portrait locket necklace' },
      { label: 'Versions', value: 'Shell pearls · gold, black and white · olive branch' },
      { label: 'Shipping & Returns', value: 'Shipping is quoted before dispatch.' }
    ],
    quietNote: 'Material, size, production time and care are confirmed with the studio before ordering.',
    notices: ['Made by hand in Egypt.']
  },
  {
    slug: 'brides-pearl-set',
    collection: 'Orfalis Brides', collectionSlug: 'brides',
    name: 'Brides Pearl Set',
    price: 'Price on request', priceNote: '', availability: '',
    story: 'A bridal set from the Orfalis Brides collection.',
    image: 'photos/f-brides.jpg',
    alt: 'Pearl pieces arranged on a stand before a mirror',
    gallery: [
      { src: 'photos/f-brides.jpg', alt: 'Pearl pieces arranged on a stand before a mirror' }
    ],
    specs: [
      { label: 'Shipping & Returns', value: 'Shipping is quoted before dispatch.' }
    ],
    quietNote: 'Material, size, pieces, production time and care are confirmed with the studio before ordering.',
    notices: ['Made by hand in Egypt.']
  }
];

/* shared product-page copy */
window.CONTENT.pdp = {
  ctaPrimary: 'Order on Instagram',
  ctaPrimaryHref: 'https://instagram.com/orfaliis',
  ctaNote: "Orders are placed in the studio's Instagram direct messages. WhatsApp is not available yet.",
  ctaSecondary: 'Discover the Story',
  relatedTitle: 'You May Also Like',
  quietLabel: 'Confirmed with the studio'
};
