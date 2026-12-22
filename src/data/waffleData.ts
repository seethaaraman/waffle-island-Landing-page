export type MenuCategory =
  | 'Waffles'
  | 'Mini Pancakes'
  | 'Waffle Sundaes'
  | 'Brownies'
  | 'Milkshakes'
  | 'Thickshakes'
  | 'Mojitos'
  | 'Tartor Tots'
  | 'Waffle Cakes';

export interface MenuItem {
  id: string;
  sopCode: string;
  productCode?: string;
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
const M = '/assets/menu/Milkshakes';
const T = '/assets/menu/Thickshakes';
const J = '/assets/menu/Mojitos';
const TT = '/assets/menu/TartorTots';

export const MENU_CATEGORIES: { id: MenuCategory | 'All'; label: string }[] = [
  { id: 'All', label: 'All Menu (85)' },
  { id: 'Waffles', label: 'Waffles' },
  { id: 'Mini Pancakes', label: 'Mini Pancakes' },
  { id: 'Waffle Sundaes', label: 'Waffle Sundaes' },
  { id: 'Brownies', label: 'Brownies' },
  { id: 'Milkshakes', label: 'Milkshakes' },
  { id: 'Thickshakes', label: 'Thickshakes' },
  { id: 'Mojitos', label: 'Mojitos' },
  { id: 'Tartor Tots', label: 'Tartor Tots' },
  { id: 'Waffle Cakes', label: 'Waffle Cakes' },
];

export const MENU_ITEMS: MenuItem[] = [
  // ================= WAFFLES (22 items -> SOP-001 to SOP-022) =================
  {
    id: 'classic-yummy-honey',
    sopCode: 'SOP-001',
    productCode: 'PRD-SOP-001',
    name: 'Yummy Honey',
    category: 'Waffles',
    subCategory: 'Classic Waffle',
    image: `${W}/23.jpg`,
    description:
      'Golden crispy classic waffle drizzled with pure amber honey and warm butter.',
    notes: ['White Batter', 'Pure Honey Drizzle', 'Golden Crisp Crust'],
    prepTime: '4–5 mins',
    servingStyle: 'Freshly Baked Waffle',
    counterNote: 'Served warm right off the iron',
  },
  {
    id: 'classic-maple-sweetness',
    sopCode: 'SOP-002',
    productCode: 'PRD-SOP-002',
    name: 'Maple Sweetness',
    category: 'Waffles',
    subCategory: 'Classic Waffle',
    image: '/assets/menu/extras/maple-waffle.jpg',
    description:
      'Crisp classic white-batter waffle finished with silky amber maple syrup & butter.',
    notes: ['White Batter', 'Rich Maple Syrup', 'Warm Butter'],
    prepTime: '4–5 mins',
    servingStyle: 'Freshly Baked Waffle',
    counterNote: 'All-day classic maple indulgence',
  },
  {
    id: 'classic-butterscotch',
    sopCode: 'SOP-003',
    productCode: 'PRD-SOP-003',
    name: 'Crunchilicious Butterscotch',
    category: 'Waffles',
    subCategory: 'Classic Waffle',
    image: `${W}/4.jpg`,
    description:
      'Crispy classic waffle coated in creamy butterscotch glaze & toasted praline crunch.',
    badge: 'Bestseller',
    notes: ['White Batter', 'Caramelized Praline', 'Crunchy Texture'],
    prepTime: '4–5 mins',
    servingStyle: 'Freshly Baked Waffle',
    counterNote: 'Sweet butterscotch crunch on warm batter',
  },
  {
    id: 'classic-belgian-milk',
    sopCode: 'SOP-004',
    productCode: 'PRD-SOP-004',
    name: 'Belgian Chocolate Milk',
    category: 'Waffles',
    subCategory: 'Classic Waffle',
    image: `${W}/1.jpg`,
    description:
      'Warm classic waffle generously glazed in smooth velvety Belgian milk chocolate.',
    badge: 'Fan Favorite',
    notes: ['White Batter', 'Belgian Milk Choco', 'Silky Melt'],
    prepTime: '4–5 mins',
    servingStyle: 'Freshly Baked Waffle',
    counterNote: 'Balanced milky cocoa sweetness',
  },
  {
    id: 'classic-belgian-dark',
    sopCode: 'SOP-005',
    productCode: 'PRD-SOP-005',
    name: 'Belgian Chocolate Dark',
    category: 'Waffles',
    subCategory: 'Classic Waffle',
    image: `${W}/17.jpg`,
    description:
      'Crisp golden waffle dressed in intense bittersweet Belgian dark chocolate ganache.',
    notes: ['White Batter', 'Dark Cocoa', 'Less Sweet Finish'],
    prepTime: '4–5 mins',
    servingStyle: 'Freshly Baked Waffle',
    counterNote: 'Rich dark chocolate contrast on warm waffle',
  },
  {
    id: 'classic-great-coffee',
    sopCode: 'SOP-006',
    productCode: 'PRD-SOP-006',
    name: 'The Great Coffee',
    category: 'Waffles',
    subCategory: 'Classic Waffle',
    image: `${W}/13.jpg`,
    description:
      'Aromatic roasted mocha-coffee waffle infused with rich espresso cream drizzle.',
    notes: ['White Batter', 'Espresso Mocha', 'Smooth Glaze'],
    prepTime: '4–5 mins',
    servingStyle: 'Freshly Baked Waffle',
    counterNote: 'Rich roasted coffee aroma in every bite',
  },
  {
    id: 'classic-grab-a-snicker',
    sopCode: 'SOP-007',
    productCode: 'PRD-SOP-007',
    name: 'Grab A Snicker',
    category: 'Waffles',
    subCategory: 'Classic Waffle',
    image: `${W}/10.jpg`,
    description:
      'Loaded waffle with creamy milk chocolate, caramel peanut drizzle & sliced Snickers bars.',
    badge: 'Nutty Hit',
    notes: ['White Batter', 'Snickers Pieces', 'Roasted Peanuts'],
    prepTime: '5 mins',
    servingStyle: 'Freshly Baked Waffle',
    counterNote: 'Inspired by roasted peanut & caramel',
  },
  {
    id: 'classic-kitkat-bites',
    sopCode: 'SOP-008',
    productCode: 'PRD-SOP-008',
    name: 'KitKat Bites',
    category: 'Waffles',
    subCategory: 'Classic Waffle',
    image: `${W}/12.jpg`,
    description:
      'Warm classic waffle folded around chocolate fudge and crisp broken KitKat wafer fingers.',
    notes: ['White Batter', 'KitKat Wafer Snap', 'Milk Chocolate'],
    prepTime: '5 mins',
    servingStyle: 'Freshly Baked Waffle',
    counterNote: 'Signature crunchy wafer snap',
  },
  {
    id: 'choco-overloaded-milk',
    sopCode: 'SOP-009',
    productCode: 'PRD-SOP-009',
    name: 'Overloaded Chocolate Milk',
    category: 'Waffles',
    subCategory: 'Chocolate Waffle',
    image: `${W}/6.jpg`,
    description:
      'Signature dark chocolate waffle batter overflowing with extra Belgian milk chocolate spread.',
    badge: 'Double Choco',
    notes: ['Dark Batter', 'Overloaded Milk Choco', 'Soft Center'],
    prepTime: '5 mins',
    servingStyle: 'Freshly Baked Waffle',
    counterNote: 'Baked dark cocoa base with milk choco',
  },
  {
    id: 'choco-overloaded-dark',
    sopCode: 'SOP-010',
    productCode: 'PRD-SOP-010',
    name: 'Overloaded Chocolate Dark',
    category: 'Waffles',
    subCategory: 'Chocolate Waffle',
    image: `${W}/11.jpg`,
    description:
      'Double dark cocoa indulgence with dark chocolate batter drenched in pure melted dark chocolate.',
    notes: ['Dark Batter', 'Belgian Dark Choco', 'Pure Cocoa Rush'],
    prepTime: '5 mins',
    servingStyle: 'Freshly Baked Waffle',
    counterNote: 'For true dark chocolate lovers',
  },
  {
    id: 'choco-dark-white-fusion',
    sopCode: 'SOP-011',
    productCode: 'PRD-SOP-011',
    name: 'Dark & White Fusion',
    category: 'Waffles',
    subCategory: 'Chocolate Waffle',
    image: `${W}/7.jpg`,
    description:
      'Warm chocolate waffle layered with alternating ribbons of bitter dark & sweet white chocolate.',
    notes: ['Dark Batter', 'Dark + White Choco', 'Smooth Swirl'],
    prepTime: '5 mins',
    servingStyle: 'Freshly Baked Waffle',
    counterNote: 'Classic black-and-white chocolate harmony',
  },
  {
    id: 'choco-double-delight',
    sopCode: 'SOP-012',
    productCode: 'PRD-SOP-012',
    name: 'Double Delight',
    category: 'Waffles',
    subCategory: 'Chocolate Waffle',
    image: `${W}/8.jpg`,
    description:
      'Crisp chocolate batter filled with half Belgian milk chocolate & half silky white chocolate.',
    badge: 'Crowd Hit',
    notes: ['Dark Batter', 'Milk + White Choco', 'Duo Spread'],
    prepTime: '5 mins',
    servingStyle: 'Freshly Baked Waffle',
    counterNote: 'Best of milk & white chocolate in one waffle',
  },
  {
    id: 'red-velvet-waffle',
    sopCode: 'SOP-013',
    productCode: 'PRD-SOP-013',
    name: 'Red Velvet',
    category: 'Waffles',
    subCategory: 'Red Waffle',
    image: `${W}/15.jpg`,
    description:
      'Vibrant ruby red velvet batter baked crisp and filled with velvety white chocolate cream & strawberries.',
    badge: 'Showstopper',
    notes: ['Red Batter', 'White Cream Note', 'Fresh Strawberries'],
    prepTime: '5 mins',
    servingStyle: 'Freshly Baked Waffle',
    counterNote: 'Soft crimson inside, crisp outside',
  },
  {
    id: 'red-cotton-candy',
    sopCode: 'SOP-014',
    productCode: 'PRD-SOP-014',
    name: 'Cotton Candy',
    category: 'Waffles',
    subCategory: 'Red Waffle',
    image: `${W}/19.jpg`,
    description:
      'Playful pink-and-blue cotton candy glaze drizzled over crisp red batter with rainbow sprinkles.',
    badge: 'Kids Favorite',
    notes: ['Red Batter', 'Cotton Candy Glaze', 'Rainbow Sprinkles'],
    prepTime: '5 mins',
    servingStyle: 'Freshly Baked Waffle',
    counterNote: 'Colourful carnival flavours in every bite',
  },
  {
    id: 'fruit-strawberry-goodness',
    sopCode: 'SOP-015',
    productCode: 'PRD-SOP-015',
    name: 'Strawberry Goodness',
    category: 'Waffles',
    subCategory: 'Fruit Waffle',
    image: `${W}/22.jpg`,
    description:
      'Warm classic waffle glazed with sweet strawberry compote, creamy drizzle & fresh slices.',
    notes: ['White Batter', 'Strawberry Compote', 'Creamy Balance'],
    prepTime: '4–5 mins',
    servingStyle: 'Freshly Baked Waffle',
    counterNote: 'Bright fruity sweetness',
  },
  {
    id: 'fruit-berries-in-blue',
    sopCode: 'SOP-016',
    productCode: 'PRD-SOP-016',
    name: 'Berries In Blue',
    category: 'Waffles',
    subCategory: 'Fruit Waffle',
    image: `${W}/24.jpg`,
    description:
      'Tangy-sweet blueberry compote folded inside crisp golden waffle batter.',
    badge: 'Fruit Favorite',
    notes: ['White Batter', 'Blueberry Compote', 'Crisp Texture'],
    prepTime: '4–5 mins',
    servingStyle: 'Freshly Baked Waffle',
    counterNote: 'Rich berry compote & buttery crust',
  },
  {
    id: 'charcoal-biscoff-cookie',
    sopCode: 'SOP-017',
    productCode: 'PRD-SOP-017',
    name: 'Biscoff Cookie',
    category: 'Waffles',
    subCategory: 'Charcoal Waffle',
    image: `${W}/16.jpg`,
    description:
      'Signature activated charcoal waffle packed with warm caramelized Lotus Biscoff spread & whole biscuits.',
    badge: 'Must Try',
    notes: ['Charcoal Batter', 'Lotus Biscoff Spread', 'Whole Biscuits'],
    prepTime: '5 mins',
    servingStyle: 'Freshly Baked Waffle',
    counterNote: 'Pondicherry signature charcoal special',
    featuredOnHome: true,
  },
  {
    id: 'charcoal-kiki-crunch',
    sopCode: 'SOP-018',
    productCode: 'PRD-SOP-018',
    name: 'Kiki Crunch',
    category: 'Waffles',
    subCategory: 'Charcoal Waffle',
    image: `${W}/20.jpg`,
    description:
      'Crisp activated charcoal waffle topped with crushed Oreo cookies, chocolate fudge & creamy crunch.',
    notes: ['Charcoal Batter', 'Crushed Oreo', 'Fudge Drizzle'],
    prepTime: '5 mins',
    servingStyle: 'Freshly Baked Waffle',
    counterNote: 'Bold charcoal crust with cookie crunch',
  },
  {
    id: 'sig-wow-nutella',
    sopCode: 'SOP-019',
    productCode: 'PRD-SOP-019',
    name: 'Wow Nutella',
    category: 'Waffles',
    subCategory: 'Signature Waffle',
    image: `${W}/21.jpg`,
    description:
      'Warm crispy classic waffle generously coated in authentic Nutella hazelnut chocolate spread & almonds.',
    badge: 'Signature Hit',
    notes: ['White Batter', 'Authentic Nutella', 'Roasted Almonds'],
    prepTime: '5 mins',
    servingStyle: 'Freshly Baked Waffle',
    counterNote: 'All-time Pondicherry crowd favourite',
    featuredOnHome: true,
  },
  {
    id: 'sig-deathby-chocolate',
    sopCode: 'SOP-020',
    productCode: 'PRD-SOP-020',
    name: 'Deathby Chocolate',
    category: 'Waffles',
    subCategory: 'Signature Waffle',
    image: `${W}/9.jpg`,
    description:
      'Dark cocoa waffle loaded with dark fudge, chocolate chunks, almonds & fresh strawberries.',
    badge: 'Extra Indulgent',
    notes: ['Dark Batter', 'Dark Fudge', 'Almonds & Berry'],
    prepTime: '5–6 mins',
    servingStyle: 'Freshly Baked Waffle',
    counterNote: 'Pure chocolate overload',
  },
  {
    id: 'sig-celebrate-ferrero',
    sopCode: 'SOP-021',
    productCode: 'PRD-SOP-021',
    name: 'Celebrate With Ferrero',
    category: 'Waffles',
    subCategory: 'Signature Waffle',
    image: `${W}/14.jpg`,
    description:
      'Crisp golden waffle dressed in hazelnut cream and topped with Ferrero Rocher chocolates.',
    badge: 'Luxury Treat',
    notes: ['White Batter', 'Ferrero Rocher', 'Hazelnut Cream'],
    prepTime: '5–6 mins',
    servingStyle: 'Freshly Baked Waffle',
    counterNote: 'Celebration-grade hazelnut crunch',
  },
  {
    id: 'sig-freaking-sundae',
    sopCode: 'SOP-022',
    productCode: 'PRD-SOP-022',
    name: 'Freaking Sundae',
    category: 'Waffles',
    subCategory: 'Signature Waffle',
    image: `${W}/18.jpg`,
    description:
      'Signature dark-batter Belgian waffle crowned with cold vanilla ice cream, chocolate fudge & cookie crunch.',
    badge: 'Hot + Cold',
    notes: ['Dark Batter', 'Ice Cream Scoop', 'Loaded Fudge'],
    prepTime: '5–6 mins',
    servingStyle: 'Freshly Baked Waffle',
    counterNote: 'Signature hot waffle topped with cold scoop',
  },

  // ================= MINI PANCAKES (22 items -> SOP-023 to SOP-044) =================
  {
    id: 'mp-classic-honey',
    sopCode: 'SOP-023',
    productCode: 'PRD-SOP-023',
    name: 'Yummy Honey Mini Pancake',
    category: 'Mini Pancakes',
    subCategory: 'Classic Mini Pancake',
    image: `${P}/18.jpg`,
    description:
      'Bite-sized warm mini pancakes drizzled with golden honey and melted butter.',
    notes: ['White Batter', 'Pure Honey', 'Soft & Warm'],
    prepTime: '5 mins',
    servingStyle: 'Serving Platter',
    counterNote: 'Classic comfort bites for sharing',
  },
  {
    id: 'mp-classic-maple',
    sopCode: 'SOP-024',
    productCode: 'PRD-SOP-024',
    name: 'Maple Sweetness Mini Pancake',
    category: 'Mini Pancakes',
    subCategory: 'Classic Mini Pancake',
    image: '/assets/menu/extras/maple-pancakes.jpg',
    description:
      'Fluffy golden mini pancakes tossed in warm butter & silky maple syrup glaze.',
    notes: ['White Batter', 'Maple Glaze', 'Warm Butter'],
    prepTime: '5 mins',
    servingStyle: 'Serving Platter',
    counterNote: 'Soft mini pancakes with classic maple taste',
  },
  {
    id: 'mp-classic-butterscotch',
    sopCode: 'SOP-025',
    productCode: 'PRD-SOP-025',
    name: 'Crunchilicious Butterscotch Mini Pancake',
    category: 'Mini Pancakes',
    subCategory: 'Classic Mini Pancake',
    image: `${P}/4.jpg`,
    description:
      'Fluffy mini pancakes glazed in butterscotch sauce with caramelized crunch.',
    notes: ['White Batter', 'Butterscotch Glaze', 'Crunchy Bits'],
    prepTime: '5 mins',
    servingStyle: 'Serving Platter',
    counterNote: 'Sweet butterscotch tray',
  },
  {
    id: 'mp-classic-belgian-milk',
    sopCode: 'SOP-026',
    productCode: 'PRD-SOP-026',
    name: 'Belgian Chocolate Milk Mini Pancake',
    category: 'Mini Pancakes',
    subCategory: 'Classic Mini Pancake',
    image: `${P}/12.jpg`,
    description:
      'Bite-sized golden pancakes soaked in warm creamy Belgian milk chocolate.',
    badge: 'Kids Hit',
    notes: ['White Batter', 'Belgian Milk Choco', 'Warm Bites'],
    prepTime: '5 mins',
    servingStyle: 'Serving Platter',
    counterNote: 'Top-ordered mini pancake box',
  },
  {
    id: 'mp-classic-belgian-dark',
    sopCode: 'SOP-027',
    productCode: 'PRD-SOP-027',
    name: 'Belgian Chocolate Dark Mini Pancake',
    category: 'Mini Pancakes',
    subCategory: 'Classic Mini Pancake',
    image: `${P}/21.jpg`,
    description:
      'Fluffy golden pancakes dressed in rich glossy Belgian dark chocolate glaze.',
    notes: ['White Batter', 'Belgian Dark Choco', 'Rich Finish'],
    prepTime: '5 mins',
    servingStyle: 'Serving Platter',
    counterNote: 'Rich dark cocoa glaze',
  },
  {
    id: 'mp-classic-coffee',
    sopCode: 'SOP-028',
    productCode: 'PRD-SOP-028',
    name: 'The Great Coffee Mini Pancake',
    category: 'Mini Pancakes',
    subCategory: 'Classic Mini Pancake',
    image: `${P}/13.jpg`,
    description:
      'Warm bite-sized pancakes coated in aromatic espresso coffee cream drizzle.',
    notes: ['White Batter', 'Espresso Mocha', 'Aromatic'],
    prepTime: '5 mins',
    servingStyle: 'Serving Platter',
    counterNote: 'Smooth mocha glaze',
  },
  {
    id: 'mp-classic-snicker',
    sopCode: 'SOP-029',
    productCode: 'PRD-SOP-029',
    name: 'Grab A Snicker Mini Pancake',
    category: 'Mini Pancakes',
    subCategory: 'Classic Mini Pancake',
    image: `${P}/14.jpg`,
    description:
      'Chocolate-drizzled mini pancakes loaded with crunchy Snickers chunks & peanuts.',
    notes: ['White Batter', 'Snickers Pieces', 'Roasted Peanuts'],
    prepTime: '5–6 mins',
    servingStyle: 'Serving Platter',
    counterNote: 'Caramel peanut bite platter',
  },
  {
    id: 'mp-classic-kitkat',
    sopCode: 'SOP-030',
    productCode: 'PRD-SOP-030',
    name: 'KitKat Bites Mini Pancake',
    category: 'Mini Pancakes',
    subCategory: 'Classic Mini Pancake',
    image: `${P}/8.jpg`,
    description:
      'Warm mini pancakes smothered in chocolate & crispy crushed KitKat wafers.',
    notes: ['White Batter', 'KitKat Crunch', 'Choco Drizzle'],
    prepTime: '5–6 mins',
    servingStyle: 'Serving Platter',
    counterNote: 'Crunchy KitKat snack tray',
  },
  {
    id: 'mp-choco-overload-milk',
    sopCode: 'SOP-031',
    productCode: 'PRD-SOP-031',
    name: 'Overload Milk Chocolate',
    category: 'Mini Pancakes',
    subCategory: 'Chocolate Mini Pancake',
    image: `${P}/6.jpg`,
    description:
      'Dark cocoa batter mini pancakes loaded heavily in velvety milk chocolate.',
    notes: ['Dark Batter', 'Overload Milk Choco', 'Warm Bites'],
    prepTime: '5–6 mins',
    servingStyle: 'Serving Platter',
    counterNote: 'Dark batter + silky milk choco',
  },
  {
    id: 'mp-choco-overload-dark',
    sopCode: 'SOP-032',
    productCode: 'PRD-SOP-032',
    name: 'Overload Dark Chocolate',
    category: 'Mini Pancakes',
    subCategory: 'Chocolate Mini Pancake',
    image: `${P}/9.jpg`,
    description:
      'Dark batter mini pancakes double-drenched in rich bittersweet Belgian dark chocolate.',
    notes: ['Dark Batter', 'Pure Dark Choco', 'Intense Cocoa'],
    prepTime: '5–6 mins',
    servingStyle: 'Serving Platter',
    counterNote: 'Dense dark cocoa indulgence',
  },
  {
    id: 'mp-choco-dark-white',
    sopCode: 'SOP-033',
    productCode: 'PRD-SOP-033',
    name: 'Dark & White Fusion Mini Pancake',
    category: 'Mini Pancakes',
    subCategory: 'Chocolate Mini Pancake',
    image: `${P}/2.jpg`,
    description:
      'Warm dark chocolate pancakes with alternating dark & white chocolate ribbons.',
    notes: ['Dark Batter', 'Dark + White Choco', 'Share Tray'],
    prepTime: '5–6 mins',
    servingStyle: 'Serving Platter',
    counterNote: 'Two contrasting chocolates in one tray',
  },
  {
    id: 'mp-choco-double-delight',
    sopCode: 'SOP-034',
    productCode: 'PRD-SOP-034',
    name: 'Double Delight Mini Pancake',
    category: 'Mini Pancakes',
    subCategory: 'Chocolate Mini Pancake',
    image: `${P}/7.jpg`,
    description:
      'Bite-sized chocolate batter pancakes finished with striped milk & white chocolate.',
    badge: 'Bestseller',
    notes: ['Dark Batter', 'Milk + White Choco', 'Table Share'],
    prepTime: '5–6 mins',
    servingStyle: 'Serving Platter',
    counterNote: 'Crisp chocolate pancakes with twin glazes',
    featuredOnHome: true,
  },
  {
    id: 'mp-red-velvet',
    sopCode: 'SOP-035',
    productCode: 'PRD-SOP-035',
    name: 'Red Velvet Mini Pancake',
    category: 'Mini Pancakes',
    subCategory: 'Red & Fruit Mini Pancake',
    image: `${P}/17.jpg`,
    description:
      'Soft ruby red velvet mini pancakes finished with creamy white drizzle & strawberries.',
    notes: ['Red Velvet Batter', 'White Cream Glaze', 'Fresh Berries'],
    prepTime: '5–6 mins',
    servingStyle: 'Serving Platter',
    counterNote: 'Vibrant crimson mini pancakes',
  },
  {
    id: 'mp-cotton-candy',
    sopCode: 'SOP-036',
    productCode: 'PRD-SOP-036',
    name: 'Cotton Candy Mini Pancake',
    category: 'Mini Pancakes',
    subCategory: 'Red & Fruit Mini Pancake',
    image: '/assets/menu/extras/cotton-candy-pancakes.jpg',
    description:
      'Fluffy red velvet mini pancakes glazed with sweet pastel cotton candy cream & sprinkles.',
    badge: 'Kids Favorite',
    notes: ['Red Velvet Batter', 'Cotton Candy Glaze', 'Fun Treat'],
    prepTime: '5–6 mins',
    servingStyle: 'Serving Platter',
    counterNote: 'Sweet carnival-inspired mini pancakes',
  },
  {
    id: 'mp-berries-in-blue',
    sopCode: 'SOP-037',
    productCode: 'PRD-SOP-037',
    name: 'Berries In Blue Mini Pancake',
    category: 'Mini Pancakes',
    subCategory: 'Red & Fruit Mini Pancake',
    image: `${P}/20.jpg`,
    description:
      'Warm classic mini pancakes dressed in glossy tangy-sweet blueberry compote & fresh blueberries.',
    notes: ['White Batter', 'Blueberry Compote', 'Fruity & Fresh'],
    prepTime: '5–6 mins',
    servingStyle: 'Serving Platter',
    counterNote: 'Fresh berry platter favorite',
  },
  {
    id: 'mp-strawberry-goodness',
    sopCode: 'SOP-038',
    productCode: 'PRD-SOP-038',
    name: 'Strawberry Goodness Mini Pancake',
    category: 'Mini Pancakes',
    subCategory: 'Red & Fruit Mini Pancake',
    image: `${P}/19.jpg`,
    description:
      'Fluffy golden mini pancakes drizzled in lush strawberry glaze & berry slices.',
    notes: ['White Batter', 'Strawberry Compote', 'Light & Sweet'],
    prepTime: '5–6 mins',
    servingStyle: 'Serving Platter',
    counterNote: 'Fresh berry glaze',
  },
  {
    id: 'mp-charcoal-biscoff',
    sopCode: 'SOP-039',
    productCode: 'PRD-SOP-039',
    name: 'Biscoff Cookie Mini Pancake',
    category: 'Mini Pancakes',
    subCategory: 'Charcoal Mini Pancake',
    image: `${P}/3.jpg`,
    description:
      'Activated charcoal mini pancakes drenched in Lotus Biscoff butter & biscuit chunks.',
    badge: 'Signature',
    notes: ['Charcoal Batter', 'Lotus Biscoff', 'Cookie Crumble'],
    prepTime: '5–6 mins',
    servingStyle: 'Serving Platter',
    counterNote: 'Signature charcoal bite box',
  },
  {
    id: 'mp-charcoal-kiki',
    sopCode: 'SOP-040',
    productCode: 'PRD-SOP-040',
    name: 'Kiki Crunch Mini Pancake',
    category: 'Mini Pancakes',
    subCategory: 'Charcoal Mini Pancake',
    image: `${P}/15.jpg`,
    description:
      'Dark charcoal mini pancakes finished with creamy white glaze & crushed Oreo crunch.',
    notes: ['Charcoal Batter', 'Oreo Crunch', 'White Chocolate'],
    prepTime: '5–6 mins',
    servingStyle: 'Serving Platter',
    counterNote: 'Bold dark pancakes + crisp Oreo',
  },
  {
    id: 'mp-sig-nutella',
    sopCode: 'SOP-041',
    productCode: 'PRD-SOP-041',
    name: 'Wow Nutella Mini Pancake',
    category: 'Mini Pancakes',
    subCategory: 'Signature Mini Pancake',
    image: `${P}/11.jpg`,
    description:
      'Warm classic mini pancakes coated generously in warm Nutella hazelnut chocolate.',
    badge: 'Crowd Hit',
    notes: ['White Batter', 'Authentic Nutella', 'Share Size'],
    prepTime: '5–6 mins',
    servingStyle: 'Serving Platter',
    counterNote: 'Pure hazelnut Nutella indulgence',
  },
  {
    id: 'mp-sig-deathby',
    sopCode: 'SOP-042',
    productCode: 'PRD-SOP-042',
    name: 'Death By Chocolate Mini Pancake',
    category: 'Mini Pancakes',
    subCategory: 'Signature Mini Pancake',
    image: `${P}/1.jpg`,
    description:
      'Dark chocolate mini pancakes drowned in dark chocolate fudge & triple choco bits.',
    notes: ['Dark Batter', 'Dark Fudge', 'Triple Choco'],
    prepTime: '5–6 mins',
    servingStyle: 'Serving Platter',
    counterNote: 'Ultra-rich mini platter',
  },
  {
    id: 'mp-sig-ferrero',
    sopCode: 'SOP-043',
    productCode: 'PRD-SOP-043',
    name: 'Celebrate With Ferrero Mini Pancake',
    category: 'Mini Pancakes',
    subCategory: 'Signature Mini Pancake',
    image: `${P}/10.jpg`,
    description:
      'Warm white-batter mini pancakes topped with hazelnut chocolate spread & Ferrero Rocher treats.',
    badge: 'Premium',
    notes: ['White Batter', 'Ferrero Rocher', 'Hazelnut Glaze'],
    prepTime: '6 mins',
    servingStyle: 'Serving Platter',
    counterNote: 'Rich hazelnut wafer finish',
  },
  {
    id: 'mp-sig-freaking-sundae',
    sopCode: 'SOP-044',
    productCode: 'PRD-SOP-044',
    name: 'Freaking Sundae Mini Pancake',
    category: 'Mini Pancakes',
    subCategory: 'Signature Mini Pancake',
    image: `${P}/16.jpg`,
    description:
      'Warm dark-batter mini pancakes crowned with a chilled ice cream scoop, fudge & dark crunch.',
    badge: 'Hot + Cold',
    notes: ['Dark Batter', 'Vanilla Scoop', 'Warm + Cold'],
    prepTime: '6 mins',
    servingStyle: 'Serving Platter',
    counterNote: 'Hot pancakes + cold scoop',
  },

  // ================= WAFFLE SUNDAES (6 items -> SOP-045 to SOP-050) =================
  {
    id: 'sundae-belgian-choco',
    sopCode: 'SOP-045',
    productCode: 'PRD-SOP-045',
    name: 'Belgian Chocolate Sundae',
    category: 'Waffle Sundaes',
    subCategory: 'Waffle Sundae',
    image: `${S}/5.jpg`,
    description:
      'Signature Waffle Island sundae jar layered with Belgian milk & dark chocolate chunks, crisp waffle bites, ice cream & wafer roll.',
    badge: 'Hot + Cold',
    notes: ['Milk + Dark Choco', 'Ice Cream Scoop', 'Crisp Wafer Roll'],
    prepTime: '5–6 mins',
    servingStyle: 'Sundae Jar',
    counterNote: 'Layered rich chocolate waffle jar',
  },
  {
    id: 'sundae-lotus-biscoff',
    sopCode: 'SOP-046',
    productCode: 'PRD-SOP-046',
    name: 'Lotus Biscoff Sundae',
    category: 'Waffle Sundaes',
    subCategory: 'Waffle Sundae',
    image: `${S}/12.jpg`,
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
    id: 'sundae-death-by-choco',
    sopCode: 'SOP-047',
    productCode: 'PRD-SOP-047',
    name: 'Death by Chocolate Sundae',
    category: 'Waffle Sundaes',
    subCategory: 'Waffle Sundae',
    image: `${S}/2.jpg`,
    description:
      'Rich chocolate waffle & brownie pieces layered with ice cream, dark + white chocolate design & thick Belgian cocoa fudge.',
    badge: 'Loaded Jar',
    notes: ['Dark + White Choco', 'Chilled Ice Cream', 'Dark Cocoa Fudge'],
    prepTime: '5–6 mins',
    servingStyle: 'Sundae Jar',
    counterNote: 'Loaded multi-texture sundae',
  },
  {
    id: 'sundae-oreo-cookie',
    sopCode: 'SOP-048',
    productCode: 'PRD-SOP-048',
    name: 'Oreo Cookie Sundae',
    category: 'Waffle Sundaes',
    subCategory: 'Waffle Sundae',
    image: `${S}/7.jpg`,
    description:
      'Crushed Oreo cookies folded through warm waffle chunks, chilled cream & Belgian fudge sauce.',
    notes: ['Oreo Cookies', 'Fudge Sauce', 'Cookie Crumble'],
    prepTime: '5–6 mins',
    servingStyle: 'Sundae Jar',
    counterNote: 'Cookies & cream crunch',
  },
  {
    id: 'sundae-fruit',
    sopCode: 'SOP-049',
    productCode: 'PRD-SOP-049',
    name: 'Fruit Sundae',
    category: 'Waffle Sundaes',
    subCategory: 'Waffle Sundae',
    image: `${S}/6.jpg`,
    description:
      'Refreshing Waffle Island jar combining blueberry compote, whipped cream, cherry topper & crisp waffle bites.',
    notes: ['Blueberry Compote', 'Chilled Scoop', 'Whipped Cream'],
    prepTime: '5–6 mins',
    servingStyle: 'Sundae Jar',
    counterNote: 'Fruity, bright & sweet',
  },
  {
    id: 'sundae-brownie',
    sopCode: 'SOP-050',
    productCode: 'PRD-SOP-050',
    name: 'Brownie Sundae',
    category: 'Waffle Sundaes',
    subCategory: 'Waffle Sundae',
    image: `${S}/11.jpg`,
    description:
      'Double dessert magic—warm fudge brownie chunks paired with crisp waffle pieces, cold ice cream & fudge.',
    badge: 'Bestseller',
    notes: ['Warm Brownie Chunks', 'Waffle Bites', 'Hot Fudge'],
    prepTime: '5–6 mins',
    servingStyle: 'Sundae Jar',
    counterNote: 'Warm brownie + cold scoop',
  },

  // ================= BROWNIES (9 items -> SOP-051 to SOP-059) =================
  {
    id: 'brownie-fudge',
    sopCode: 'SOP-051',
    productCode: 'PRD-SOP-051',
    name: 'Brownie Fudge',
    category: 'Brownies',
    subCategory: 'Brownies',
    image: `${B}/3.jpg`,
    description:
      'Classic dense dark-cocoa fudge brownie baked with roasted nuts & warm fudge finish.',
    notes: ['Warm Brownie', 'Roasted Nuts', 'Pure Fudge'],
    prepTime: '3–4 mins',
    servingStyle: 'Plated Dessert',
    counterNote: 'Rich nutty brownie classic',
  },
  {
    id: 'brownie-lotus-biscoff',
    sopCode: 'SOP-052',
    productCode: 'PRD-SOP-052',
    name: 'Lotus Biscoff Brownie',
    category: 'Brownies',
    subCategory: 'Brownies',
    image: `${B}/1.jpg`,
    description:
      'Warm cocoa fudge brownie generously topped with caramelized Lotus Biscoff spread & crunchy whole biscuits.',
    badge: 'Bestseller',
    notes: ['Warm Brownie', 'Lotus Biscoff', 'Biscuit Crumble'],
    prepTime: '4 mins',
    servingStyle: 'Plated Dessert',
    counterNote: 'Caramelized cookie + warm cocoa',
    featuredOnHome: true,
  },
  {
    id: 'brownie-nutella',
    sopCode: 'SOP-053',
    productCode: 'PRD-SOP-053',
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
    sopCode: 'SOP-054',
    productCode: 'PRD-SOP-054',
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
    sopCode: 'SOP-055',
    productCode: 'PRD-SOP-055',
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
  {
    id: 'brownie-white-choco',
    sopCode: 'SOP-056',
    productCode: 'PRD-SOP-056',
    name: 'White Chocolate Brownie',
    category: 'Brownies',
    subCategory: 'Brownies',
    image: `${B}/2.jpg`,
    description:
      'Warm dark chocolate brownie drizzled abundantly with smooth sweet white Belgian chocolate.',
    notes: ['Dark Cocoa Base', 'White Choco Glaze', 'Served Warm'],
    prepTime: '4 mins',
    servingStyle: 'Plated Dessert',
    counterNote: 'Silky white chocolate contrast',
  },
  {
    id: 'brownie-dark-choco',
    sopCode: 'SOP-057',
    productCode: 'PRD-SOP-057',
    name: 'Dark Chocolate Brownie',
    category: 'Brownies',
    subCategory: 'Brownies',
    image: `${B}/4.jpg`,
    description:
      'Deep bittersweet Belgian dark chocolate poured over a warm dense cocoa brownie.',
    notes: ['Dark Chocolate', 'Rich Cocoa', 'Intense Flavor'],
    prepTime: '4 mins',
    servingStyle: 'Plated Dessert',
    counterNote: 'Bold bittersweet finish',
  },
  {
    id: 'brownie-milk-choco',
    sopCode: 'SOP-058',
    productCode: 'PRD-SOP-058',
    name: 'Milk Chocolate Brownie',
    category: 'Brownies',
    subCategory: 'Brownies',
    image: `${B}/6.jpg`,
    description:
      'Soft warm fudge brownie smothered in smooth, comforting Belgian milk chocolate.',
    notes: ['Warm Brownie', 'Belgian Milk Choco', 'Soft Center'],
    prepTime: '4 mins',
    servingStyle: 'Plated Dessert',
    counterNote: 'Creamy milk chocolate finish',
  },
  {
    id: 'brownie-deathby-choco',
    sopCode: 'SOP-059',
    productCode: 'PRD-SOP-059',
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

  // ================= MILKSHAKES (10 items -> SOP-060 to SOP-069) =================
  {
    id: 'milkshake-belgian-choco',
    sopCode: 'SOP-060',
    productCode: 'PRD-SOP-060',
    name: 'Belgian Chocolate Milkshake',
    category: 'Milkshakes',
    subCategory: 'Milkshakes',
    image: `${M}/1.jpg`,
    description:
      'Chilled Belgian chocolate spun with creamy cold milk into a silky, crowd-pleasing shake.',
    badge: 'Classic Chilled',
    notes: ['Chilled Milk', 'Belgian Chocolate', 'Smooth Blend'],
    prepTime: '3–4 mins',
    servingStyle: 'Chilled Shake Bottle/Cup',
    counterNote: 'Blended fresh to order',
  },
  {
    id: 'milkshake-strawberry',
    sopCode: 'SOP-061',
    productCode: 'PRD-SOP-061',
    name: 'Strawberry Milkshake',
    category: 'Milkshakes',
    subCategory: 'Milkshakes',
    image: `${M}/2.jpg`,
    description:
      'Refreshing strawberry berry compote blended smooth with chilled creamy milk.',
    notes: ['Strawberry Compote', 'Chilled Milk', 'Fruity Finish'],
    prepTime: '3–4 mins',
    servingStyle: 'Chilled Shake Bottle/Cup',
    counterNote: 'Sweet & refreshing berry shake',
  },
  {
    id: 'milkshake-blueberry',
    sopCode: 'SOP-062',
    productCode: 'PRD-SOP-062',
    name: 'Blueberry Milkshake',
    category: 'Milkshakes',
    subCategory: 'Milkshakes',
    image: `${M}/3.jpg`,
    description:
      'Tangy-sweet blueberry fruit crush whisked into chilled creamy milk.',
    notes: ['Blueberry Crush', 'Chilled Milk', 'Creamy Berry'],
    prepTime: '3–4 mins',
    servingStyle: 'Chilled Shake Bottle/Cup',
    counterNote: 'Light violet berry shake',
  },
  {
    id: 'milkshake-kitkat',
    sopCode: 'SOP-063',
    productCode: 'PRD-SOP-063',
    name: 'KitKat Milkshake',
    category: 'Milkshakes',
    subCategory: 'Milkshakes',
    image: `${M}/4.jpg`,
    description:
      'Crispy KitKat chocolate wafer blended into chilled creamy milk with chocolate drizzle.',
    notes: ['KitKat Wafers', 'Chocolate Milk', 'Crunchy Swirl'],
    prepTime: '3–4 mins',
    servingStyle: 'Chilled Shake Bottle/Cup',
    counterNote: 'Crisp wafer twist in a chilled glass',
  },
  {
    id: 'milkshake-nutella',
    sopCode: 'SOP-064',
    productCode: 'PRD-SOP-064',
    name: 'Nutella Milkshake',
    category: 'Milkshakes',
    subCategory: 'Milkshakes',
    image: `${M}/5.jpg`,
    description:
      'Authentic roasted hazelnut Nutella cocoa spread spun smoothly into chilled milk.',
    badge: 'Fan Favorite',
    notes: ['Pure Nutella', 'Hazelnut Cocoa', 'Chilled Milk'],
    prepTime: '3–4 mins',
    servingStyle: 'Chilled Shake Bottle/Cup',
    counterNote: 'Silky hazelnut chocolate shake',
  },
  {
    id: 'milkshake-biscoff',
    sopCode: 'SOP-065',
    productCode: 'PRD-SOP-065',
    name: 'Lotus Biscoff Milkshake',
    category: 'Milkshakes',
    subCategory: 'Milkshakes',
    image: `${M}/6.jpg`,
    description:
      'Caramelized Lotus Biscoff cookie butter blended with chilled milk & biscuit crumbs.',
    badge: 'Bestseller',
    notes: ['Lotus Biscoff', 'Cookie Butter', 'Chilled Blend'],
    prepTime: '3–4 mins',
    servingStyle: 'Chilled Shake Bottle/Cup',
    counterNote: 'Signature spiced caramel shake',
  },
  {
    id: 'milkshake-oreo',
    sopCode: 'SOP-066',
    productCode: 'PRD-SOP-066',
    name: 'Oreo Milkshake',
    category: 'Milkshakes',
    subCategory: 'Milkshakes',
    image: `${M}/7.jpg`,
    description:
      'Crunchy crushed Oreo cookies whipped with chilled creamy milk & cocoa swirl.',
    notes: ['Oreo Cookies', 'Cookies & Cream', 'Chilled Milk'],
    prepTime: '3–4 mins',
    servingStyle: 'Chilled Shake Bottle/Cup',
    counterNote: 'Cookies & cream classic',
  },
  {
    id: 'milkshake-brownie',
    sopCode: 'SOP-067',
    productCode: 'PRD-SOP-067',
    name: 'Brownie Milkshake',
    category: 'Milkshakes',
    subCategory: 'Milkshakes',
    image: `${M}/8.jpg`,
    description:
      'Fudgy house-baked chocolate brownie chunks blended into chilled chocolate milk.',
    notes: ['Brownie Chunks', 'Chilled Cocoa', 'Rich Finish'],
    prepTime: '4 mins',
    servingStyle: 'Chilled Shake Bottle/Cup',
    counterNote: 'Dessert brownie in every sip',
  },
  {
    id: 'milkshake-mango',
    sopCode: 'SOP-068',
    productCode: 'PRD-SOP-068',
    name: 'Mango Milkshake',
    category: 'Milkshakes',
    subCategory: 'Milkshakes',
    image: `${M}/9.jpg`,
    description:
      'Ripe golden tropical mango pulp blended chilled with creamy cold milk.',
    notes: ['Mango Pulp', 'Tropical Sweet', 'Chilled Milk'],
    prepTime: '3–4 mins',
    servingStyle: 'Chilled Shake Bottle/Cup',
    counterNote: 'Sunny Pondicherry coastal mango shake',
  },
  {
    id: 'milkshake-cold-coffee',
    sopCode: 'SOP-069',
    productCode: 'PRD-SOP-069',
    name: 'Cold Coffee Milkshake',
    category: 'Milkshakes',
    subCategory: 'Milkshakes',
    image: `${M}/10.jpg`,
    description:
      'Fragrant roasted coffee whipped chilled with milk & chocolate drizzle for an afternoon pick-me-up.',
    notes: ['Roasted Coffee', 'Chilled Milk', 'Frothy Top'],
    prepTime: '3–4 mins',
    servingStyle: 'Chilled Shake Bottle/Cup',
    counterNote: 'Classic café cold coffee',
  },

  // ================= THICKSHAKES (8 items -> SOP-070 to SOP-077) =================
  {
    id: 'thickshake-belgian-choco',
    sopCode: 'SOP-070',
    productCode: 'PRD-SOP-070',
    name: 'Belgian Chocolate Thickshake',
    category: 'Thickshakes',
    subCategory: 'Thickshakes',
    image: `${T}/1.jpg`,
    description:
      'Extra-thick Belgian dark & milk chocolate spun with ice cream into a spoonable cocoa shake.',
    badge: 'Signature Shake',
    notes: ['Belgian Chocolate', 'Extra Thick Blend', 'Creamy Ice Cream'],
    prepTime: '4 mins',
    servingStyle: 'Chilled Thickshake',
    counterNote: 'Rich velvety Belgian chocolate',
  },
  {
    id: 'thickshake-strawberry',
    sopCode: 'SOP-071',
    productCode: 'PRD-SOP-071',
    name: 'Strawberry Thickshake',
    category: 'Thickshakes',
    subCategory: 'Thickshakes',
    image: `${T}/2.jpg`,
    description:
      'Lusty strawberry compote whipped ultra-thick with chilled cream & ice cream.',
    notes: ['Strawberry Berry', 'Extra Creamy', 'Served Chilled'],
    prepTime: '4 mins',
    servingStyle: 'Chilled Thickshake',
    counterNote: 'Cool pink berry thickshake',
  },
  {
    id: 'thickshake-blueberry',
    sopCode: 'SOP-072',
    productCode: 'PRD-SOP-072',
    name: 'Blueberry Thickshake',
    category: 'Thickshakes',
    subCategory: 'Thickshakes',
    image: `${T}/3.jpg`,
    description:
      'Bright tangy-sweet blueberry swirl whipped thick with rich cream.',
    notes: ['Blueberry Crush', 'Spoonable Texture', 'Served Chilled'],
    prepTime: '4 mins',
    servingStyle: 'Chilled Thickshake',
    counterNote: 'Smooth berry velvet shake',
  },
  {
    id: 'thickshake-kitkat',
    sopCode: 'SOP-073',
    productCode: 'PRD-SOP-073',
    name: 'KitKat Thickshake',
    category: 'Thickshakes',
    subCategory: 'Thickshakes',
    image: `${T}/4.jpg`,
    description:
      'Crisp KitKat bars blended into a thick chocolate shake finished with wafer crumble.',
    notes: ['KitKat Bites', 'Belgian Cocoa', 'Extra Thick'],
    prepTime: '4 mins',
    servingStyle: 'Chilled Thickshake',
    counterNote: 'Crunchy wafer bits in thick chocolate',
  },
  {
    id: 'thickshake-nutella',
    sopCode: 'SOP-074',
    productCode: 'PRD-SOP-074',
    name: 'Nutella Thickshake',
    category: 'Thickshakes',
    subCategory: 'Thickshakes',
    image: `${T}/5.jpg`,
    description:
      'Rich hazelnut Nutella spun thick with vanilla cream & roasted cocoa swirl.',
    badge: 'Fan Favorite',
    notes: ['Authentic Nutella', 'Hazelnut Cream', 'Extra Thick'],
    prepTime: '4 mins',
    servingStyle: 'Chilled Thickshake',
    counterNote: 'Rich nutty Nutella indulgence',
  },
  {
    id: 'thickshake-biscoff',
    sopCode: 'SOP-075',
    productCode: 'PRD-SOP-075',
    name: 'Lotus Biscoff Thickshake',
    category: 'Thickshakes',
    subCategory: 'Thickshakes',
    image: `${T}/6.jpg`,
    description:
      'Caramelized Lotus Biscoff cookie spread spun thick with cream & biscuit crunch.',
    badge: 'Bestseller',
    notes: ['Lotus Biscoff', 'Cookie Crumble', 'Extra Thick'],
    prepTime: '4 mins',
    servingStyle: 'Chilled Thickshake',
    counterNote: 'Spiced caramel Biscoff thickshake',
  },
  {
    id: 'thickshake-oreo',
    sopCode: 'SOP-076',
    productCode: 'PRD-SOP-076',
    name: 'Oreo Thickshake',
    category: 'Thickshakes',
    subCategory: 'Thickshakes',
    image: `${T}/7.jpg`,
    description:
      'Loaded Oreo biscuit cookies spun into a dense cookies-and-cream thickshake.',
    notes: ['Oreo Cookies', 'Cookies & Cream', 'Extra Thick'],
    prepTime: '4 mins',
    servingStyle: 'Chilled Thickshake',
    counterNote: 'Classic thick Oreo shake',
  },
  {
    id: 'thickshake-brownie',
    sopCode: 'SOP-077',
    productCode: 'PRD-SOP-077',
    name: 'Brownie Thickshake',
    category: 'Thickshakes',
    subCategory: 'Thickshakes',
    image: `${T}/8.jpg`,
    description:
      'Rich dark fudge brownie pieces blended into an ultra-thick Belgian cocoa shake.',
    notes: ['Fudge Brownie', 'Dark Cocoa', 'Extra Thick'],
    prepTime: '4 mins',
    servingStyle: 'Chilled Thickshake',
    counterNote: 'Liquid brownie indulgence',
  },

  // ================= MOJITOS (3 items -> SOP-078 to SOP-080) =================
  {
    id: 'mojito-virgin',
    sopCode: 'SOP-078',
    productCode: 'PRD-SOP-078',
    name: 'Virgin Mojito',
    category: 'Mojitos',
    subCategory: 'Mojitos & Coolers',
    image: `${J}/1.jpg`,
    description:
      'Crisp chilled lime & fresh muddled mint virgin mojito sparkling with cool citrus fizz.',
    notes: ['Fresh Mint', 'Zesty Lime', 'Chilled Fizz'],
    prepTime: '3 mins',
    servingStyle: 'Chilled Cooler Glass',
    counterNote: 'Classic coastal citrus refresher',
  },
  {
    id: 'mojito-blue',
    sopCode: 'SOP-079',
    productCode: 'PRD-SOP-079',
    name: 'Blue Mojito',
    category: 'Mojitos',
    subCategory: 'Mojitos & Coolers',
    image: `${J}/2.jpg`,
    description:
      'Vibrant Pondicherry ocean-blue curacao mojito muddled with fresh mint & sparkling lemon fizz.',
    badge: 'Coastal Cooler',
    notes: ['Blue Curacao', 'Fresh Mint', 'Sparkling Citrus'],
    prepTime: '3 mins',
    servingStyle: 'Chilled Cooler Glass',
    counterNote: 'Cool blue refresher to pair with warm waffles',
  },
  {
    id: 'mojito-lemon-ice-tea',
    sopCode: 'SOP-080',
    productCode: 'PRD-SOP-080',
    name: 'Lemon Ice Tea',
    category: 'Mojitos',
    subCategory: 'Mojitos & Coolers',
    image: `${J}/3.jpg`,
    description:
      'Chilled brewed black tea infused with zesty fresh lemon & crisp ice cubes.',
    notes: ['Brewed Ice Tea', 'Zesty Lemon', 'Served Over Ice'],
    prepTime: '3 mins',
    servingStyle: 'Chilled Cooler Glass',
    counterNote: 'Clean citrus iced refreshment',
  },

  // ================= TARTOR TOTS (2 items -> SOP-081 to SOP-082) =================
  {
    id: 'tots-peri-peri',
    sopCode: 'SOP-081',
    productCode: 'PRD-SOP-081',
    name: 'Peri Peri Tots',
    category: 'Tartor Tots',
    subCategory: 'Savory Bites',
    image: `${TT}/1.jpg`,
    description:
      'Golden crispy potato tots tossed hot in zesty house peri-peri spice blend.',
    badge: 'Spicy Crunch',
    notes: ['Crispy Potato Tots', 'Peri Peri Spice', 'Savory Side'],
    prepTime: '4–5 mins',
    servingStyle: 'Hot Savory Basket',
    counterNote: 'Crisp savory balance between waffles',
  },
  {
    id: 'tots-bbq',
    sopCode: 'SOP-082',
    productCode: 'PRD-SOP-082',
    name: 'BBQ Tots',
    category: 'Tartor Tots',
    subCategory: 'Savory Bites',
    image: `${TT}/2.jpg`,
    description:
      'Crunchy golden potato tots glazed with smoky-sweet barbecue seasoning.',
    notes: ['Crispy Potato Tots', 'Smoky BBQ', 'Served Hot'],
    prepTime: '4–5 mins',
    servingStyle: 'Hot Savory Basket',
    counterNote: 'Warm smoky-sweet snack bite',
  },

  // ================= WAFFLE CAKES (3 items -> SOP-083 to SOP-085) =================
  {
    id: 'cake-red-velvet',
    sopCode: 'SOP-083',
    productCode: 'PRD-SOP-083',
    name: 'Red Velvet Waffle Cake',
    category: 'Waffle Cakes',
    subCategory: 'Waffle Cakes',
    image: '/assets/menu/cakes/red-velvet.jpg',
    description:
      'Celebration-sized crimson red velvet waffle cake layered with velvety white chocolate cream.',
    badge: 'Party Cake',
    notes: ['Red Batter', 'White Cream Layers', 'Celebration Size'],
    prepTime: '8 mins',
    servingStyle: 'Full Waffle Cake',
    counterNote: 'Made fresh to order for birthdays & parties',
  },
  {
    id: 'cake-kitkat',
    sopCode: 'SOP-084',
    productCode: 'PRD-SOP-084',
    name: 'Kit Kat Waffle Cake',
    category: 'Waffle Cakes',
    subCategory: 'Waffle Cakes',
    image: '/assets/menu/cakes/kitkat.jpg',
    description:
      'Layered crisp white-batter waffle cake coated in Belgian chocolate & crunchy KitKat fingers.',
    notes: ['White Batter', 'KitKat Crunch', 'Melted Chocolate'],
    prepTime: '8 mins',
    servingStyle: 'Full Waffle Cake',
    counterNote: 'Crunchy celebration centerpiece',
  },
  {
    id: 'cake-death-by-choco',
    sopCode: 'SOP-085',
    productCode: 'PRD-SOP-085',
    name: 'Death By Chocolate Waffle Cake',
    category: 'Waffle Cakes',
    subCategory: 'Waffle Cakes',
    image: '/assets/menu/cakes/deathby-chocolate.jpg',
    description:
      'Ultimate multi-layered dark cocoa waffle cake drenched in rich dark Belgian chocolate fudge.',
    badge: 'Ultimate Choco',
    notes: ['Dark Batter', 'Triple Choco Fudge', 'Shareable Cake'],
    prepTime: '8 mins',
    servingStyle: 'Full Waffle Cake',
    counterNote: 'Heavy cocoa celebration waffle cake',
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
  swiggyUrl: string;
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
    swiggyUrl: 'https://www.swiggy.com/city/pondicherry/waffle-island-kamala-murugaiyan-avenue-mc-road-rest1103843',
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
    swiggyUrl: 'https://www.swiggy.com/city/pondicherry/waffle-island-mission-street-heritage-town-rest627944',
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
    swiggyUrl: 'https://www.swiggy.com/city/pondicherry/waffle-island-beach-outlet-white-town-puducherry-rest518613',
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
    swiggyUrl: 'https://www.swiggy.com/city/pondicherry/waffle-island-kottakuppam-white-town-rest1347213',
    googleQuery: 'Waffle Island Kottakuppam Puducherry',
    status: 'Open Daily • Kottakuppam ECR',
  },
];

export interface StaticGoogleReview {
  id: string;
  outletId: 'kirumampakkam' | 'mission-street' | 'beach' | 'kottakuppam';
  author: string;
  meta: string;
  rating: number;
  timeAgo: string;
  avatarBg: string;
  text: string;
  outletTag: string;
}

export const OUTLET_REVIEW_SUMMARY: Record<
  'kirumampakkam' | 'mission-street' | 'beach' | 'kottakuppam',
  { rating: number; reviewCount: number }
> = {
  kirumampakkam: { rating: 4.8, reviewCount: 218 },
  'mission-street': { rating: 4.7, reviewCount: 496 },
  beach: { rating: 4.8, reviewCount: 600 },
  kottakuppam: { rating: 4.9, reviewCount: 122 },
};

// Real branch-specific Google Maps reviews collected from each outlet's Google Maps listing
export const STATIC_GOOGLE_REVIEWS: StaticGoogleReview[] = [
  // ---- Kirumampakkam / MGMC (ECR) ----
  {
    id: 'gr-krm-krishna',
    outletId: 'kirumampakkam',
    outletTag: 'Kirumampakkam • ECR',
    author: 'Krishna Kumar',
    meta: 'Google Review · 7 reviews · 4 photos',
    rating: 5,
    timeAgo: '4 months ago',
    avatarBg: '#1A66FF',
    text: 'Nice friendly person served me the best thick shake and waffle! Here after my go to spot!',
  },
  {
    id: 'gr-krm-alex',
    outletId: 'kirumampakkam',
    outletTag: 'Kirumampakkam • ECR',
    author: 'alex joe',
    meta: 'Google Review · 3 reviews · 2 photos',
    rating: 5,
    timeAgo: '3 weeks ago',
    avatarBg: '#0EA5E9',
    text: 'All the dishes we tried was awesome. Had a great experience🥰',
  },
  {
    id: 'gr-krm-ajeeth',
    outletId: 'kirumampakkam',
    outletTag: 'Kirumampakkam • ECR',
    author: 'Ajeeth Hary',
    meta: 'Local Guide · 9 reviews · 12 photos',
    rating: 5,
    timeAgo: 'a year ago',
    avatarBg: '#D97706',
    text: 'Had an amazing time at Waffle Island! The waffles were super tasty and freshly made. The atmosphere was cozy and perfect for hanging out. Really enjoyed the vibe and had a great experience with my friends. Everyone must visit and enjoy with your friends! Definitely coming back again!',
  },

  // ---- Mission Street Outlet (Heritage Town) ----
  {
    id: 'gr-ms-chithu',
    outletId: 'mission-street',
    outletTag: 'Mission Street',
    author: 'Chithu Chithu',
    meta: 'Google Review · 1 review',
    rating: 5,
    timeAgo: '2 weeks ago',
    avatarBg: '#D84315',
    text: 'Had a wonderful experience at Waffle Island. The waffles were delicious, fresh and perfectly crispy. Loved the taste, ambience and friendly service. Definitely a must-visit place for waffle lovers. Will visit again',
  },
  {
    id: 'gr-ms-gajini',
    outletId: 'mission-street',
    outletTag: 'Mission Street',
    author: 'Gajini',
    meta: 'Google Review · 2 reviews',
    rating: 5,
    timeAgo: '3 months ago',
    avatarBg: '#1A66FF',
    text: 'Absolutely loved the waffles! Fresh, crispy on the outside and soft inside, with amazing toppings and great presentation. The taste was delicious and the service was excellent. Definitely worth trying—will visit again the waffle island ❤️',
  },
  {
    id: 'gr-ms-raghavendra',
    outletId: 'mission-street',
    outletTag: 'Mission Street',
    author: 'raghavendra kanchan',
    meta: 'Local Guide · 86 reviews · 327 photos',
    rating: 4,
    timeAgo: '3 years ago',
    avatarBg: '#475569',
    text: 'Place was neat and ambience was good. Waffles not so good though. Ordered Red Velvet and Death by Chocolate waffles. Both were not that great as the red velvet seemed over sweet. Compared between the two, the Death by Chocolate was better. No hand wash area, had to clean the hands outside:D Staff was helpful.',
  },

  // ---- Beach Outlet (South Boulevard / Rock Beach) ----
  {
    id: 'gr-beach-sriram',
    outletId: 'beach',
    outletTag: 'Beach Outlet',
    author: 'Sriram Mani',
    meta: 'Google Review · 1 review',
    rating: 5,
    timeAgo: 'a week ago',
    avatarBg: '#E65100',
    text: 'Highly recommended store. In this Rock beach shop waffle island the all staff are very friendly. Cluny school kids all time favourite shop. Staff are courteous and well mannered to handle kids and all type of customers. Kanimozhi ma’am - female staff is very friendly even though she is differently challenged, she always keep smiling face and handle customers with grace.',
  },
  {
    id: 'gr-beach-thajuna',
    outletId: 'beach',
    outletTag: 'Beach Outlet',
    author: 'Thajuna Rafeek',
    meta: 'Google Review · 3 reviews · 1 photo',
    rating: 5,
    timeAgo: '2 months ago',
    avatarBg: '#0284C7',
    text: 'Very nice customer service💛and the waffles was so so so good,delicious and finger licking good 😋',
  },
  {
    id: 'gr-beach-om',
    outletId: 'beach',
    outletTag: 'Beach Outlet',
    author: 'Om Waghmare',
    meta: 'Local Guide · 43 reviews · 118 photos',
    rating: 4,
    timeAgo: 'a year ago',
    avatarBg: '#6D685F',
    text: 'Waffle Island is a cozy little place with a clean, bright blue-and-white interior that feels welcoming the moment you walk in. The staff is friendly, quick, and they prepare everything fresh right in front of you. The waffles we ordered were warm, crispy, and full of flavour — honestly delicious and worth the price. The shop is small but well-maintained, and the whole vibe is simple yet pleasant. I also liked how neatly the counter and seating area were arranged, giving the place a tidy and organised look. It’s a perfect spot to stop by with friends or take a quick sweet break during the day. Overall, a lovely experience and definitely a place I’d love to visit again!',
  },
  {
    id: 'gr-beach-aslam',
    outletId: 'beach',
    outletTag: 'Beach Outlet',
    author: 'Aslam Javeed',
    meta: 'Google Review · Verified Guest',
    rating: 5,
    timeAgo: '2 months ago',
    avatarBg: '#4E230B',
    text: 'The hospitality is good',
  },

  // ---- Kottakuppam Outlet (ECR North) ----
  {
    id: 'gr-ktk-kaushik',
    outletId: 'kottakuppam',
    outletTag: 'Kottakuppam ECR',
    author: 'kaushik d',
    meta: 'Google Review · 4 reviews · 2 photos',
    rating: 5,
    timeAgo: 'a week ago',
    avatarBg: '#1A66FF',
    text: 'Waffle Island offers an inviting and attractive ambience. The menu looks appealing, and the presentation creates a pleasant first impression. It seems like a lovely place to enjoy delicious waffles and spend quality time with friends and family. Overall, a nice spot for waffle lovers!',
  },
  {
    id: 'gr-ktk-somaeswar',
    outletId: 'kottakuppam',
    outletTag: 'Kottakuppam ECR',
    author: 'somaeswar Fz',
    meta: 'Google Review · 8 reviews · 5 photos',
    rating: 5,
    timeAgo: 'a week ago',
    avatarBg: '#D97706',
    text: 'Good and nice place to relax and affordable price and new items 💓💓💓💓💓',
  },
  {
    id: 'gr-ktk-nirmal',
    outletId: 'kottakuppam',
    outletTag: 'Kottakuppam ECR',
    author: 'Nirmal Nimmy',
    meta: 'Google Review · 4 reviews',
    rating: 5,
    timeAgo: '2 weeks ago',
    avatarBg: '#0EA5E9',
    text: 'Amazing and authentic waffles. Kind and cooperative staff. The waffles are just so delicious!',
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
