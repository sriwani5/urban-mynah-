// Urban Mynah — Product Catalog & Data Models
// Clean, simple, and human-friendly TypeScript code for placement and production

export type CategoryType = 
  | 'WALL HANGING'
  | 'CANVAS PAINTING'
  | 'ACCESORIES'
  | 'BOOKMARKS'
  | 'MISCELLANEOUS';

export type BadgeType = 'Bestseller' | 'Latest release' | 'Most liked' | null;

// Product interface defining properties of handcrafted items
export interface Product {
  id: string;
  name: string;
  subtitle?: string;
  price: number;
  rating: number;
  reviewsCount: number;
  tag: BadgeType;
  category: CategoryType;
  description: string;
  image: string;
  gallery: string[];
  dimensions: string;
  materials: string;
  inStock: boolean;
}

// Shopping cart item
export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize?: string;
  customNote?: string;
}

// Sorting options
export type SortOption = 
  | 'DEFAULT'
  | 'PRICE_LOW_HIGH'
  | 'PRICE_HIGH_LOW'
  | 'RATING'
  | 'NAME_A_Z';

// Filter state options
export interface FilterOptions {
  category: CategoryType | 'ALL';
  minPrice: number;
  maxPrice: number;
  inStockOnly: boolean;
  selectedBadge: BadgeType | 'ALL';
}

// Navigation categories
export const CATEGORIES: CategoryType[] = [
  'WALL HANGING',
  'CANVAS PAINTING',
  'ACCESORIES',
  'BOOKMARKS',
  'MISCELLANEOUS'
];

// Product catalog populated with client photographs
export const CANVA_PRODUCTS: Product[] = [
  // ================= WALL HANGINGS =================
  {
    id: 'wh-1',
    name: 'HOUSE SHAPED WALL HANGING',
    subtitle: 'Woven Geometric Sacred Dreamcatcher with Aventurine Stone',
    price: 800,
    rating: 4.9,
    reviewsCount: 38,
    tag: 'Bestseller',
    category: 'WALL HANGING',
    description: 'A handmade house-shaped wall hanging with a woven dreamcatcher center, painted dotted branches, and green aventurine & citrine crystal pendant.',
    image: '/assets/products/house_dreamcatcher_dimensions.jpg',
    gallery: [
      '/assets/products/house_dreamcatcher_dimensions.jpg',
      '/assets/products/house_dreamcatcher_studio.jpg',
      '/assets/products/house_dreamcatcher_lifestyle.jpg',
      '/assets/products/house_dreamcatcher_detail_web.jpg',
      '/assets/products/house_dreamcatcher_detail_crystal.jpg',
      '/assets/canva/hero_wall_hanging.jpg'
    ],
    dimensions: 'LENGTH-25CM / WIDTH-17CM',
    materials: 'Natural wood twigs with hand-painted white dots, hand-woven cotton macrame, raw aventurine green healing stones, amber crystal point, jute thread.',
    inStock: true
  },
  {
    id: 'wh-2',
    name: 'BOOKSHELF WALL HANGING',
    subtitle: 'Entwined Vine Ring with Miniature Open Tome & Amethyst Crystal Orbs',
    price: 1200,
    rating: 4.9,
    reviewsCount: 52,
    tag: 'Latest release',
    category: 'WALL HANGING',
    description: 'A handcrafted purple wall hanging with miniature books, flower details, tiny bottles, and decorative beads.',
    image: '/assets/canva/wall_hanging_window.jpg',
    gallery: [
      '/assets/canva/wall_hanging_window.jpg',
      '/assets/canva/detail_bookshelf_window.jpg',
      '/assets/canva/hero_window_hanging.jpg'
    ],
    dimensions: 'LENGTH-40CM / WIDTH-30CM',
    materials: 'cardboard canvas, marble black stones, miniature golden vase, miniature glass bottles, purple crystal drops, anti tarnish silver chains, handmade miniature books, original dried flowers, purple craft flowers, glass christmas balls.',
    inStock: true
  },
  {
    id: 'wh-3',
    name: 'TRIANGULAR SHAPED WALL HANGING',
    subtitle: 'Rustic Sacred Triangle with Earthy Beads & Macrame Tassels',
    price: 1000,
    rating: 4.9,
    reviewsCount: 29,
    tag: 'Most liked',
    category: 'WALL HANGING',
    description: 'A handmade triangular wall hanging with woven web center, red jasper crystal pendant, painted wooden charms, green aventurine beads, and cotton tassels.',
    image: '/assets/products/triangle_dreamcatcher_dimensions.jpg',
    gallery: [
      '/assets/products/triangle_dreamcatcher_dimensions.jpg',
      '/assets/products/triangle_dreamcatcher_studio.jpg',
      '/assets/products/triangle_dreamcatcher_lifestyle.jpg',
      '/assets/products/triangle_dreamcatcher_detail_web.jpg',
      '/assets/products/triangle_dreamcatcher_detail_charms.jpg',
      '/assets/products/triangle_dreamcatcher_detail_tassels.jpg'
    ],
    dimensions: 'LENGTH-40CM / WIDTH-30CM',
    materials: 'Hand-harvested wooden branches with dot art, red jasper crystal pendant, green aventurine & wooden beads, hand-painted wooden charms, organic cotton tassels.',
    inStock: true
  },
  {
    id: 'wh-4',
    name: 'LEAF SHAPED SACRED DREAMCATCHER',
    subtitle: 'Grand Botanical Leaf Weave with Natural Raw Aventurine & Macrame Feathers',
    price: 1400,
    rating: 4.9,
    reviewsCount: 46,
    tag: 'Bestseller',
    category: 'WALL HANGING',
    description: 'Handcrafted leaf-shaped dreamcatcher with intricate organic spiderweb weaving, raw green aventurine and quartz healing crystals, and delicate macrame feather tassels.',
    image: '/assets/products/leaf_dreamcatcher_studio.jpg',
    gallery: [
      '/assets/products/leaf_dreamcatcher_studio.jpg',
      '/assets/products/leaf_dreamcatcher_tree.jpg',
      '/assets/products/leaf_dreamcatcher_detail1.jpg',
      '/assets/products/leaf_dreamcatcher_detail2.jpg',
      '/assets/products/leaf_dreamcatcher_detail3.jpg'
    ],
    dimensions: 'LENGTH-80CM / WIDTH-50CM',
    materials: 'Natural bent branch frame, hand-spun organic cotton twine, raw green aventurine crystal drops, natural wood beads, macrame cotton leaves.',
    inStock: true
  },
  {
    id: 'wh-5',
    name: 'LADDER GRID DREAMCATCHER HANGING',
    subtitle: 'Geometric Branch Grid with Amber Crystal Drops & Macrame Leaves',
    price: 950,
    rating: 4.9,
    reviewsCount: 34,
    tag: 'Latest release',
    category: 'WALL HANGING',
    description: 'Handcrafted rustic branch grid wall hanging with centered woven web, polished amber crystal spheres, aventurine beads, and three macrame feather drops.',
    image: '/assets/products/ladder_dreamcatcher_dimensions.jpg',
    gallery: [
      '/assets/products/ladder_dreamcatcher_dimensions.jpg',
      '/assets/products/ladder_dreamcatcher_outdoor.jpg',
      '/assets/products/ladder_dreamcatcher_studio.jpg',
      '/assets/products/ladder_dreamcatcher_detail.jpg'
    ],
    dimensions: 'LENGTH-30CM / WIDTH-30CM',
    materials: 'Hand-tied tree branches, natural cotton twine, amber crystal glass drops, aventurine beads, hand-brushed macrame feathers.',
    inStock: true
  },
  {
    id: 'wh-6',
    name: 'CRESCENT MOON CRYSTAL DREAMCATCHER',
    subtitle: 'Crescent Branch Frame with Rose Quartz Point & Healing Stone Drops',
    price: 750,
    rating: 4.9,
    reviewsCount: 41,
    tag: 'Bestseller',
    category: 'WALL HANGING',
    description: 'Handcrafted crescent moon branch dreamcatcher adorned with a raw hexagonal rose quartz crystal point, natural green aventurine beads, and delicate quartz chip cascades.',
    image: '/assets/products/crescent_moon_dimensions.jpg',
    gallery: [
      '/assets/products/crescent_moon_dimensions.jpg',
      '/assets/products/crescent_moon_grass_hand.jpg',
      '/assets/products/crescent_moon_detail_web.jpg',
      '/assets/products/crescent_moon_detail_beads.jpg'
    ],
    dimensions: 'LENGTH-20CM / WIDTH-10CM',
    materials: 'Natural curved tree branch, raw rose quartz crystal point, green aventurine healing stones, clear quartz chips, cotton dreamcatcher webbing.',
    inStock: true
  },
  {
    id: 'wh-7',
    name: 'STORYBOOK VINE WREATH HANGING',
    subtitle: 'Entwined Natural Willow Wreath with Aged Open Book Tome',
    price: 950,
    rating: 4.9,
    reviewsCount: 44,
    tag: 'Most liked',
    category: 'WALL HANGING',
    description: 'A handcrafted circular vine wreath framing an open miniature book with delicate purple organza flowers, pearl centers, dried baby\'s breath, butterfly brass chains, and crystal orbs.',
    image: '/assets/products/wreath_storybook_full.jpg',
    gallery: [
      '/assets/products/wreath_storybook_full.jpg',
      '/assets/products/wreath_storybook_collage.jpg'
    ],
    dimensions: 'DIAMETER-32CM',
    materials: 'Natural willow wreath, miniature bound manuscript tome, purple organza blossoms with faux pearls, dried baby\'s breath, brass butterfly chains, purple crystal glass orbs.',
    inStock: true
  },

  // ================= CANVAS PAINTING =================
  {
    id: 'cp-1',
    name: 'ITACHI-INSPIRED PAINTING',
    subtitle: 'Hand-Painted Anime Miniature Canvas on Wooden Display Easel',
    price: 300,
    rating: 4.9,
    reviewsCount: 64,
    tag: 'Bestseller',
    category: 'CANVAS PAINTING',
    description: 'A detailed portrait capturing the mysterious aura and intensity of Itachi Uchiha.',
    image: '/assets/products/canvas_itachi.jpg',
    gallery: [
      '/assets/products/canvas_itachi.jpg'
    ],
    dimensions: '15CM X 15CM (MINI EASEL INCLUDED)',
    materials: 'Acrylic pigments on stretched artist canvas, solid pine mini easel, protective UV clear varnish.',
    inStock: true
  },
  {
    id: 'cp-2',
    name: 'GOKU-INSPIRED PAINTING',
    subtitle: 'High-Impact Dragon Ball Anime Painting on Mini Wooden Easel',
    price: 300,
    rating: 4.9,
    reviewsCount: 47,
    tag: 'Latest release',
    category: 'CANVAS PAINTING',
    description: 'A bold anime-inspired portrait capturing Goku\'s fierce determination and powerful presence.',
    image: '/assets/products/canvas_goku.jpg',
    gallery: [
      '/assets/products/canvas_goku.jpg'
    ],
    dimensions: '15CM X 15CM (MINI EASEL INCLUDED)',
    materials: 'Rich acrylic paints, gallery-wrapped cotton canvas, natural pine display stand, protective matte coat.',
    inStock: true
  },
  {
    id: 'cp-3',
    name: 'KAKASHI-INSPIRED PAINTING',
    subtitle: 'Hand-Painted Sharingan Eye Anime Canvas on Wooden Display Easel',
    price: 300,
    rating: 4.9,
    reviewsCount: 58,
    tag: 'Bestseller',
    category: 'CANVAS PAINTING',
    description: 'A detailed acrylic portrait of Kakashi Hatake with active Sharingan eye and Leaf Village headband, displayed on a wooden mini easel.',
    image: '/assets/products/canvas_kakashi.jpg',
    gallery: [
      '/assets/products/canvas_kakashi.jpg'
    ],
    dimensions: '15CM X 15CM (MINI EASEL INCLUDED)',
    materials: 'Artist grade acrylics, cotton canvas panel, natural pine mini display easel, clear sealing coat.',
    inStock: true
  },
  {
    id: 'cp-4',
    name: 'NARUTO & KURAMA PAINTING',
    subtitle: 'Split Portrait Nine-Tails Fox & Naruto on Wooden Mini Easel',
    price: 320,
    rating: 4.9,
    reviewsCount: 49,
    tag: 'Most liked',
    category: 'CANVAS PAINTING',
    description: 'A striking split-portrait acrylic painting capturing Naruto Uzumaki and the Nine-Tails Fox Kurama side by side.',
    image: '/assets/products/canvas_naruto_kurama.jpg',
    gallery: [
      '/assets/products/canvas_naruto_kurama.jpg'
    ],
    dimensions: '15CM X 15CM (MINI EASEL INCLUDED)',
    materials: 'Hand-painted acrylic on archival canvas board, signed by artist Arirani, solid pine mini easel.',
    inStock: true
  },
  {
    id: 'cp-5',
    name: 'BONDS & MEMORIES PAINTING',
    subtitle: 'Heartwarming "Living Means Having Bonds" Illustrated Artwork',
    price: 310,
    rating: 4.9,
    reviewsCount: 35,
    tag: 'Bestseller',
    category: 'CANVAS PAINTING',
    description: 'A heartwarming artwork celebrating the beauty of human connections and meaningful relationships.',
    image: '/assets/products/canvas_bonds.jpg',
    gallery: [
      '/assets/products/canvas_bonds.jpg'
    ],
    dimensions: '15CM X 15CM (MINI EASEL INCLUDED)',
    materials: 'Fine acrylics, archival canvas board, hand-lettered golden typography, wooden easel.',
    inStock: true
  },

  // ================= BOOKMARKS =================
  {
    id: 'bm-1',
    name: 'GOJO SATORU ARTISAN BOOKMARK',
    subtitle: 'Illustrated Anime Bookmark with Handcrafted Silk Thread Tassel',
    price: 300,
    rating: 4.9,
    reviewsCount: 84,
    tag: 'Bestseller',
    category: 'BOOKMARKS',
    description: 'A detailed anime art portrait bookmark with a handcrafted silk thread tassel, photographed on a classic dusty rose hardcover book.',
    image: '/assets/products/bookmark_gojo_anime.jpg',
    gallery: [
      '/assets/products/bookmark_gojo_anime.jpg'
    ],
    dimensions: '14CM X 4.5CM',
    materials: 'Heavyweight archival textured art paper, water-resistant matte finish, cream silk thread tassel.',
    inStock: true
  },
  {
    id: 'bm-2',
    name: 'GIYU TOMIOKA DEMON SLAYER BOOKMARK',
    subtitle: 'Water Hashira Illustrated Anime Bookmark with Silk Thread Tassel',
    price: 300,
    rating: 4.9,
    reviewsCount: 67,
    tag: 'Latest release',
    category: 'BOOKMARKS',
    description: 'Artisan Demon Slayer bookmark featuring Giyu Tomioka in his signature geometric split haori with handcrafted silk thread tassel, photographed on a mauve book.',
    image: '/assets/products/bookmark_giyu_tomioka.jpg',
    gallery: [
      '/assets/products/bookmark_giyu_tomioka.jpg'
    ],
    dimensions: '14CM X 4.5CM',
    materials: 'Heavy archival art card, water-resistant matte film, handmade silk tassel.',
    inStock: true
  },
  {
    id: 'bm-3',
    name: 'MINATO NAMIKAZE ANIME BOOKMARK',
    subtitle: 'Fourth Hokage Yellow Flash Bookmark with Flying Raijin Kunai',
    price: 300,
    rating: 4.9,
    reviewsCount: 75,
    tag: 'Bestseller',
    category: 'BOOKMARKS',
    description: 'Vibrant Minato Namikaze artwork bookmark with signature Flying Raijin Jutsu kunai and cream silk tassel, photographed on dark forest green book binding.',
    image: '/assets/products/bookmark_minato_namikaze.jpg',
    gallery: [
      '/assets/products/bookmark_minato_namikaze.jpg'
    ],
    dimensions: '14CM X 4.5CM',
    materials: 'Premium 350 GSM matte art paper, anti-glare finish, braided silk tassel.',
    inStock: true
  },
  {
    id: 'bm-4',
    name: 'GOJO INFINITY SUIT BOOKMARK',
    subtitle: 'Special Edition Gojo in Suit with "Infinity Exists Everywhere"',
    price: 300,
    rating: 4.9,
    reviewsCount: 71,
    tag: 'Most liked',
    category: 'BOOKMARKS',
    description: 'Sleek black suit Gojo Satoru anime bookmark with vivid yellow graphic background and white silk thread tassel.',
    image: '/assets/products/bookmark_gojo_infinity.jpg',
    gallery: [
      '/assets/products/bookmark_gojo_infinity.jpg'
    ],
    dimensions: '14CM X 4.5CM',
    materials: 'Matte coated artboard, anti-fingerprint protective seal, woven silk tassel.',
    inStock: true
  },
  {
    id: 'bm-5',
    name: 'GOJO QUOTE HORIZONTAL BOOKMARK',
    subtitle: 'Landscape Illustrated Gojo with Signature Anime Quotes',
    price: 310,
    rating: 4.9,
    reviewsCount: 52,
    tag: 'Bestseller',
    category: 'BOOKMARKS',
    description: 'Horizontal panoramic Gojo Satoru bookmark with iconic anime dialogue and silk tassel on dark forest green binding.',
    image: '/assets/products/bookmark_gojo_quote_horizontal.jpg',
    gallery: [
      '/assets/products/bookmark_gojo_quote_horizontal.jpg'
    ],
    dimensions: '14CM X 5.5CM',
    materials: 'Heavy textured art paper, water-resistant seal, cream silk tassel.',
    inStock: true
  },

  // ================= ACCESORIES =================
  {
    id: 'acc-1',
    name: 'PURPLE PEARL BANGLES',
    subtitle: 'Handcrafted Silk Thread Bangles with Floral Pearl Stones',
    price: 779,
    rating: 4.9,
    reviewsCount: 42,
    tag: 'Bestseller',
    category: 'ACCESORIES',
    description: 'Purple silk-thread bangles with pearl accents and floral stone work.',
    image: '/assets/canva/accessory_purple_bangles.jpg',
    gallery: [
      '/assets/canva/accessory_purple_bangles.jpg'
    ],
    dimensions: 'SET OF 2 • SIZES: 2.4, 2.6, 2.8',
    materials: 'High-sheen mulberry silk thread, lustrous faux pearls, Kundan stones, soft inner velvet core.',
    inStock: true
  },
  {
    id: 'acc-2',
    name: 'GREEN FLORAL SILK BANGLES',
    subtitle: 'Hand-Crafted Emerald Silk Bangles with Kundan Stones in Potli Pouch',
    price: 689,
    rating: 4.9,
    reviewsCount: 55,
    tag: 'Bestseller',
    category: 'ACCESORIES',
    description: 'Hand-wound emerald green silk thread bangles embellished with floral Kundan stone settings and metallic dual-tone cross thread. Photographed in an artisan gift potli pouch and modeled on wrist.',
    image: '/assets/products/accessory_green_bangles_pouch.jpg',
    gallery: [
      '/assets/products/accessory_green_bangles_pouch.jpg',
      '/assets/products/accessory_green_bangles_wrist.jpg'
    ],
    dimensions: 'SET OF 2 • SIZES: 2.4, 2.6, 2.8',
    materials: 'Emerald green silk yarn, gold-plated Kundan floral stone settings, cross-weave gold zari thread, metal bangle base.',
    inStock: true
  },
  {
    id: 'acc-3',
    name: 'RED & PEACH BANGLES',
    subtitle: 'Festive Silk Thread Bangles with Sparkling Floral Stone Work',
    price: 559,
    rating: 4.9,
    reviewsCount: 31,
    tag: 'Most liked',
    category: 'ACCESORIES',
    description: 'Red and peach silk-thread bangles with sparkling floral stone work.',
    image: '/assets/canva/accessory_red_bangles.jpg',
    gallery: [
      '/assets/canva/accessory_red_bangles.jpg'
    ],
    dimensions: 'SET OF 2 • SIZES: 2.4, 2.6, 2.8',
    materials: 'Dual-tone red & peach silk thread, sparkling crystal rhinestones, durable base.',
    inStock: true
  },

  // ================= MISCELLANEOUS =================
  {
    id: 'misc-1',
    name: 'HANDMADE MINIATURE FAIRY DOLL',
    subtitle: 'Artisan Fabric & Yarn Doll with Crimson Rose Gown',
    price: 650,
    rating: 4.9,
    reviewsCount: 37,
    tag: 'Bestseller',
    category: 'MISCELLANEOUS',
    description: 'Hand-stitched whimsical miniature fabric doll with crimson organza ruffled gown, rosette accent, spun wool blonde hair with red bows, and hand-embroidered blushing facial details.',
    image: '/assets/products/miniature_doll_red_dress.jpg',
    gallery: [
      '/assets/products/miniature_doll_red_dress.jpg',
      '/assets/products/miniature_doll_front_back.jpg'
    ],
    dimensions: 'HEIGHT-14CM / WIDTH-10CM',
    materials: 'Natural cotton fabric, soft woolen yarn, organza silk, handmade miniature ribbon roses.',
    inStock: true
  },
  {
    id: 'misc-2',
    name: 'MOONLIGHT CRYSTAL WISH BOTTLE HANGING',
    subtitle: 'Hand-Crafted Glass Bottle Potion with Untreated Amethyst Orbs',
    price: 650,
    rating: 4.9,
    reviewsCount: 22,
    tag: 'Latest release',
    category: 'MISCELLANEOUS',
    description: 'Corked glass vials with secret bottled wishes, amethyst crystals, and delicate chains.',
    image: '/assets/canva/hero_window_hanging.jpg',
    gallery: [
      '/assets/canva/hero_window_hanging.jpg'
    ],
    dimensions: 'LENGTH-28CM / WIDTH-12CM',
    materials: 'Glass vials, natural amethyst drops, silver chain, miniature parchment scrolls.',
    inStock: true
  },
  {
    id: 'misc-3',
    name: 'MINIATURE OPEN TOME & HERBARIUM SET',
    subtitle: 'Boxed Keepsake Set with 3 Miniature Hand-Bound Manuscript Books',
    price: 890,
    rating: 4.9,
    reviewsCount: 19,
    tag: 'Most liked',
    category: 'MISCELLANEOUS',
    description: 'Delicate keepsake display featuring real miniature bound paper books and pressed dried botanicals.',
    image: '/assets/products/wreath_storybook_full.jpg',
    gallery: [
      '/assets/products/wreath_storybook_full.jpg',
      '/assets/products/wreath_storybook_collage.jpg'
    ],
    dimensions: 'BOX: 18CM X 12CM',
    materials: 'Handmade cotton rag paper, dried natural flora, antique brass clasps.',
    inStock: true
  }
];
