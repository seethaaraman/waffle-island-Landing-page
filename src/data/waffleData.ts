export type MenuCategory =
  | 'Waffles'
  | 'Mini Pancakes'
  | 'Waffle Sundaes'
  | 'Brownies';

export interface MenuItem {
  id: string;
  sopCode: string;
  name: string;
  category: MenuCategory;
  subCategory: string;
  image: string;
  description: string;
  badge?: string;
  badgeColor?: string;
  cardBg?: string;
  notes: string[];
  prepTime: string;
  servingStyle: string;
  counterNote: string;
  featuredOnHome?: boolean;
}

const W = '/assets/menu/waffle-20261219T182010Z-1-001/waffle';
const P = '/assets/menu/Pancakes-20261219T181908Z-1-001/Pancakes';
const S = '/assets/menu/Sundaes-20261219T181950Z-1-001/Sundaes';
const B = '/assets/menu/Brownies-20261219T182109Z-1-001/Brownies';

export const MENU_CATEGORIES: { id: MenuCategory | 'All'; label: string }[] = [
  { id: 'All', label: 'All Menu (67)' },
  { id: 'Waffles', label: 'Waffles' },
  { id: 'Mini Pancakes', label: 'Mini Pancakes' },
  { id: 'Waffle Sundaes', label: 'Waffle Sundaes' },
  { id: 'Brownies', label: 'Warm Brownies' },
];

export const MENU_ITEMS: MenuItem[] = [
  // ================= WAFFLES (24 unique dishes -> waffle/1.jpg to waffle/24.jpg) =================
  {
    id: 'classic-yummy-honey',
    sopCode: 'SOP-001',
    name: 'Yummy Honey Waffle',
    category: 'Waffles',
    subCategory: 'Classic Waffle',
    image: `${W}/23.jpg`,
    description:
      'Golden crispy classic waffle drizzled with pure amber honey and butter.',
    notes: ['Classic Batter', 'Pure Honey Drizzle', 'Golden Crisp Crust'],
    prepTime: '4–5 mins',
    servingStyle: 'Freshly Baked Waffle',
    counterNote: 'Served warm right off the iron',
  },
  {
    id: 'classic-butterscotch',
    sopCode: 'SOP-002',
    name: 'Crunchilicious Butterscotch',
    category: 'Waffles',
    subCategory: 'Classic Waffle',
    image: `${W}/4.jpg`,
    description:
      'Golden classic waffle filled with creamy butterscotch spread, walnut crunch, and fresh berries.',
    notes: ['Classic Batter', 'Butterscotch Spread', 'Crunchy Walnuts'],
    prepTime: '4–5 mins',
    servingStyle: 'Freshly Baked Waffle',
    counterNote: 'Sweet & nutty crunch in every bite',
  },
  {
    id: 'classic-belgian-milk',
    sopCode: 'SOP-003',
    name: 'Belgian Chocolate Milk Waffle',
    category: 'Waffles',
    subCategory: 'Classic Waffle',
    image: `${W}/1.jpg`,
    description:
      'Crispy golden waffle filled generously with silky smooth Belgian milk chocolate and roasted almonds.',
    badge: 'Fan Favorite',
    notes: ['Classic Batter', 'Belgian Milk Chocolate', 'Roasted Almonds'],
    prepTime: '4–5 mins',
    servingStyle: 'Freshly Baked Waffle',
    counterNote: 'Our signature everyday classic',
    featuredOnHome: true,
  },
  {
    id: 'classic-belgian-dark',
    sopCode: 'SOP-004',
    name: 'Belgian Chocolate Dark Waffle',
    category: 'Waffles',
    subCategory: 'Classic Waffle',
    image: `${W}/13.jpg`,
    description:
      'Warm vanilla-crisp classic waffle filled with rich, bittersweet Belgian dark chocolate shavings.',
    notes: ['Classic Batter', 'Belgian Dark Chocolate', 'Rich Cocoa'],
    prepTime: '4–5 mins',
    servingStyle: 'Freshly Baked Waffle',
    counterNote: 'Balanced sweetness for dark cocoa lovers',
  },
  {
    id: 'classic-roasted-almond',
    sopCode: 'SOP-005',
    name: 'Almond Chocolate Crunch Waffle',
    category: 'Waffles',
    subCategory: 'Classic Waffle',
    image: `${W}/2.jpg`,
    description:
      'Crisp golden waffle folded with smooth chocolate fudge and whole toasted almonds.',
    notes: ['Classic Batter', 'Toasted Almonds', 'Silky Choco Melt'],
    prepTime: '4–5 mins',
    servingStyle: 'Freshly Baked Waffle',
    counterNote: 'Nutty crunch in every bite',
  },
  {
    id: 'classic-dark-dip',
    sopCode: 'SOP-006',
    name: 'Dark Choco Glaze Waffle',
    category: 'Waffles',
    subCategory: 'Classic Waffle',
    image: `${W}/17.jpg`,
    description:
      'Warm golden waffle edge-glazed in deep Belgian dark chocolate with cocoa chunks.',
    notes: ['Classic Batter', 'Dark Choco Glaze', 'Cocoa Chunks'],
    prepTime: '4–5 mins',
    servingStyle: 'Freshly Baked Waffle',
    counterNote: 'Crisp outer shell with glossy cocoa edge',
  },
  {
    id: 'classic-grab-a-snicker',
    sopCode: 'SOP-007',
    name: 'Grab A Snicker Waffle',
    category: 'Waffles',
    subCategory: 'Classic Waffle',
    image: `${W}/10.jpg`,
    description:
      'Golden waffle packed with roasted peanut crunch, caramel sauce, and milk chocolate.',
    badge: 'Crunchy Hit',
    notes: ['Classic Batter', 'Roasted Peanuts', 'Caramel + Choco'],
    prepTime: '5 mins',
    servingStyle: 'Freshly Baked Waffle',
    counterNote: 'Rich nutty-caramel candy bar vibe',
  },
  {
    id: 'classic-kitkat-bites',
    sopCode: 'SOP-008',
    name: 'KitKat Bites Waffle',
    category: 'Waffles',
    subCategory: 'Classic Waffle',
    image: `${W}/12.jpg`,
    description:
      'Warm classic waffle loaded with crushed KitKat wafers and creamy Belgian chocolate drizzle.',
    notes: ['Classic Batter', 'KitKat Crunch', 'Creamy Drizzle'],
    prepTime: '5 mins',
    servingStyle: 'Freshly Baked Waffle',
    counterNote: 'Double wafer crunch',
  },
  {
    id: 'classic-great-coffee',
    sopCode: 'SOP-009',
    name: 'The Great Coffee Waffle',
    category: 'Waffles',
    subCategory: 'Chocolate Waffle',
    image: `${W}/6.jpg`,
    description:
      'Crisp cocoa waffle filled with aromatic espresso-mocha chocolate spread and walnuts.',
    notes: ['Chocolate Batter', 'Espresso Mocha', 'Crushed Walnuts'],
    prepTime: '5 mins',
    servingStyle: 'Freshly Baked Waffle',
    counterNote: 'Roasted coffee-cocoa pairing',
  },
  {
    id: 'choco-overloaded-milk',
    sopCode: 'SOP-010',
    name: 'Overloaded Chocolate Milk',
    category: 'Waffles',
    subCategory: 'Chocolate Waffle',
    image: `${W}/5.jpg`,
    description:
      'Double cocoa indulgence—warm dark chocolate batter overflowing with creamy Belgian milk chocolate.',
    notes: ['Chocolate Batter', 'Overloaded Milk Choco', 'Soft Cocoa Core'],
    prepTime: '5 mins',
    servingStyle: 'Freshly Baked Waffle',
    counterNote: 'Milk chocolate lover’s favorite',
  },
  {
    id: 'choco-overloaded-dark',
    sopCode: 'SOP-011',
    name: 'Overloaded Chocolate Dark',
    category: 'Waffles',
    subCategory: 'Chocolate Waffle',
    image: `${W}/11.jpg`,
    description:
      'Rich chocolate batter stuffed with intense Belgian dark chocolate fudge and crisp cocoa crunch.',
    notes: ['Chocolate Batter', 'Intense Dark Choco', 'Pure Cocoa Finish'],
    prepTime: '5 mins',
    servingStyle: 'Freshly Baked Waffle',
    counterNote: 'Unapologetically dark & rich',
  },
  {
    id: 'choco-dark-white-fusion',
    sopCode: 'SOP-012',
    name: 'Dark & White Fusion Waffle',
    category: 'Waffles',
    subCategory: 'Chocolate Waffle',
    image: `${W}/7.jpg`,
    description:
      'Deep chocolate waffle batter filled with contrasting creamy Belgian white chocolate & fresh berry.',
    notes: ['Chocolate Batter', 'White Choco Melt', 'Yin-Yang Contrast'],
    prepTime: '5 mins',
    servingStyle: 'Freshly Baked Waffle',
    counterNote: 'Black-and-white chocolate harmony',
  },
  {
    id: 'choco-double-delight',
    sopCode: 'SOP-013',
    name: 'Double Delight Waffle',
    category: 'Waffles',
    subCategory: 'Chocolate Waffle',
    image: `${W}/8.jpg`,
    description:
      'Signature chocolate batter layered generously with both Belgian milk and white chocolate spreads.',
    badge: '#1 Ordered',
    notes: ['Chocolate Batter', 'Milk + White Chocolate', 'Bestseller'],
    prepTime: '5 mins',
    servingStyle: 'Freshly Baked Waffle',
    counterNote: 'Top-selling Pondicherry favourite',
    featuredOnHome: true,
  },
  {
    id: 'choco-triple-chocolate',
    sopCode: 'SOP-014',
    name: 'Triple Chocolate Waffle',
    category: 'Waffles',
    subCategory: 'Chocolate Waffle',
    image: `${W}/9.jpg`,
    description:
      'Warm chocolate waffle layered with dark, milk, and white chocolate spreads with roasted almonds.',
    notes: ['Chocolate Batter', 'Triple Chocolate', 'Roasted Almonds'],
    prepTime: '5 mins',
    servingStyle: 'Freshly Baked Waffle',
    counterNote: 'Three chocolates in every slice',
  },
  {
    id: 'red-velvet-waffle',
    sopCode: 'SOP-015',
    name: 'Red Velvet Waffle',
    category: 'Waffles',
    subCategory: 'Red Velvet Waffle',
    image: `${W}/15.jpg`,
    description:
      'Vibrant ruby red velvet batter baked crisp and filled with velvety white chocolate cream & strawberries.',
    badge: 'Showstopper',
    notes: ['Red Velvet Batter', 'White Cream Cheese Note', 'Fresh Strawberries'],
    prepTime: '5 mins',
    servingStyle: 'Freshly Baked Waffle',
    counterNote: 'Soft crimson inside, crisp outside',
  },
  {
    id: 'red-cotton-candy',
    sopCode: 'SOP-016',
    name: 'Cotton Candy Waffle',
    category: 'Waffles',
    subCategory: 'Red Velvet Waffle',
    image: `${W}/19.jpg`,
    description:
      'Sweet red velvet waffle layered with pastel pink candy cream, chocolate sprinkles & honey notes.',
    notes: ['Red Velvet Batter', 'Pink Candy Glaze', 'Sprinkle Crunch'],
    prepTime: '5 mins',
    servingStyle: 'Freshly Baked Waffle',
    counterNote: 'Playful pastel crowd pleaser',
  },
  {
    id: 'fruit-strawberry-goodness',
    sopCode: 'SOP-017',
    name: 'Strawberry Goodness Waffle',
    category: 'Waffles',
    subCategory: 'Fruit Waffle',
    image: `${W}/22.jpg`,
    description:
      'Crisp golden waffle filled with juicy red strawberry compote and fresh sliced strawberries.',
    notes: ['Classic Batter', 'Strawberry Compote', 'Fresh Berry Topper'],
    prepTime: '5 mins',
    servingStyle: 'Freshly Baked Waffle',
    counterNote: 'Bright, fruity & balanced',
  },
  {
    id: 'fruit-berries-in-blue',
    sopCode: 'SOP-018',
    name: 'Berries In Blue Waffle',
    category: 'Waffles',
    subCategory: 'Fruit Waffle',
    image: `${W}/24.jpg`,
    description:
      'Crisp golden waffle overflowing with tangy blueberry compote.',
    badge: 'Berry Burst',
    notes: ['Classic Batter', 'Blueberry Compote', 'Tart & Sweet'],
    prepTime: '5 mins',
    servingStyle: 'Freshly Baked Waffle',
    counterNote: 'Coastal berry favourite',
    featuredOnHome: true,
  },
  {
    id: 'charcoal-biscoff-cookie',
    sopCode: 'SOP-019',
    name: 'Biscoff Cookie Waffle',
    category: 'Waffles',
    subCategory: 'Charcoal Waffle',
    image: `${W}/16.jpg`,
    description:
      'Activated charcoal signature waffle paired with Lotus Biscoff spread, white cream & Biscoff biscuits.',
    badge: 'Signature Charcoal',
    notes: ['Activated Charcoal', 'Lotus Biscoff', 'Biscuit Crumble'],
    prepTime: '5 mins',
    servingStyle: 'Freshly Baked Waffle',
    counterNote: 'Caramelized Biscoff meets charcoal crunch',
    featuredOnHome: true,
  },
  {
    id: 'charcoal-kiki-crunch',
    sopCode: 'SOP-020',
    name: 'Kiki Crunch Waffle',
    category: 'Waffles',
    subCategory: 'Charcoal Waffle',
    image: `${W}/20.jpg`,
    description:
      'Activated charcoal batter filled with sky-blue Kiki cream and dark cookie crunch.',
    badge: 'House Special',
    notes: ['Activated Charcoal', 'Blue Kiki Cream', 'Cookie Crunch'],
    prepTime: '5 mins',
    servingStyle: 'Freshly Baked Waffle',
    counterNote: 'Bold coastal blue-and-black contrast',
  },
  {
    id: 'sig-wow-nutella',
    sopCode: 'SOP-021',
    name: 'Wow Nutella Waffle',
    category: 'Waffles',
    subCategory: 'Signature Waffle',
    image: `${W}/21.jpg`,
    description:
      'Classic golden waffle slathered generously with authentic hazelnut Nutella and almonds.',
    badge: 'Signature Hit',
    notes: ['Authentic Nutella', 'Hazelnut Cocoa', 'Roasted Almonds'],
    prepTime: '5 mins',
    servingStyle: 'Freshly Baked Waffle',
    counterNote: 'All-time pondicherry crowd favourite',
    featuredOnHome: true,
  },
  {
    id: 'sig-deathby-chocolate',
    sopCode: 'SOP-022',
    name: 'Deathby Chocolate Waffle',
    category: 'Waffles',
    subCategory: 'Signature Waffle',
    image: `${W}/3.jpg`,
    description:
      'Thick golden waffle loaded with dark fudge, chocolate chunks, almonds & fresh strawberries.',
    badge: 'Extra Indulgent',
    notes: ['Dark Fudge', 'Chocolate Chunks', 'Almonds & Berry'],
    prepTime: '5–6 mins',
    servingStyle: 'Freshly Baked Waffle',
    counterNote: 'Pure chocolate overload',
  },
  {
    id: 'sig-celebrate-ferrero',
    sopCode: 'SOP-023',
    name: 'Celebrate With Ferrero Waffle',
    category: 'Waffles',
    subCategory: 'Signature Waffle',
    image: `${W}/14.jpg`,
    description:
      'Crisp golden waffle dressed in hazelnut cream and topped with Ferrero Rocher chocolates.',
    badge: 'Luxury Treat',
    notes: ['Ferrero Rocher', 'Hazelnut Cream', 'Roasted Nuts'],
    prepTime: '5–6 mins',
    servingStyle: 'Freshly Baked Waffle',
    counterNote: 'Celebration-grade hazelnut crunch',
  },
  {
    id: 'sig-oreo-nutty-sundae',
    sopCode: 'SOP-024',
    name: 'Oreo & Nutty Fudge Waffle',
    category: 'Waffles',
    subCategory: 'Signature Waffle',
    image: `${W}/18.jpg`,
    description:
      'Rich chocolate waffle crusted with Oreo biscuits, dark fudge drizzle, walnuts & almonds.',
    badge: 'Loaded',
    notes: ['Oreo Biscuits', 'Mixed Roasted Nuts', 'Dark Fudge'],
    prepTime: '5–6 mins',
    servingStyle: 'Freshly Baked Waffle',
    counterNote: 'Crunchy cookie + nut medley',
  },

  // ================= MINI PANCAKES (21 unique dishes -> Pancakes/1.jpg to Pancakes/21.jpg) =================
  {
    id: 'mp-classic-honey',
    sopCode: 'SOP-025',
    name: 'Yummy Honey Mini Pancakes',
    category: 'Mini Pancakes',
    subCategory: 'Classic Mini Pancake',
    image: `${P}/18.jpg`,
    description:
      'Warm fluffy bite-sized classic mini pancakes glazed in pure amber honey.',
    notes: ['10+ Bite Pieces', 'Pure Honey Drizzle', 'Soft & Warm'],
    prepTime: '5 mins',
    servingStyle: 'Serving Tray',
    counterNote: 'Served hot with golden honey',
  },
  {
    id: 'mp-classic-butterscotch',
    sopCode: 'SOP-026',
    name: 'Crunchilicious Butterscotch Mini Pancakes',
    category: 'Mini Pancakes',
    subCategory: 'Classic Mini Pancake',
    image: `${P}/4.jpg`,
    description:
      'Warm mini pancake tray drizzled with caramelized butterscotch spread.',
    notes: ['Classic Tray', 'Butterscotch Glaze', 'Golden Roast'],
    prepTime: '5 mins',
    servingStyle: 'Serving Tray',
    counterNote: 'Sweet caramelized finish',
  },
  {
    id: 'mp-classic-belgian-milk',
    sopCode: 'SOP-027',
    name: 'Belgian Chocolate Milk Mini Pancakes',
    category: 'Mini Pancakes',
    subCategory: 'Classic Mini Pancake',
    image: `${P}/12.jpg`,
    description:
      'Warm classic mini pancakes coated generously in velvety Belgian milk chocolate.',
    notes: ['Classic Tray', 'Belgian Milk Choco', 'Crowd Favorite'],
    prepTime: '5 mins',
    servingStyle: 'Serving Tray',
    counterNote: 'Silky milk chocolate coating',
  },
  {
    id: 'mp-classic-belgian-dark',
    sopCode: 'SOP-028',
    name: 'Belgian Chocolate Dark Mini Pancakes',
    category: 'Mini Pancakes',
    subCategory: 'Classic Mini Pancake',
    image: `${P}/21.jpg`,
    description:
      'Golden mini pancake tray finished with rich dark Belgian chocolate drizzle.',
    notes: ['Classic Tray', 'Belgian Dark Choco', 'Deep Cocoa'],
    prepTime: '5 mins',
    servingStyle: 'Serving Tray',
    counterNote: 'Balanced dark chocolate drizzle',
  },
  {
    id: 'mp-classic-coffee',
    sopCode: 'SOP-029',
    name: 'The Great Coffee Mini Pancakes',
    category: 'Mini Pancakes',
    subCategory: 'Classic Mini Pancake',
    image: `${P}/13.jpg`,
    description:
      'Classic golden mini pancakes glazed with signature mocha coffee fudge.',
    notes: ['Classic Tray', 'Mocha Coffee Glaze', 'Aromatic'],
    prepTime: '5 mins',
    servingStyle: 'Serving Tray',
    counterNote: 'Rich roasted coffee notes',
  },
  {
    id: 'mp-classic-snicker',
    sopCode: 'SOP-030',
    name: 'Grab A Snicker Mini Pancakes',
    category: 'Mini Pancakes',
    subCategory: 'Classic Mini Pancake',
    image: `${P}/8.jpg`,
    description:
      'Warm mini pancakes topped with creamy white glaze, caramel & chopped peanut bar bites.',
    notes: ['Classic Tray', 'Roasted Peanut', 'Caramel + Choco'],
    prepTime: '5–6 mins',
    servingStyle: 'Serving Tray',
    counterNote: 'Loaded nutty bite',
  },
  {
    id: 'mp-classic-kitkat',
    sopCode: 'SOP-031',
    name: 'KitKat Bites Mini Pancakes',
    category: 'Mini Pancakes',
    subCategory: 'Classic Mini Pancake',
    image: `${P}/14.jpg`,
    description:
      'Classic mini pancakes topped with melted milk chocolate & crushed KitKat wafer pieces.',
    notes: ['Classic Tray', 'KitKat Bites', 'Crispy + Fluffy'],
    prepTime: '5–6 mins',
    servingStyle: 'Serving Tray',
    counterNote: 'Crisp wafer pieces over warm pancakes',
  },
  {
    id: 'mp-choco-overload-milk',
    sopCode: 'SOP-032',
    name: 'Overload Milk Chocolate Mini Pancakes',
    category: 'Mini Pancakes',
    subCategory: 'Chocolate Mini Pancake',
    image: `${P}/5.jpg`,
    description:
      'Double cocoa mini pancake bites drenched in smooth milk & white chocolate drizzle.',
    notes: ['Chocolate Batter', 'Milk Choco Melt', 'Double Cocoa'],
    prepTime: '5–6 mins',
    servingStyle: 'Serving Tray',
    counterNote: 'Creamy milk chocolate indulgence',
  },
  {
    id: 'mp-choco-overload-dark',
    sopCode: 'SOP-033',
    name: 'Overload Dark Chocolate Mini Pancakes',
    category: 'Mini Pancakes',
    subCategory: 'Chocolate Mini Pancake',
    image: `${P}/9.jpg`,
    description:
      'Dark cocoa mini pancake bites drenched in intense Belgian dark chocolate fudge.',
    notes: ['Chocolate Batter', 'Dark Choco Fudge', 'Deep Cocoa'],
    prepTime: '5–6 mins',
    servingStyle: 'Serving Tray',
    counterNote: 'Deep bittersweet chocolate treat',
  },
  {
    id: 'mp-choco-dark-white',
    sopCode: 'SOP-034',
    name: 'Dark & White Fusion Mini Pancakes',
    category: 'Mini Pancakes',
    subCategory: 'Chocolate Mini Pancake',
    image: `${P}/2.jpg`,
    description:
      'Chocolate mini pancakes finished with signature swirls of creamy Belgian white chocolate.',
    notes: ['Chocolate Batter', 'White Choco Glaze', 'Dual Tone'],
    prepTime: '5–6 mins',
    servingStyle: 'Serving Tray',
    counterNote: 'Contrasting cocoa & white chocolate',
  },
  {
    id: 'mp-choco-double-delight',
    sopCode: 'SOP-035',
    name: 'Double Delight Mini Pancakes',
    category: 'Mini Pancakes',
    subCategory: 'Chocolate Mini Pancake',
    image: `${P}/1.jpg`,
    description:
      'Rich chocolate mini pancake tray layered in milk & white Belgian chocolate ribbons.',
    badge: 'Fan Favorite',
    notes: ['Chocolate Batter', 'Milk + White Choco', 'Shareable Hit'],
    prepTime: '5–6 mins',
    servingStyle: 'Serving Tray',
    counterNote: 'Best-selling mini pancake tray',
    featuredOnHome: true,
  },
  {
    id: 'mp-red-velvet',
    sopCode: 'SOP-036',
    name: 'Red Velvet Mini Pancakes',
    category: 'Mini Pancakes',
    subCategory: 'Red & Fruit Mini Pancake',
    image: `${P}/17.jpg`,
    description:
      'Crimson red velvet mini pancakes finished with strawberry-pink cream & choco drizzle.',
    badge: 'Vibrant',
    notes: ['Red Velvet Batter', 'Creamy Glaze', 'Soft Crimson'],
    prepTime: '5–6 mins',
    servingStyle: 'Serving Tray',
    counterNote: 'Aesthetic crimson favorite',
  },
  {
    id: 'mp-berries-in-blue',
    sopCode: 'SOP-037',
    name: 'Berries In Blue Mini Pancakes',
    category: 'Mini Pancakes',
    subCategory: 'Red & Fruit Mini Pancake',
    image: `${P}/20.jpg`,
    description:
      'Warm classic mini pancakes drizzled with tangy-sweet whole blueberry compote.',
    notes: ['Classic Batter', 'Blueberry Compote', 'Fruity & Fresh'],
    prepTime: '5–6 mins',
    servingStyle: 'Serving Tray',
    counterNote: 'Vibrant blueberry finish',
  },
  {
    id: 'mp-strawberry-goodness',
    sopCode: 'SOP-038',
    name: 'Strawberry Goodness Mini Pancakes',
    category: 'Mini Pancakes',
    subCategory: 'Red & Fruit Mini Pancake',
    image: `${P}/19.jpg`,
    description:
      'Fluffy classic mini pancakes glazed with fresh red strawberry compote.',
    notes: ['Classic Batter', 'Strawberry Compote', 'Sweet & Tangy'],
    prepTime: '5–6 mins',
    servingStyle: 'Serving Tray',
    counterNote: 'Sweet berry tray',
  },
  {
    id: 'mp-charcoal-biscoff',
    sopCode: 'SOP-039',
    name: 'Biscoff Cookie Mini Pancakes',
    category: 'Mini Pancakes',
    subCategory: 'Charcoal Mini Pancake',
    image: `${P}/3.jpg`,
    description:
      'Activated charcoal mini pancakes topped with Lotus Biscoff crumble & creamy white chocolate.',
    badge: 'Signature Charcoal',
    notes: ['Activated Charcoal', 'Lotus Biscoff', 'Cookie Crumble'],
    prepTime: '5–6 mins',
    servingStyle: 'Serving Tray',
    counterNote: 'Charcoal & Biscoff bestseller',
  },
  {
    id: 'mp-charcoal-kiki',
    sopCode: 'SOP-040',
    name: 'Kiki Crunch Mini Pancakes',
    category: 'Mini Pancakes',
    subCategory: 'Charcoal Mini Pancake',
    image: `${P}/15.jpg`,
    description:
      'Activated charcoal mini pancakes finished with cool blue Kiki cream & cookie crumble.',
    notes: ['Activated Charcoal', 'Blue Kiki Cream', 'Cookie Crumbs'],
    prepTime: '5–6 mins',
    servingStyle: 'Serving Tray',
    counterNote: 'Signature coastal blue contrast',
  },
  {
    id: 'mp-sig-nutella',
    sopCode: 'SOP-041',
    name: 'Wow Nutella Mini Pancakes',
    category: 'Mini Pancakes',
    subCategory: 'Signature Mini Pancake',
    image: `${P}/11.jpg`,
    description:
      'Classic golden mini pancakes loaded generously with pure Nutella hazelnut spread.',
    badge: 'Signature Hit',
    notes: ['Classic Batter', 'Authentic Nutella', 'Best-Seller'],
    prepTime: '5–6 mins',
    servingStyle: 'Serving Tray',
    counterNote: 'Nutella lover’s tray',
  },
  {
    id: 'mp-sig-deathby',
    sopCode: 'SOP-042',
    name: 'Death By Chocolate Mini Pancakes',
    category: 'Mini Pancakes',
    subCategory: 'Signature Mini Pancake',
    image: `${P}/6.jpg`,
    description:
      'Cocoa mini pancakes layered in dense warm chocolate ganache & Belgian cocoa drizzle.',
    notes: ['Chocolate Batter', 'Rich Fudge Drizzle', 'Heavy Cocoa'],
    prepTime: '6 mins',
    servingStyle: 'Serving Tray',
    counterNote: 'Ultimate choco platter',
  },
  {
    id: 'mp-sig-cookies-cream',
    sopCode: 'SOP-043',
    name: 'Triple Cookies & Cream Mini Pancakes',
    category: 'Mini Pancakes',
    subCategory: 'Signature Mini Pancake',
    image: `${P}/7.jpg`,
    description:
      'Chocolate mini pancakes drizzled in creamy white chocolate & crunchy Oreo cookie bits.',
    notes: ['Chocolate Batter', 'White Cream Drizzle', 'Oreo Crumble'],
    prepTime: '6 mins',
    servingStyle: 'Serving Tray',
    counterNote: 'Creamy cookies & crunch tray',
  },
  {
    id: 'mp-sig-ferrero',
    sopCode: 'SOP-044',
    name: 'Celebrate With Ferrero Mini Pancakes',
    category: 'Mini Pancakes',
    subCategory: 'Signature Mini Pancake',
    image: `${P}/10.jpg`,
    description:
      'Classic golden mini pancakes dressed in white hazelnut cream with Ferrero Rocher treats.',
    badge: 'Luxury Treat',
    notes: ['Classic Batter', 'Ferrero Rocher', 'Hazelnut Crunch'],
    prepTime: '6 mins',
    servingStyle: 'Serving Tray',
    counterNote: 'Rich hazelnut wafer finish',
  },
  {
    id: 'mp-sig-freaking-sundae',
    sopCode: 'SOP-045',
    name: 'Freaking Sundae Mini Pancakes',
    category: 'Mini Pancakes',
    subCategory: 'Signature Mini Pancake',
    image: `${P}/16.jpg`,
    description:
      'Warm chocolate mini pancakes crowned with a chilled ice cream scoop, fudge & dark crunch.',
    badge: 'Hot + Cold',
    notes: ['Chocolate Batter', 'Vanilla Scoop', 'Warm + Cold'],
    prepTime: '6 mins',
    servingStyle: 'Serving Platter',
    counterNote: 'Hot pancakes + cold scoop',
  },

  // ================= WAFFLE SUNDAES (13 unique dishes -> Sundaes/1.jpg to Sundaes/13.jpg) =================
  {
    id: 'sundae-triple-choco',
    sopCode: 'SOP-046',
    name: 'Belgian Triple Chocolate Sundae',
    category: 'Waffle Sundaes',
    subCategory: 'Waffle Sundae',
    image: `${S}/1.jpg`,
    description:
      'Signature Waffle Island sundae jar layered with dark, milk & white chocolate chunks, crisp waffle bites, ice cream & wafer roll.',
    badge: 'Hot + Cold',
    notes: ['Triple Chocolate', 'Ice Cream Scoop', 'Crisp Wafer Roll'],
    prepTime: '5–6 mins',
    servingStyle: 'Sundae Jar',
    counterNote: 'Layered rich chocolate waffle jar',
  },
  {
    id: 'sundae-dark-white',
    sopCode: 'SOP-047',
    name: 'Dark & White Chocolate Sundae',
    category: 'Waffle Sundaes',
    subCategory: 'Waffle Sundae',
    image: `${S}/2.jpg`,
    description:
      'Warm waffle pieces with Belgian dark & white chocolate drizzle, ice cream scoop & wafer stick.',
    notes: ['Dark + White Choco', 'Vanilla Ice Cream', 'Wafer Stick'],
    prepTime: '5–6 mins',
    servingStyle: 'Sundae Jar',
    counterNote: 'Smooth dual chocolate sundae',
  },
  {
    id: 'sundae-double-delight',
    sopCode: 'SOP-048',
    name: 'Double Delight Wafer Sundae',
    category: 'Waffle Sundaes',
    subCategory: 'Waffle Sundae',
    image: `${S}/3.jpg`,
    description:
      'Loaded waffle jar with milk & white Belgian chocolate ribbons and twin crisp chocolate wafer rolls.',
    notes: ['Milk + White Choco', 'Twin Wafer Rolls', 'Cold Scoop'],
    prepTime: '5–6 mins',
    servingStyle: 'Sundae Jar',
    counterNote: 'Double wafer crunch jar',
  },
  {
    id: 'sundae-roasted-almond',
    sopCode: 'SOP-049',
    name: 'Roasted Almond Choco Sundae',
    category: 'Waffle Sundaes',
    subCategory: 'Waffle Sundae',
    image: `${S}/4.jpg`,
    description:
      'Waffle Island jar filled with crisp waffle chunks, smooth milk chocolate fudge, toasted almonds & ice cream.',
    badge: 'House Favorite',
    notes: ['Roasted Almonds', 'Milk Choco Fudge', 'Wafer Roll'],
    prepTime: '5–6 mins',
    servingStyle: 'Sundae Jar',
    counterNote: 'Nutty chocolate sundae jar',
  },
  {
    id: 'sundae-hot-fudge',
    sopCode: 'SOP-050',
    name: 'Hot Fudge Twin Wafer Sundae',
    category: 'Waffle Sundaes',
    subCategory: 'Waffle Sundae',
    image: `${S}/5.jpg`,
    description:
      'Chilled creamy ice cream layered over warm waffle bites with hot Belgian fudge & twin wafer rolls.',
    notes: ['Hot Choco Fudge', 'Creamy Ice Cream', 'Twin Wafers'],
    prepTime: '5–6 mins',
    servingStyle: 'Sundae Jar',
    counterNote: 'Classic hot-and-cold sundae',
  },
  {
    id: 'sundae-fruit',
    sopCode: 'SOP-051',
    name: 'Berry Cherry Fruit Sundae',
    category: 'Waffle Sundaes',
    subCategory: 'Waffle Sundae',
    image: `${S}/6.jpg`,
    description:
      'Refreshing Waffle Island jar combining berry compote, whipped cream, cherry topper & rainbow sprinkles.',
    notes: ['Berry Compote', 'Cherry Topper', 'Rainbow Sprinkles'],
    prepTime: '5–6 mins',
    servingStyle: 'Sundae Jar',
    counterNote: 'Fruity, bright & sweet',
  },
  {
    id: 'sundae-oreo-cookie',
    sopCode: 'SOP-052',
    name: 'Oreo Cookie Sundae',
    category: 'Waffle Sundaes',
    subCategory: 'Waffle Sundae',
    image: `${S}/7.jpg`,
    description:
      'Crushed Oreo cookies folded through warm waffle chunks, chilled cream & Belgian chocolate.',
    notes: ['Oreo Cookies', 'Choco Drizzle', 'Cookie Crumble'],
    prepTime: '5–6 mins',
    servingStyle: 'Sundae Jar',
    counterNote: 'Cookies & cream crunch',
  },
  {
    id: 'sundae-strawberry',
    sopCode: 'SOP-053',
    name: 'Fresh Strawberry Fruit Sundae',
    category: 'Waffle Sundaes',
    subCategory: 'Waffle Sundae',
    image: `${S}/8.jpg`,
    description:
      'Crisp waffle bites layered with sweet strawberry puree, ice cream scoop & rainbow sprinkles.',
    notes: ['Strawberry Compote', 'Chilled Scoop', 'Sprinkle Finish'],
    prepTime: '5–6 mins',
    servingStyle: 'Sundae Jar',
    counterNote: 'Juicy berry sundae jar',
  },
  {
    id: 'sundae-cookies-brownie',
    sopCode: 'SOP-054',
    name: 'Cookies & Brownie Fudge Sundae',
    category: 'Waffle Sundaes',
    subCategory: 'Waffle Sundae',
    image: `${S}/9.jpg`,
    description:
      'Warm waffle & brownie bits with Oreo cookies, ice cream scoop & thick fudge drizzle.',
    notes: ['Oreo + Brownie', 'Dark Fudge', 'Cold Ice Cream'],
    prepTime: '5–6 mins',
    servingStyle: 'Sundae Jar',
    counterNote: 'Rich double-dessert jar',
  },
  {
    id: 'sundae-lotus-biscoff',
    sopCode: 'SOP-055',
    name: 'Lotus Biscoff Sundae',
    category: 'Waffle Sundaes',
    subCategory: 'Waffle Sundae',
    image: `${S}/10.jpg`,
    description:
      'Caramelized Lotus Biscoff cookie butter swirled over crisp waffle bites, cold cream & whole Biscoff biscuit.',
    badge: 'Fan Favorite',
    notes: ['Lotus Biscoff', 'Caramelized Biscuit', 'Warm + Cold'],
    prepTime: '5–6 mins',
    servingStyle: 'Sundae Jar',
    counterNote: 'Biscoff crunch + creamy swirl',
    featuredOnHome: true,
  },
  {
    id: 'sundae-brownie',
    sopCode: 'SOP-056',
    name: 'Brownie Sundae',
    category: 'Waffle Sundaes',
    subCategory: 'Waffle Sundae',
    image: `${S}/11.jpg`,
    description:
      'Double dessert magic—warm fudge brownie chunks paired with crisp waffle pieces & cold ice cream.',
    notes: ['Warm Brownie Chunks', 'Waffle Bites', 'Hot Fudge'],
    prepTime: '5–6 mins',
    servingStyle: 'Sundae Jar',
    counterNote: 'Warm brownie + cold scoop',
  },
  {
    id: 'sundae-double-biscoff',
    sopCode: 'SOP-057',
    name: 'Double Lotus Biscoff Jar Sundae',
    category: 'Waffle Sundaes',
    subCategory: 'Waffle Sundae',
    image: `${S}/12.jpg`,
    description:
      'Extra caramelized Biscoff spread, vanilla cream & dual Lotus Biscoff biscuits in a chilled Waffle Island jar.',
    badge: 'Extra Biscoff',
    notes: ['Dual Biscoff Biscuits', 'Biscoff Drizzle', 'Cookie Crumble'],
    prepTime: '5–6 mins',
    servingStyle: 'Sundae Jar',
    counterNote: 'For true Lotus Biscoff fans',
  },
  {
    id: 'sundae-death-by-choco',
    sopCode: 'SOP-058',
    name: 'Death by Chocolate Brownie Sundae',
    category: 'Waffle Sundaes',
    subCategory: 'Waffle Sundae',
    image: `${S}/13.jpg`,
    description:
      'Dense chocolate brownie squares with mint-cream ice cream & thick Belgian cocoa fudge.',
    badge: 'Loaded Jar',
    notes: ['Warm Brownie Squares', 'Chilled Ice Cream', 'Dark Cocoa Fudge'],
    prepTime: '5–6 mins',
    servingStyle: 'Sundae Jar',
    counterNote: 'Loaded multi-texture sundae',
  },

  // ================= BROWNIES (9 unique dishes -> Brownies/1.jpg to Brownies/9.jpg) =================
  {
    id: 'brownie-lotus-biscoff',
    sopCode: 'SOP-059',
    name: 'Lotus Biscoff Brownie',
    category: 'Brownies',
    subCategory: 'Brownies',
    image: `${B}/1.jpg`,
    description:
      'Warm dark cocoa fudge brownie topped with caramelized Lotus Biscoff spread & crispy biscuit crumble.',
    badge: 'Biscoff Hit',
    notes: ['Warm Brownie', 'Lotus Biscoff', 'Crumble Finish'],
    prepTime: '4 mins',
    servingStyle: 'Plated Dessert',
    counterNote: 'Caramelized spice & deep chocolate',
  },
  {
    id: 'brownie-white-choco',
    sopCode: 'SOP-060',
    name: 'White Chocolate Brownie',
    category: 'Brownies',
    subCategory: 'Brownies',
    image: `${B}/2.jpg`,
    description:
      'Warm cocoa brownie balanced with creamy ribbons of sweet Belgian white chocolate.',
    notes: ['Warm Brownie', 'White Choco Glaze', 'Smooth Contrast'],
    prepTime: '4 mins',
    servingStyle: 'Plated Dessert',
    counterNote: 'Creamy white chocolate ribbons',
  },
  {
    id: 'brownie-fudge',
    sopCode: 'SOP-061',
    name: 'Brownie Fudge',
    category: 'Brownies',
    subCategory: 'Brownies',
    image: `${B}/3.jpg`,
    description:
      'Dense, gooey warm chocolate brownie glazed in dark fudge with roasted cashews, walnuts & almonds.',
    notes: ['Dense Fudge Core', 'Mixed Roasted Nuts', 'Rich Cocoa'],
    prepTime: '4 mins',
    servingStyle: 'Plated Dessert',
    counterNote: 'Crisp crackle top with nutty crunch',
  },
  {
    id: 'brownie-dark-choco',
    sopCode: 'SOP-062',
    name: 'Dark Chocolate Brownie',
    category: 'Brownies',
    subCategory: 'Brownies',
    image: `${B}/4.jpg`,
    description:
      'Intense dark chocolate glaze draped over a warm fudge brownie with almonds & walnuts.',
    notes: ['Warm Brownie', 'Dark Belgian Glaze', 'Almond + Walnut'],
    prepTime: '4 mins',
    servingStyle: 'Plated Dessert',
    counterNote: 'Bold bittersweet finish',
  },
  {
    id: 'brownie-deathby-choco',
    sopCode: 'SOP-063',
    name: 'Deathby Chocolate Brownie',
    category: 'Brownies',
    subCategory: 'Brownies',
    image: `${B}/5.jpg`,
    description:
      'Triple chocolate overload combining warm fudge brownie with dark, milk & white chocolate drizzle.',
    badge: 'Triple Choco',
    notes: ['Dark + Milk + White', 'Fudge Brownie', 'Heavy Indulgence'],
    prepTime: '4 mins',
    servingStyle: 'Plated Dessert',
    counterNote: 'Ultimate brownie dessert',
  },
  {
    id: 'brownie-milk-choco',
    sopCode: 'SOP-064',
    name: 'Milk Chocolate Brownie',
    category: 'Brownies',
    subCategory: 'Brownies',
    image: `${B}/6.jpg`,
    description:
      'Warm dark brownie coated in silky lattice ribbons of Belgian milk chocolate.',
    notes: ['Warm Brownie', 'Milk Choco Melt', 'Crowd Classic'],
    prepTime: '4 mins',
    servingStyle: 'Plated Dessert',
    counterNote: 'Creamy milk chocolate finish',
  },
  {
    id: 'brownie-nutella',
    sopCode: 'SOP-065',
    name: 'Nutella Brownie',
    category: 'Brownies',
    subCategory: 'Brownies',
    image: `${B}/7.jpg`,
    description:
      'Gooey warm brownie generously laced with authentic creamy hazelnut Nutella.',
    badge: 'Fan Favorite',
    notes: ['Warm Brownie', 'Pure Nutella', 'Hazelnut Cocoa'],
    prepTime: '4 mins',
    servingStyle: 'Plated Dessert',
    counterNote: 'Classic Nutella + warm fudge',
  },
  {
    id: 'brownie-oreo',
    sopCode: 'SOP-066',
    name: 'Oreo Brownie',
    category: 'Brownies',
    subCategory: 'Brownies',
    image: `${B}/8.jpg`,
    description:
      'Warm chocolate brownie topped with milk chocolate drizzle & crunchy crushed Oreo cookies.',
    notes: ['Warm Brownie', 'Oreo Crumble', 'Creamy Drizzle'],
    prepTime: '4 mins',
    servingStyle: 'Plated Dessert',
    counterNote: 'Fudge + Oreo biscuit crunch',
  },
  {
    id: 'brownie-kitkat',
    sopCode: 'SOP-067',
    name: 'KitKat Brownie',
    category: 'Brownies',
    subCategory: 'Brownies',
    image: `${B}/9.jpg`,
    description:
      'Rich chocolate brownie layered with chocolate sauce & crunchy broken KitKat fingers.',
    notes: ['Warm Brownie', 'KitKat Crunch', 'Choco Drizzle'],
    prepTime: '4 mins',
    servingStyle: 'Plated Dessert',
    counterNote: 'Wafer crunch on warm cocoa fudge',
  },
];

export const FLAVOR_LAB_ITEMS: MenuItem[] = MENU_ITEMS;

// Craft Your Waffle Bases (aligned with SOP batter bases)
export interface WaffleBase {
  id: 'classic' | 'chocolate' | 'redvelvet' | 'charcoal';
  name: string;
  desc: string;
  description: string;
  color: string;
  accent: string;
  baseHex: string;
  cellHex: string;
  rimHex: string;
}

export type WaffleBaseOption = WaffleBase;

export const WAFFLE_BASES: WaffleBase[] = [
  {
    id: 'classic',
    name: 'Classic Waffle',
    desc: 'Golden vanilla crunch',
    description: 'Golden crisp classic vanilla waffle batter — light inside with a caramelized outer crunch.',
    color: '#F5C469',
    accent: '#D99326',
    baseHex: '#F5C469',
    cellHex: '#D99326',
    rimHex: '#E5AA3E',
  },
  {
    id: 'chocolate',
    name: 'Chocolate Base',
    desc: 'Deep rich cocoa crust',
    description: 'Signature dark cocoa waffle batter baked crisp for double-chocolate builds.',
    color: '#5C3A21',
    accent: '#3B2313',
    baseHex: '#5C3A21',
    cellHex: '#3B2313',
    rimHex: '#4B2D18',
  },
  {
    id: 'redvelvet',
    name: 'Red Velvet',
    desc: 'Ruby cocoa velvet',
    description: 'Vibrant ruby red velvet batter that pairs naturally with white chocolate cream.',
    color: '#B81D3A',
    accent: '#7A0D22',
    baseHex: '#B81D3A',
    cellHex: '#7A0D22',
    rimHex: '#9A152E',
  },
  {
    id: 'charcoal',
    name: 'Activated Charcoal',
    desc: 'Crisp signature black crust',
    description: 'Activated charcoal signature batter with an extra-crisp bite for Lotus Biscoff & Crunch builds.',
    color: '#252932',
    accent: '#111318',
    baseHex: '#252932',
    cellHex: '#111318',
    rimHex: '#1B1E25',
  },
];

// Craft Your Waffle Spreads / Drizzles (real counter options)
export interface DrizzleOption {
  id: string;
  name: string;
  color: string;
  stroke: string;
  hex: string;
  highlightHex: string;
}

export const DRIZZLE_OPTIONS: DrizzleOption[] = [
  { id: 'milk-choco', name: 'Belgian Milk Chocolate', color: '#6E3B1E', stroke: '#4A2410', hex: '#6E3B1E', highlightHex: '#9C5A34' },
  { id: 'dark-choco', name: 'Belgian Dark Chocolate', color: '#2B160C', stroke: '#170A04', hex: '#2B160C', highlightHex: '#543121' },
  { id: 'white-choco', name: 'White Chocolate Cream', color: '#FFF7E8', stroke: '#E5D3B3', hex: '#FFF7E8', highlightHex: '#FFFFFF' },
  { id: 'nutella', name: 'Wow Nutella', color: '#4E2A17', stroke: '#2E160A', hex: '#4E2A17', highlightHex: '#7A462B' },
  { id: 'biscoff', name: 'Lotus Biscoff Spread', color: '#C67D3B', stroke: '#8F521E', hex: '#C67D3B', highlightHex: '#E5A262' },
  { id: 'strawberry', name: 'Strawberry Compote', color: '#E11D48', stroke: '#9F1239', hex: '#E11D48', highlightHex: '#FB7185' },
];

// Craft Your Waffle Toppings & Add-ons (aligned with SOP & KOT add-ons)
export interface ToppingOption {
  id: string;
  name: string;
  tag: string;
  badgeColor: string;
}

export const TOPPING_OPTIONS: ToppingOption[] = [
  { id: 'choco-sprinkles', name: 'Chocolate Sprinkles', tag: 'Counter Favorite', badgeColor: '#4B2C20' },
  { id: 'rainbow-sprinkles', name: 'Rainbow Sprinkles', tag: 'Sweet Pop', badgeColor: '#EC4899' },
  { id: 'kitkat', name: 'KitKat Bites', tag: 'Wafer Snap', badgeColor: '#DC2626' },
  { id: 'oreo', name: 'Oreo Crumble', tag: 'Cookie Crunch', badgeColor: '#1E293B' },
  { id: 'almonds', name: 'Roasted Almonds', tag: 'Nutty Crunch', badgeColor: '#B45309' },
  { id: 'choco-chips', name: 'Choco Chips', tag: 'Extra Melt', badgeColor: '#3B2313' },
  { id: 'extra-filling', name: 'Extra Filling', tag: 'Double Drizzle', badgeColor: '#7C2D12' },
  { id: 'ice-cream', name: 'Ice Cream Scoop', tag: 'Hot + Cold', badgeColor: '#2563EB' },
];

// Real Puducherry Outlets
export interface OutletLocation {
  id: string;
  name: string;
  tag: string;
  vibeTag: string;
  address: string;
  timings: string;
  hours: string;
  phone: string;
  highlights: string[];
  mapsUrl: string;
  googleQuery: string;
  status: string;
}

export const OUTLETS: OutletLocation[] = [
  {
    id: 'kirumampakkam',
    name: 'Kirumampakkam / MGMC (ECR)',
    tag: 'ECR Flagship',
    vibeTag: 'MGMC • ECR',
    address: '102-B, Kamala Murugalan Avenue, ECR, Kirumampakkam, Puducherry - 607402',
    timings: '11:00 AM – 11:00 PM Daily',
    hours: '11:00 AM – 11:00 PM',
    phone: '+91 96008 31634',
    highlights: ['Live Waffle Counter', 'Dine-In Tables', 'Full Waffle & Sundae Menu'],
    mapsUrl: 'https://maps.google.com/?q=Waffle+Island+Kirumampakkam+Puducherry',
    googleQuery: 'Waffle Island Kirumampakkam Puducherry',
    status: 'Open Daily • ECR Main Road',
  },
  {
    id: 'mission-street',
    name: 'Mission Street Outlet',
    tag: 'Heritage Town',
    vibeTag: 'Town Center',
    address: 'Mission Street, Heritage Town, Puducherry',
    timings: '11:00 AM – 11:00 PM Daily',
    hours: '11:00 AM – 11:00 PM',
    phone: '+91 96008 31634',
    highlights: ['Town-Center Dessert Bar', 'Mini Pancakes & Brownies', 'Quick Pickup Counter'],
    mapsUrl: 'https://maps.google.com/?q=Waffle+Island+Mission+Street+Puducherry',
    googleQuery: 'Waffle Island Mission Street Puducherry',
    status: 'Open Daily • Central Town',
  },
  {
    id: 'beach',
    name: 'Beach Outlet',
    tag: 'Promenade Beach',
    vibeTag: 'Beachside',
    address: 'Near Promenade Beach, White Town, Puducherry',
    timings: '11:00 AM – 11:00 PM Daily',
    hours: '11:00 AM – 11:00 PM',
    phone: '+91 96008 31634',
    highlights: ['Seaside Dessert Spot', 'Evening Walk Favorite', 'Waffles & Sundaes'],
    mapsUrl: 'https://maps.google.com/?q=Waffle+Island+Promenade+Beach+Puducherry',
    googleQuery: 'Waffle Island Beach Puducherry',
    status: 'Open Daily • Beachfront',
  },
  {
    id: 'kottakuppam',
    name: 'Kottakuppam Outlet',
    tag: 'ECR North',
    vibeTag: 'ECR Hangout',
    address: 'East Coast Road (ECR), Kottakuppam, Puducherry',
    timings: '11:00 AM – 11:00 PM Daily',
    hours: '11:00 AM – 11:00 PM',
    phone: '+91 96008 31634',
    highlights: ['Evening Hangout Spot', 'Dine-In & Takeaway', 'Brownies & Sundae Jars'],
    mapsUrl: 'https://maps.google.com/?q=Waffle+Island+Kottakuppam+Puducherry',
    googleQuery: 'Waffle Island Kottakuppam Puducherry',
    status: 'Open Daily • Kottakuppam ECR',
  },
];

export interface StaticGoogleReview {
  id: string;
  author: string;
  meta: string;
  rating: number;
  timeAgo: string;
  avatarBg: string;
  text: string;
  outletTag?: string;
}

// Verbatim Google Reviews provided by Waffle Island
export const STATIC_GOOGLE_REVIEWS: StaticGoogleReview[] = [
  {
    id: 'gr-sriram',
    author: 'Sriram Mani',
    meta: '1 review',
    rating: 5,
    timeAgo: 'a week ago',
    avatarBg: '#E65100',
    outletTag: 'Beach Outlet',
    text: 'Highly recommended store. In this Rock beach shop waffle island the all staff are very friendly. Cluny school kids all time favourite shop. Staff are courteous and well mannered to handle kids and all type of customers. Kanimozhi ma’am - female staff is very friendly even though she is differently challenged, she always keep smiling face and handle customers with grace.',
  },
  {
    id: 'gr-chithu',
    author: 'Chithu Chithu',
    meta: '1 review',
    rating: 5,
    timeAgo: 'a week ago',
    avatarBg: '#D84315',
    text: 'Had a wonderful experience at Waffle Island. The waffles were delicious, fresh and perfectly crispy. Loved the taste, ambience and friendly service. Definitely a must-visit place for waffle lovers. Will visit again',
  },
  {
    id: 'gr-gajini',
    author: 'Gajini',
    meta: '2 reviews',
    rating: 5,
    timeAgo: '3 months ago',
    avatarBg: '#1A66FF',
    text: 'Absolutely loved the waffles! Fresh, crispy on the outside and soft inside, with amazing toppings and great presentation. The taste was delicious and the service was excellent. Definitely worth trying—will visit again the waffle island',
  },
  {
    id: 'gr-om',
    author: 'Om Waghmare',
    meta: 'Local Guide · 43 reviews · 118 photos',
    rating: 4,
    timeAgo: 'a year ago',
    avatarBg: '#6D685F',
    text: 'Waffle Island is a cozy little place with a clean, bright blue-and-white interior that feels welcoming the moment you walk in. The staff is friendly, quick, and they prepare everything fresh right in front of you. The waffles we ordered were warm, crispy, and full of flavour — honestly delicious and worth the price. The shop is small but well-maintained, and the whole vibe is simple yet pleasant. I also liked how neatly the counter and seating area were arranged, giving the place a tidy and organised look. It’s a perfect spot to stop by with friends or take a quick sweet break during the day. Overall, a lovely experience and definitely a place I’d love to visit again!',
  },
  {
    id: 'gr-raghavendra',
    author: 'raghavendra kanchan',
    meta: 'Local Guide · 86 reviews · 327 photos',
    rating: 4,
    timeAgo: '3 years ago',
    avatarBg: '#475569',
    text: 'Place was neat and ambience was good. Waffles not so good though. Ordered Red Velvet and Death by Chocolate waffles. Both were not that great as the red velvet seemed over sweet. Compared between the two, the Death by Chocolate was better. No hand wash area, had to clean the hands outside:D Staff was helpful.',
  },
];

// Authentic Shop Updates / Instagram Highlights (using real photos)
export interface InstagramPost {
  id: string;
  title: string;
  caption: string;
  tag: string;
  image: string;
  bg: string;
}

export const INSTAGRAM_POSTS: InstagramPost[] = [
  {
    id: 'ig1',
    title: '100% Veg — Fresh Off The Iron',
    caption: 'Warm Belgian chocolate waffles baked crisp to order at Kirumampakkam (MGMC) & Mission Street.',
    tag: '100% Pure Veg',
    image: `${W}/1.jpg`,
    bg: 'from-[#EFF6FF] to-[#DBEAFE]',
  },
  {
    id: 'ig2',
    title: 'Activated Charcoal + Biscoff',
    caption: 'Dark crisp charcoal waffles loaded with Lotus Biscoff spread, cream & whole biscuits.',
    tag: 'Charcoal Series',
    image: `${W}/16.jpg`,
    bg: 'from-[#FFFBEB] to-[#FEF3C7]',
  },
  {
    id: 'ig3',
    title: 'Nutella Mini Pancakes',
    caption: 'Fluffy bite-sized mini pancakes glazed generously in warm hazelnut Nutella.',
    tag: 'Mini Pancakes',
    image: `${P}/11.jpg`,
    bg: 'from-[#FDF2F8] to-[#FCE7F3]',
  },
  {
    id: 'ig4',
    title: 'Waffle Island Sundae Jars',
    caption: 'Signature glass jars layered with crisp waffles, ice cream, roasted almonds & wafer rolls.',
    tag: 'Waffle Sundaes',
    image: `${S}/4.jpg`,
    bg: 'from-[#EEF2FF] to-[#E0E7FF]',
  },
  {
    id: 'ig5',
    title: 'Warm Fudge Brownies',
    caption: 'Lotus Biscoff, Nutella, Oreo & KitKat baked fudge brownies plated warm daily.',
    tag: 'Warm Brownies',
    image: `${B}/1.jpg`,
    bg: 'from-[#FFF7ED] to-[#FFEDD5]',
  },
  {
    id: 'ig6',
    title: 'Near Rock Beach & Old Port',
    caption: 'Visit @waffleislandpdy daily 11 AM–11 PM at Mission Street, Beach Outlet, Kirumampakkam & Kottakuppam.',
    tag: 'Pondicherry',
    image: `${W}/14.jpg`,
    bg: 'from-[#EFF6FF] to-[#DBEAFE]',
  },
];
