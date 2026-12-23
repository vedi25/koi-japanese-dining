export const RESTAURANT_IMAGES = {
  heroOmakase: '/src/assets/images/hero_omakase_dark_1798021492655.jpg',
  philosophyCraft: '/src/assets/images/philosophy_chef_craft_1798021493523.jpg',
  menuOtoro: '/src/assets/images/menu_otoro_nigiri_1798021492112.jpg',
  menuUni: '/src/assets/images/menu_uni_handroll_1798021493558.jpg',
  menuWagyu: '/src/assets/images/menu_wagyu_tataki_1798021494090.jpg',
  menuSashimi: '/src/assets/images/menu_sashimi_platter_1798022100965.jpg',
  menuRoll: '/src/assets/images/menu_signature_roll_1798022102748.jpg',
  menuRamen: '/src/assets/images/menu_luxury_ramen_1798022102366.jpg',
  menuDessert: '/src/assets/images/menu_yuzu_dessert_1798022103701.jpg',
  galleryDiningRoom: '/src/assets/images/gallery_dining_room_1798021495076.jpg',
  gallerySake: '/src/assets/images/gallery_sake_ceremony_1798021742664.jpg',
  galleryKohada: '/src/assets/images/gallery_kohada_course_1798021741385.jpg',
  galleryMatcha: '/src/assets/images/gallery_tea_matcha_1798021742202.jpg',
  galleryPrivateRoom: '/src/assets/images/gallery_private_room_1798021744219.jpg',
  dishKegani: '/src/assets/images/dish_kegani_crab_1798022860078.jpg',
  dishAwabi: '/src/assets/images/dish_awabi_abalone_1798022860892.jpg',
  dishChutoro: '/src/assets/images/dish_chutoro_zuke_1798022859893.jpg',
  dishNodoguro: '/src/assets/images/dish_nodoguro_aburi_1798022863046.jpg',
  dishKurumaEbi: '/src/assets/images/dish_kuruma_ebi_1798022863274.jpg',
  dishMatsutake: '/src/assets/images/dish_matsutake_mushi_1798022862932.jpg',
  plateAnkimo: '/src/assets/images/plate_ankimo_terrine.svg',
  plateGyokuro: '/src/assets/images/plate_gyokuro_tea.svg',
} as const;

export const RESTAURANT_INFO = {
  name: 'KŌI',
  subtitle: 'Japanese Dining',
  address: '482 Lantern Row, West Village, New York, NY 10014',
  coordinates: '40.7336° N, 74.0027° W',
  mapsUrl: 'https://maps.google.com/?q=West+Village+New+York+NY+10014',
  phoneDisplay: '+1 (555) 019-2837',
  whatsappNumber: '15550192837',
  email: 'reservations@koi-dining.com',
  instagramHandle: '@koidining',
  instagramUrl: 'https://instagram.com/koidining',
  hours: [
    { label: 'Tuesday – Thursday', time: '5:30 PM – 10:30 PM' },
    { label: 'Friday – Saturday', time: '5:30 PM – 11:30 PM' },
    { label: 'Sunday', time: '5:00 PM – 10:00 PM' },
    { label: 'Monday', time: 'Closed' },
  ],
  seatings: ['5:45 PM', '6:30 PM', '8:00 PM', '8:45 PM', '9:30 PM'],
} as const;

export type DishCategory =
  | 'All'
  | 'Sushi'
  | 'Sashimi'
  | 'Rolls'
  | 'Ramen'
  | 'Signature Dishes'
  | 'Desserts';

export const DISH_CATEGORIES: DishCategory[] = [
  'All',
  'Sushi',
  'Sashimi',
  'Rolls',
  'Ramen',
  'Signature Dishes',
  'Desserts',
];

export interface MenuDishItem {
  id: string;
  category: Exclude<DishCategory, 'All'>;
  name: string;
  japaneseName: string;
  origin: string;
  note: string;
  description: string;
  ingredients: string[];
  price: string;
  image: string;
  imageAlt: string;
}

export const INTERACTIVE_MENU_DISHES: MenuDishItem[] = [
  {
    id: 'd-otoro',
    category: 'Sushi',
    name: 'Aged Hon-Maguro Otoro',
    japaneseName: '熟成大トロ',
    origin: 'Oma, Aomori',
    note: '14-day dry aged',
    description:
      'Wild winter bluefin belly aged in cedar, glazed with smoked nikiri soy, Kaluga caviar, and a delicate whisper of Kanazawa gold leaf.',
    ingredients: ['Oma bluefin otoro', 'Smoked nikiri soy', 'Kaluga caviar', 'Kanazawa gold leaf', 'Akazu shari', 'Fresh Hon-wasabi'],
    price: '$42',
    image: RESTAURANT_IMAGES.menuOtoro,
    imageAlt: 'Two pieces of aged bluefin otoro nigiri glazed with nikiri soy, topped with caviar and gold leaf',
  },
  {
    id: 'd-kohada',
    category: 'Sushi',
    name: 'Silver-Skinned Kohada',
    japaneseName: '小肌',
    origin: 'Amakusa Coast',
    note: 'Edomae salt cured',
    description:
      'Traditional gizzard shad cured in coarse sea salt and aged rice vinegar, diamond-scored to release bright savory richness.',
    ingredients: ['Amakusa kohada', 'Coarse sea salt', 'Aged red rice vinegar', 'Shaved ginger gari', 'Akazu shari'],
    price: '$24',
    image: RESTAURANT_IMAGES.galleryKohada,
    imageAlt: 'Diamond-scored silver-skinned Kohada gizzard shad nigiri on ash Shigaraki stoneware beside pickled ginger',
  },
  {
    id: 'd-sashimi',
    category: 'Sashimi',
    name: 'Seasonal Sashimi Moriwase',
    japaneseName: 'お造り盛り合わせ',
    origin: 'Toyosu Morning Catch',
    note: 'Chilled over crystal ice',
    description:
      'Chef’s daily selection of ruby akami, silky hamachi, sweet Hokkaido scallop, and sea bream served with fresh Hon-wasabi.',
    ingredients: ['Bluefin akami', 'Yellowtail hamachi', 'Hokkaido hotate scallop', 'Red sea bream tai', 'Purple shiso blossom', 'Izu Hon-wasabi'],
    price: '$78',
    image: RESTAURANT_IMAGES.menuSashimi,
    imageAlt: 'Seasonal sashimi moriwase platter over hand-chiseled ice inside a dark ceramic vessel with shiso blossoms',
  },
  {
    id: 'd-roll',
    category: 'Rolls',
    name: 'Unagi & Torched Toro Maki',
    japaneseName: '鰻と炙りトロ巻き',
    origin: 'Ariake Nori',
    note: 'Six precision cuts',
    description:
      'Charcoal-glazed eel and torched bluefin belly layered with crisp takuan, ripe avocado, and toasted black sesame.',
    ingredients: ['Charcoal-grilled unagi', 'Torched toro belly', 'Pickled takuan', 'Ripe avocado', 'Toasted black sesame', 'Ariake Sea nori'],
    price: '$36',
    image: RESTAURANT_IMAGES.menuRoll,
    imageAlt: 'Precision-cut unagi and torched bluefin maki sushi roll plated on dark obsidian slate',
  },
  {
    id: 'd-ramen',
    category: 'Ramen',
    name: 'Black Truffle Duck Ramen',
    japaneseName: '黒トリュフ鴨だし拉麺',
    origin: 'Kyoto-style dashi',
    note: 'Clear amber broth',
    description:
      'Handmade wheat noodles submerged in smoked duck and kombu dashi with roasted breast chashu, jammy egg, and winter truffle.',
    ingredients: ['Smoked duck breast', 'Black winter truffle', 'Rishiri kombu dashi', 'Marinated ajitsuke egg', 'Handmade wheat noodles', 'White negi'],
    price: '$38',
    image: RESTAURANT_IMAGES.menuRamen,
    imageAlt: 'Truffle duck dashi ramen with handmade noodles, duck slices, jammy egg, and shaved black truffle in charcoal bowl',
  },
  {
    id: 'd-uni',
    category: 'Signature Dishes',
    name: 'Hokkaido Bafun Uni & Ikura',
    japaneseName: '馬糞雲丹と幾らの小丼',
    origin: 'Rishiri Island',
    note: 'Warm akazu shari',
    description:
      'Creamy wild sea urchin and soy-marinated salmon roe layered over warm red-vinegar rice beside flame-toasted Ariake nori.',
    ingredients: ['Rishiri Bafun sea urchin', 'House-cured ikura roe', 'Warm akazu rice', 'Flame-toasted Ariake nori', 'Light dashi soy'],
    price: '$54',
    image: RESTAURANT_IMAGES.menuUni,
    imageAlt: 'Hokkaido Bafun sea urchin and amber ikura salmon roe over warm rice in a dark ceramic bowl',
  },
  {
    id: 'd-wagyu',
    category: 'Signature Dishes',
    name: 'A5 Miyazaki Wagyu Tataki',
    japaneseName: '宮崎牛炙りたたき',
    origin: 'Miyazaki Prefecture',
    note: 'Binchotan seared',
    description:
      'Ribeye cap kissed over white Kishu oak charcoal, plated rare with aged yuzu ponzu gelee, shaved white negi, and blossom shiso.',
    ingredients: ['A5 Miyazaki ribeye cap', 'Kishu Binchotan sear', 'Aged yuzu ponzu gelee', 'Micro-shiso', 'Shaved white negi', 'Flaky sea salt'],
    price: '$68',
    image: RESTAURANT_IMAGES.menuWagyu,
    imageAlt: 'Seared rare A5 Miyazaki Wagyu beef tataki slices on a deep burgundy ceramic plate',
  },
  {
    id: 'd-dessert',
    category: 'Desserts',
    name: 'Uji Matcha Mille-Crepe',
    japaneseName: '宇治抹茶と黒胡麻の菓子',
    origin: 'Uji, Kyoto',
    note: 'Black sesame gelato',
    description:
      'Twenty hand-layered matcha crepes paired with velvet charcoal sesame gelato, amber yuzu gel, and crisp buckwheat tuile.',
    ingredients: ['Stone-milled Uji matcha', 'Black sesame gelato', 'Kochi yuzu gel', 'Roasted buckwheat tuile', 'Gold leaf'],
    price: '$26',
    image: RESTAURANT_IMAGES.menuDessert,
    imageAlt: 'Uji matcha and black sesame mille-crepe beside charcoal gelato and yuzu droplets on pale stoneware',
  },
  {
    id: 'd-matcha',
    category: 'Desserts',
    name: 'Ceremonial Matcha & Wagashi',
    japaneseName: 'お薄と季節の生菓子',
    origin: 'Kyoto Tea Estate',
    note: 'Closing ritual',
    description:
      'Hand-whisked stone-milled ceremonial Uji matcha presented in matte black Raku ware alongside seasonal handmade nerikiri.',
    ingredients: ['Single-origin Uji matcha', 'White bean nerikiri', 'Spring water infused at 75°C', 'Natural seasonal blossom'],
    price: '$22',
    image: RESTAURANT_IMAGES.galleryMatcha,
    imageAlt: 'Freshly whisked emerald Uji matcha in a matte black Raku bowl beside bamboo whisk and burgundy sweet box',
  },
];

export interface ChefSpecialFeature {
  id: string;
  tag: string;
  name: string;
  japaneseName: string;
  price: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
}

export const CHEFS_SPECIALS: ChefSpecialFeature[] = [
  {
    id: 'special-otoro',
    tag: 'Signature Cut',
    name: '14-Day Aged Oma Bluefin',
    japaneseName: '大間産 本鮪大トロ',
    price: '$42',
    description:
      'Line-caught in the frigid Tsugaru Strait and rested inside breathable hinoki-lined refrigeration for two weeks. The fat softens to silk while deep iron-rich umami sharpens into a lingering finish.',
    highlights: [
      'Tsugaru Strait wild winter catch',
      'House-smoked 3-year nikiri soy glaze',
      'Fresh Izu Peninsula Hon-wasabi',
    ],
    image: RESTAURANT_IMAGES.menuOtoro,
    imageAlt: 'Aged bluefin otoro nigiri topped with caviar and gold leaf on matte black slate',
  },
  {
    id: 'special-wagyu',
    tag: 'From the Hearth',
    name: 'Charcoal-Seared A5 Miyazaki',
    japaneseName: '宮崎牛 備長炭たたき',
    price: '$68',
    description:
      'Finished directly over glowing Kishu Binchotan charcoal until a delicate smoky crust forms around barely warmed marbling, cooled gently and dressed with bright aged citrus ponzu.',
    highlights: [
      'Certified A5 Miyazaki Prefecture beef',
      'White Kishu oak Binchotan ember sear',
      'Yuzu ponzu gelee & purple blossom shiso',
    ],
    image: RESTAURANT_IMAGES.menuWagyu,
    imageAlt: 'A5 Miyazaki Wagyu tataki arranged on a deep burgundy glazed stoneware plate',
  },
];

export const OMAKASE_COURSES_SUMMARY = [
  { step: 'I.', title: 'Five Otsumami', detail: 'Chilled crab, steamed abalone, and seasonal dashi broths.' },
  { step: 'II.', title: 'Eleven Edomae Nigiri', detail: 'Served one by one at precise body-temperature shari.' },
  { step: 'III.', title: 'Hearth & Broth', detail: 'Binchotan-seared fish, house tamago castella, and akadashi.' },
  { step: 'IV.', title: 'Tea & Confection', detail: 'Hand-whisked Uji matcha with seasonal nerikiri wagashi.' },
] as const;

export type MenuCategory =
  | 'All'
  | 'Otsumami'
  | 'Nigiri'
  | 'Warm Plates'
  | 'Sake & Tea'
  | 'Dessert';

export interface FullMenuItem {
  id: string;
  category: Exclude<MenuCategory, 'All'>;
  name: string;
  japaneseName: string;
  description: string;
  ingredients: string[];
  origin: string;
  price: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
}

export const MENU_CATEGORIES: MenuCategory[] = [
  'All',
  'Otsumami',
  'Nigiri',
  'Warm Plates',
  'Sake & Tea',
  'Dessert',
];

export const FULL_MENU_ITEMS: FullMenuItem[] = [
  {
    id: 'm1',
    category: 'Otsumami',
    name: 'Kegani Hair Crab & Tosazu',
    japaneseName: '毛蟹の土佐酢ジュレ',
    description:
      'Hand-picked Hokkaido horsehair crab chilled in dashi vinegar jelly with finger lime and chrysanthemum petals.',
    ingredients: ['Hokkaido horsehair crab', 'Amber tosazu dashi jelly', 'Finger lime caviar', 'Chrysanthemum petals', 'Kyuri cucumber'],
    origin: 'Hokkaido',
    price: '$46',
    image: RESTAURANT_IMAGES.dishKegani,
    imageAlt: 'Hand-picked Hokkaido Kegani horsehair crab crowned with amber tosazu jelly, finger lime pearls, and chrysanthemum petals on dark stoneware',
    featured: true,
  },
  {
    id: 'm2',
    category: 'Otsumami',
    name: 'Steamed Awabi with Liver Sauce',
    japaneseName: '蒸し鮑 肝ソース',
    description:
      'Six-hour sake-braised black abalone served warm with velvety kimo emulsion and a spoonful of warm shari.',
    ingredients: ['Chiba black abalone', 'Junmai sake braise', 'Kimo liver emulsion', 'Warm akazu shari', 'Edible gold leaf'],
    origin: 'Chiba',
    price: '$58',
    image: RESTAURANT_IMAGES.dishAwabi,
    imageAlt: 'Thick sliced sake-steamed black awabi abalone glazed in olive-emerald liver emulsion beside warm akazu shari rice',
  },
  {
    id: 'm3',
    category: 'Otsumami',
    name: 'Ankimo Monkfish Terrine',
    japaneseName: 'あん肝旨煮',
    description:
      'Delicate monkfish liver gently poached in sweet soy and mirin, paired with grated Nara-zuke pickled melon.',
    ingredients: ['Ibaraki monkfish liver', 'Aged soy & Hon-mirin', 'Nara-zuke pickled melon', 'Micro-shiso', 'Grated daikon'],
    origin: 'Ibaraki',
    price: '$32',
    image: RESTAURANT_IMAGES.plateAnkimo,
    imageAlt: 'Editorial illustration plate for Ankimo Monkfish Terrine poached in sweet soy and mirin',
  },
  {
    id: 'm4',
    category: 'Nigiri',
    name: 'Aged Hon-Maguro Otoro',
    japaneseName: '熟成大トロ',
    description:
      '14-day aged bluefin belly brushed with aged nikiri soy, Kaluga caviar, and edible gold leaf.',
    ingredients: ['Oma wild bluefin otoro', 'Smoked nikiri soy', 'Kaluga caviar', 'Kanazawa gold leaf', 'Fresh Hon-wasabi', 'Red-vinegar shari'],
    origin: 'Oma, Aomori',
    price: '$42',
    image: RESTAURANT_IMAGES.menuOtoro,
    imageAlt: 'Two pieces of aged bluefin otoro nigiri brushed with nikiri soy, topped with caviar and gold leaf on dark black slate',
    featured: true,
  },
  {
    id: 'm5',
    category: 'Nigiri',
    name: 'Chutoro Zuke',
    japaneseName: '中トロ漬け',
    description:
      'Medium-fatty bluefin marinated three minutes in warm soy and kombu stock, crowned with freshly shaved wasabi.',
    ingredients: ['Bluefin medium-fatty belly', 'Kombu-infused nikiri', 'Izu Hon-wasabi', 'Flaky sea salt', 'Warm akazu shari'],
    origin: 'Oma, Aomori',
    price: '$30',
    image: RESTAURANT_IMAGES.dishChutoro,
    imageAlt: 'Two glossy ruby-mahogany slices of marinated Chutoro Zuke bluefin nigiri crowned with fresh wasabi on basalt slate',
  },
  {
    id: 'm6',
    category: 'Nigiri',
    name: 'Hokkaido Bafun Uni & Ikura',
    japaneseName: '馬糞雲丹と幾らの小丼',
    description:
      'Sweet wild sea urchin and soy-cured salmon roe layered over warm akazu rice with crisp toasted Ariake nori.',
    ingredients: ['Rishiri Bafun sea urchin', 'House-cured ikura roe', 'Warm akazu shari', 'Crisp Ariake nori', 'Light dashi soy'],
    origin: 'Rishiri Island',
    price: '$54',
    image: RESTAURANT_IMAGES.menuUni,
    imageAlt: 'Hokkaido Bafun sea urchin and translucent amber ikura salmon roe over warm rice in a dark ceramic bowl',
  },
  {
    id: 'm7',
    category: 'Nigiri',
    name: 'Charred Nodoguro',
    japaneseName: '炙りのどぐろ',
    description:
      'Blackthroat seaperch seared with glowing binchotan charcoal, sudachi zest, and roasted sea salt.',
    ingredients: ['Kanazawa blackthroat seaperch', 'Kishu binchotan sear', 'Sudachi lime zest', 'Roasted sea salt', 'Warm white shari'],
    origin: 'Kanazawa',
    price: '$28',
    image: RESTAURANT_IMAGES.dishNodoguro,
    imageAlt: 'Binchotan-charred Nodoguro blackthroat seaperch nigiri finished with flaky salt and sudachi zest on stoneware',
  },
  {
    id: 'm8',
    category: 'Nigiri',
    name: 'Kohada Gizzard Shad',
    japaneseName: '小肌',
    description:
      'Traditional Edomae curing in coarse salt and aged rice vinegar, scored finely for balanced acidity and sheen.',
    ingredients: ['Amakusa gizzard shad', 'Coarse sea salt', 'Aged rice vinegar', 'Pickled gari ginger', 'Akazu shari'],
    origin: 'Amakusa',
    price: '$24',
    image: RESTAURANT_IMAGES.galleryKohada,
    imageAlt: 'Diamond-scored silver-skinned Kohada gizzard shad nigiri on ash Shigaraki stoneware beside pickled ginger',
  },
  {
    id: 'm9',
    category: 'Nigiri',
    name: 'Kuruma Ebi Imperial Prawn',
    japaneseName: '車海老',
    description:
      'Poached to order and served at body temperature with sweet prawn oboro powder beneath the shell.',
    ingredients: ['Oita imperial tiger prawn', 'Sweet prawn oboro', 'Light dashi poach', 'Citrus zest', 'Warm seasoned shari'],
    origin: 'Oita',
    price: '$32',
    image: RESTAURANT_IMAGES.dishKurumaEbi,
    imageAlt: 'Poached vermilion-striped Kuruma Ebi tiger prawn nigiri served on matte black ceramic over pale hinoki wood',
  },
  {
    id: 'm10',
    category: 'Warm Plates',
    name: 'A5 Miyazaki Wagyu Tataki',
    japaneseName: '宮崎牛炙りたたき',
    description:
      'Charcoal-seared Miyazaki ribeye cap with aged ponzu gelee, julienned negi, micro-shiso, and flaky salt.',
    ingredients: ['A5 Miyazaki ribeye cap', 'Kishu binchotan ember', 'Aged yuzu ponzu gelee', 'Micro-shiso blossom', 'Julienne negi', 'Flaky sea salt'],
    origin: 'Miyazaki',
    price: '$68',
    image: RESTAURANT_IMAGES.menuWagyu,
    imageAlt: 'Seared rare A5 Miyazaki Wagyu beef tataki slices arranged on a deep burgundy ceramic plate',
    featured: true,
  },
  {
    id: 'm11',
    category: 'Warm Plates',
    name: 'Black Truffle Duck Ramen',
    japaneseName: '黒トリュフ鴨だし拉麺',
    description:
      'Handmade noodles in clear duck and kombu dashi with roasted breast, ajitsuke egg, and shaved black truffle.',
    ingredients: ['Smoked duck breast', 'Black winter truffle', 'Rishiri kombu dashi', 'Marinated ajitsuke egg', 'Handmade wheat noodles', 'White negi'],
    origin: 'Kyoto Style',
    price: '$38',
    image: RESTAURANT_IMAGES.menuRamen,
    imageAlt: 'Clear amber truffle duck dashi ramen with handmade noodles, duck slices, jammy egg, and shaved black truffle',
  },
  {
    id: 'm12',
    category: 'Warm Plates',
    name: 'Matsutake Dobin Mushi',
    japaneseName: '松茸土瓶蒸し',
    description:
      'Fragrant pine mushroom, pike conger, and ginkgo steamed tableside in translucent ichiban dashi.',
    ingredients: ['Kyoto matsutake mushroom', 'Pike conger hamo', 'Ginkgo nuts', 'Ichiban bonito dashi', 'Sudachi citrus', 'Mitsuba herb'],
    origin: 'Kyoto Hills',
    price: '$44',
    image: RESTAURANT_IMAGES.dishMatsutake,
    imageAlt: 'Steaming earthenware teapot and golden broth cup of Matsutake Dobin Mushi with pine mushroom and ginkgo nut',
  },
  {
    id: 'm13',
    category: 'Sake & Tea',
    name: 'Sake Sommelier Flight (5 Pours)',
    japaneseName: '日本酒ペアリング五種',
    description:
      'Curated progression featuring small-batch Junmai Daiginjo, aged koshu, and unfiltered seasonal nama releases.',
    ingredients: ['Junmai Daiginjo selection', 'Vintage aged koshu', 'Unfiltered nama seasonal', 'Chilled Edo Kiriko service'],
    origin: 'Niigata to Yamaguchi',
    price: '$110',
    image: RESTAURANT_IMAGES.gallerySake,
    imageAlt: 'Artisan hand pouring chilled sake from smoked glass tokkuri into cut blue Edo Kiriko ochoko cup',
  },
  {
    id: 'm14',
    category: 'Sake & Tea',
    name: 'Single-Estate Gyokuro Tea Pairing',
    japaneseName: '宇治玉露ペアリング',
    description:
      'Five slow-infused teas spanning Uji gyokuro, roasted Kyoto kukicha, and cold-brewed yuzu sencha.',
    ingredients: ['Shade-grown Uji gyokuro', 'Roasted Kyoto kukicha', 'Cold-brew yuzu sencha', 'Spring water slow infusion'],
    origin: 'Uji, Kyoto',
    price: '$75',
    image: RESTAURANT_IMAGES.plateGyokuro,
    imageAlt: 'Editorial illustration plate depicting a minimalist Kyoto kyusu teapot for the Single-Estate Gyokuro Tea Pairing',
  },
  {
    id: 'm15',
    category: 'Dessert',
    name: 'Uji Matcha Mille-Crepe',
    japaneseName: '宇治抹茶と黒胡麻の菓子',
    description:
      'Layered matcha crepes with charcoal sesame gelato, amber yuzu gel droplets, and crisp buckwheat tuile.',
    ingredients: ['Stone-milled Uji matcha', 'Charcoal black sesame gelato', 'Amber yuzu gel', 'Crisp buckwheat tuile', 'Gold leaf'],
    origin: 'Uji, Kyoto',
    price: '$26',
    image: RESTAURANT_IMAGES.menuDessert,
    imageAlt: 'Layered Uji matcha mille-crepe beside black sesame gelato, yuzu gel droplets, and buckwheat tuile',
    featured: true,
  },
  {
    id: 'm16',
    category: 'Dessert',
    name: 'Ceremonial Matcha & Wagashi',
    japaneseName: 'お薄と季節の生菓子',
    description:
      'Hand-whisked ceremonial Uji matcha served in matte Raku ceramic alongside seasonal handmade nerikiri.',
    ingredients: ['Ceremonial grade Uji matcha', 'Seasonal white bean nerikiri', 'Hand-whisked 75°C infusion'],
    origin: 'Kyoto',
    price: '$22',
    image: RESTAURANT_IMAGES.galleryMatcha,
    imageAlt: 'Freshly whisked Uji matcha inside a matte black Raku bowl beside bamboo whisk and burgundy sweet box',
  },
];

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  subtitle: string;
  detail: string;
  aspectClass: string;
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'counter-sanctuary',
    src: RESTAURANT_IMAGES.galleryDiningRoom,
    alt: 'Intimate luxury Japanese omakase dining room with monolithic glowing hinoki cypress counter and ten leather stools framed by charred cedar slats',
    title: 'The Ten-Seat Hinoki Counter',
    subtitle: 'Architectural Dining Room',
    detail:
      'Carved from a single 220-year-old Kiso cypress plank beneath recessed brass illumination and charred cedar walls.',
    aspectClass: 'aspect-[16/10] md:aspect-auto md:h-full md:min-h-[540px]',
  },
  {
    id: 'sake-ceremony',
    src: RESTAURANT_IMAGES.gallerySake,
    alt: 'Artisan hand pouring chilled Junmai Daiginjo sake from a smoked glass tokkuri into a cut blue Edo Kiriko ochoko cup over charred cedar',
    title: 'The Sake Pour',
    subtitle: 'Edo Kiriko Service',
    detail:
      'Small-batch Junmai Daiginjo poured tableside into hand-cut Edo Kiriko crystal to awaken delicate floral aromatics.',
    aspectClass: 'aspect-[4/5]',
  },
  {
    id: 'kohada-study',
    src: RESTAURANT_IMAGES.galleryKohada,
    alt: 'Two pieces of silver-skinned Kohada gizzard shad nigiri with diamond scoring on ash Shigaraki stoneware beside pickled ginger',
    title: 'Silver-Skinned Kohada',
    subtitle: 'Edomae Curing',
    detail:
      'A classic benchmark of the sushi chef’s discipline, lightly cured in coarse sea salt and aged rice vinegar with delicate scoring.',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'private-sanctuary',
    src: RESTAURANT_IMAGES.galleryPrivateRoom,
    alt: 'Intimate private Japanese dining room with dark walnut table, tatami flooring, glowing shoji screens, and autumn maple branch in a tokonoma alcove',
    title: 'The Private Tatami Room',
    subtitle: 'Up to Six Guests',
    detail:
      'Secluded behind sliding washi screens with a view toward our moss garden, reserved for unhurried private gatherings.',
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'matcha-closing',
    src: RESTAURANT_IMAGES.galleryMatcha,
    alt: 'Freshly whisked emerald ceremonial Uji matcha inside a matte black Raku ceramic bowl alongside a bamboo whisk and burgundy lacquer sweet box',
    title: 'Uji Matcha & Wagashi',
    subtitle: 'Closing Ritual',
    detail:
      'Each evening concludes with hand-whisked ceremonial Uji matcha and seasonal nerikiri presented inside lacquered cedar.',
    aspectClass: 'aspect-[4/3] md:aspect-auto md:h-full',
  },
];

export interface ExperienceSlide {
  id: string;
  title: string;
  caption: string;
  note: string;
  image: string;
  imageAlt: string;
}

export const EXPERIENCE_SLIDES: ExperienceSlide[] = [
  {
    id: 'exp-counter',
    title: 'The Hinoki Counter',
    caption: 'Ten sculpted seats · Direct from the chef’s hands',
    note: 'Every piece of nigiri crosses directly from Kiso cypress to guest within seconds of pressing, keeping shari at body warmth.',
    image: RESTAURANT_IMAGES.galleryDiningRoom,
    imageAlt: 'Glowing ten-seat hinoki cypress sushi counter in a dark cedar architectural room',
  },
  {
    id: 'exp-private',
    title: 'Private Tatami Sanctuary',
    caption: 'Up to six guests · Washi shoji seclusion',
    note: 'Designed for quiet celebrations and private business dinners overlooking our candlelit moss alcove.',
    image: RESTAURANT_IMAGES.galleryPrivateRoom,
    imageAlt: 'Private Japanese dining room with tatami floor, walnut table, and glowing shoji screens',
  },
  {
    id: 'exp-sake',
    title: 'Artisanal Sake Cellar',
    caption: 'Rare small-batch koshu & seasonal nama',
    note: 'Curated directly with third-generation breweries across Niigata, Yamagata, and Yamaguchi, poured in Edo Kiriko crystal.',
    image: RESTAURANT_IMAGES.gallerySake,
    imageAlt: 'Pouring chilled sake from smoked glass tokkuri into cut blue Edo Kiriko glass',
  },
  {
    id: 'exp-craft',
    title: 'Quiet Knife Craft',
    caption: 'Traditional Edomae preparation',
    note: 'Single-pull yanagiba cuts honor grain structure and preserve delicate luster across winter bluefin and silver fish.',
    image: RESTAURANT_IMAGES.philosophyCraft,
    imageAlt: 'Sushi chef hands slicing bluefin tuna on a hinoki cutting board',
  },
  {
    id: 'exp-tea',
    title: 'Ceremonial Tea Closing',
    caption: 'Uji matcha & handmade seasonal wagashi',
    note: 'The room settles as stone-milled matcha is whisked individually before your final departure into the evening.',
    image: RESTAURANT_IMAGES.galleryMatcha,
    imageAlt: 'Whisked Uji matcha in matte black Raku bowl beside bamboo whisk and sweet box',
  },
];

export const PHILOSOPHY_PILLARS = [
  {
    index: '01.',
    title: 'Seasonal Provenance',
    body: 'Each morning begins with line-caught seafood flown directly from Toyosu and Hokkaido coastal auctions, guided strictly by peak winter and autumn harvests.',
  },
  {
    index: '02.',
    title: 'Aged Edomae Technique',
    body: 'Rather than rushing freshness, select cuts rest quietly in chilled cedar boxes for days—developing delicate umami, silk texture, and clean aroma.',
  },
  {
    index: '03.',
    title: 'Silence and Temperature',
    body: 'Three distinct red-vinegar shari blends are kept at precise warmth inside woven wooden hangiri so every piece arrives in harmony with its fish.',
  },
] as const;
