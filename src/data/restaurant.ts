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
  dishHamachiCrudo: '/src/assets/images/dish_hamachi_crudo_1798026257678.jpg',
  dishHirameUsuzukuri: '/src/assets/images/dish_hirame_usuzukuri_1798026256233.jpg',
  dishNegitoroTemaki: '/src/assets/images/dish_negitoro_temaki_1798026258413.jpg',
  dishHotateRoll: '/src/assets/images/dish_hotate_roll_1798026258249.jpg',
  dishGindaraCod: '/src/assets/images/dish_gindara_cod_1798026257906.jpg',
  dishWagyuKushiyaki: '/src/assets/images/dish_wagyu_kushiyaki_1798026277989.jpg',
  dishUnagiDonburi: '/src/assets/images/dish_unagi_donburi_1798026278783.jpg',
  dishYuzuRamen: '/src/assets/images/dish_yuzu_ramen_1798026278990.jpg',
  dishYuzuMonaka: '/src/assets/images/dish_yuzu_monaka_1798026277814.jpg',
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
  | 'Nigiri & Sushi'
  | 'Sashimi'
  | 'Signature Rolls'
  | 'Otsumami'
  | 'Warm Plates & Robata'
  | 'Ramen & Rice Bowls'
  | 'Desserts';

export const DISH_CATEGORIES: DishCategory[] = [
  'All',
  'Nigiri & Sushi',
  'Sashimi',
  'Signature Rolls',
  'Otsumami',
  'Warm Plates & Robata',
  'Ramen & Rice Bowls',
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
    category: 'Nigiri & Sushi',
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
    category: 'Nigiri & Sushi',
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
    id: 'd-uni',
    category: 'Nigiri & Sushi',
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
    id: 'd-hamachi-crudo',
    category: 'Sashimi',
    name: 'Hamachi & Yuzu Kosho Crudo',
    japaneseName: '鰤の柚子胡椒カルパッチョ',
    origin: 'Kagoshima Bay',
    note: 'Citrus ponzu dressing',
    description:
      'Silky winter yellowtail sashimi bathed in bright yuzu ponzu, accented with emerald yuzu kosho, serrano, and purple shiso blossom.',
    ingredients: ['Kagoshima yellowtail hamachi', 'Fresh yuzu ponzu', 'Emerald yuzu kosho', 'Thin serrano slice', 'Purple shiso blossom'],
    price: '$34',
    image: RESTAURANT_IMAGES.dishHamachiCrudo,
    imageAlt: 'Silky sliced yellowtail hamachi sashimi crudo in yuzu ponzu with emerald yuzu kosho and shiso blossom on matte black stoneware',
  },
  {
    id: 'd-roll',
    category: 'Signature Rolls',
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
    id: 'd-negitoro-temaki',
    category: 'Signature Rolls',
    name: 'Crispy Negitoro & Caviar Temaki',
    japaneseName: 'ネギトロとキャビアの手巻き',
    origin: 'Oma & Ariake',
    note: 'Served immediately',
    description:
      'Hand-rolled crackling roasted nori cradling finely chopped bluefin toro, shaved scallion rings, and glossy Kaluga caviar.',
    ingredients: ['Chopped bluefin toro', 'Kaluga caviar', 'Flame-toasted Ariake nori', 'Micro negi scallions', 'Warm akazu shari'],
    price: '$38',
    image: RESTAURANT_IMAGES.dishNegitoroTemaki,
    imageAlt: 'Crisp Ariake nori hand roll temaki filled with silky chopped bluefin toro, scallions, and black caviar on dark cedar',
  },
  {
    id: 'd-kegani',
    category: 'Otsumami',
    name: 'Kegani Hair Crab & Tosazu',
    japaneseName: '毛蟹の土佐酢ジュレ',
    origin: 'Hokkaido',
    note: 'Chilled starter',
    description:
      'Hand-picked Hokkaido horsehair crab layered under sparkling amber tosazu dashi jelly with finger lime caviar and chrysanthemum petals.',
    ingredients: ['Hokkaido horsehair crab', 'Amber tosazu dashi jelly', 'Finger lime caviar', 'Chrysanthemum petals', 'Kyuri cucumber'],
    price: '$46',
    image: RESTAURANT_IMAGES.dishKegani,
    imageAlt: 'Hand-picked Hokkaido Kegani horsehair crab crowned with amber tosazu jelly, finger lime pearls, and chrysanthemum petals on dark stoneware',
  },
  {
    id: 'd-awabi',
    category: 'Otsumami',
    name: 'Steamed Awabi with Liver Sauce',
    japaneseName: '蒸し鮑 肝ソース',
    origin: 'Chiba Coast',
    note: 'Six-hour sake braise',
    description:
      'Tender black abalone slowly braised in junmai sake, plated warm with velvety kimo liver emulsion and a spoonful of akazu shari.',
    ingredients: ['Chiba black abalone', 'Junmai sake braise', 'Kimo liver emulsion', 'Warm akazu shari', 'Edible gold leaf'],
    price: '$58',
    image: RESTAURANT_IMAGES.dishAwabi,
    imageAlt: 'Thick sliced sake-steamed black awabi abalone glazed in olive-emerald liver emulsion beside warm akazu shari rice',
  },
  {
    id: 'd-wagyu',
    category: 'Warm Plates & Robata',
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
    id: 'd-gindara',
    category: 'Warm Plates & Robata',
    name: 'Gindara Saikyo Yaki',
    japaneseName: '銀鱈西京焼き',
    origin: 'Kyoto White Miso',
    note: '72-hour marinated',
    description:
      'Sablefish black cod cured three days in sweet Kyoto Saikyo white miso, roasted until caramelized and served with pickled hajikami ginger.',
    ingredients: ['Alaskan black cod', 'Kyoto Saikyo white miso', 'Hon-mirin glaze', 'Pickled hajikami ginger', 'Micro shiso'],
    price: '$48',
    image: RESTAURANT_IMAGES.dishGindaraCod,
    imageAlt: 'Caramelized miso-glazed black cod gindara saikyo yaki on matte charcoal stoneware with pickled hajikami ginger stem',
  },
  {
    id: 'd-ramen',
    category: 'Ramen & Rice Bowls',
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
    id: 'd-unagi-don',
    category: 'Ramen & Rice Bowls',
    name: 'Unagi Kabayaki & Sansho Don',
    japaneseName: 'うな重・山椒仕立て',
    origin: 'Shizuoka Style',
    note: 'Charcoal lacquered',
    description:
      'Wild-style freshwater eel basted in aged tare soy glaze over steaming Koshihikari rice, dusted with aromatic emerald sansho pepper.',
    ingredients: ['Charcoal-grilled unagi', 'Aged tare glaze', 'Koshihikari rice', 'Fresh ground sansho pepper', 'Fine green negi'],
    price: '$46',
    image: RESTAURANT_IMAGES.dishUnagiDonburi,
    imageAlt: 'Glossy charcoal-grilled unagi kabayaki fillets over steaming rice in black-and-burgundy lacquer donburi bowl dusted with sansho pepper',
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
    id: 'd-yuzu-monaka',
    category: 'Desserts',
    name: 'Yuzu Sorbet & Black Sesame Monaka',
    japaneseName: '柚子ソルベと黒胡麻最中',
    origin: 'Kochi & Kyoto',
    note: 'Kuromitsu finish',
    description:
      'Crisp golden rice wafer shell cradling bright Kochi yuzu sorbet, velvety black sesame cream, and aged Okinawa kuromitsu syrup.',
    ingredients: ['Kochi yuzu sorbet', 'Black sesame cream', 'Artisanal monaka wafer', 'Okinawa kuromitsu syrup', 'Grated yuzu zest'],
    price: '$22',
    image: RESTAURANT_IMAGES.dishYuzuMonaka,
    imageAlt: 'Crisp golden monaka wafer filled with pale yuzu sorbet, dark black sesame cream, and kuromitsu syrup droplets on obsidian stoneware',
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
  | 'Nigiri & Sushi'
  | 'Sashimi'
  | 'Signature Rolls'
  | 'Otsumami'
  | 'Warm Plates & Robata'
  | 'Ramen & Rice Bowls'
  | 'Desserts'
  | 'Sake & Tea';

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
  'Nigiri & Sushi',
  'Sashimi',
  'Signature Rolls',
  'Otsumami',
  'Warm Plates & Robata',
  'Ramen & Rice Bowls',
  'Desserts',
  'Sake & Tea',
];

export const FULL_MENU_ITEMS: FullMenuItem[] = [
  // Nigiri & Sushi (6)
  {
    id: 'm1',
    category: 'Nigiri & Sushi',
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
    id: 'm2',
    category: 'Nigiri & Sushi',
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
    id: 'm3',
    category: 'Nigiri & Sushi',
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
    id: 'm4',
    category: 'Nigiri & Sushi',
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
    id: 'm5',
    category: 'Nigiri & Sushi',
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
    id: 'm6',
    category: 'Nigiri & Sushi',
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

  // Sashimi (3)
  {
    id: 'm7',
    category: 'Sashimi',
    name: 'Seasonal Sashimi Moriwase',
    japaneseName: 'お造り盛り合わせ',
    description:
      'Chef’s daily selection of ruby akami, silky hamachi, sweet Hokkaido scallop, and sea bream chilled over crystal ice.',
    ingredients: ['Bluefin akami', 'Yellowtail hamachi', 'Hokkaido hotate scallop', 'Red sea bream tai', 'Izu Hon-wasabi'],
    origin: 'Toyosu Market',
    price: '$78',
    image: RESTAURANT_IMAGES.menuSashimi,
    imageAlt: 'Seasonal sashimi moriwase platter over hand-chiseled ice inside a dark ceramic vessel with shiso blossoms',
    featured: true,
  },
  {
    id: 'm8',
    category: 'Sashimi',
    name: 'Hamachi & Yuzu Kosho Crudo',
    japaneseName: '鰤の柚子胡椒カルパッチョ',
    description:
      'Winter yellowtail sashimi bathed in bright yuzu ponzu, accented with emerald yuzu kosho, serrano, and purple shiso.',
    ingredients: ['Kagoshima yellowtail hamachi', 'Fresh yuzu ponzu', 'Emerald yuzu kosho', 'Thin serrano slice', 'Purple shiso blossom'],
    origin: 'Kagoshima Bay',
    price: '$34',
    image: RESTAURANT_IMAGES.dishHamachiCrudo,
    imageAlt: 'Silky yellowtail hamachi sashimi crudo in yuzu ponzu with emerald yuzu kosho and shiso blossom on matte black stoneware',
  },
  {
    id: 'm9',
    category: 'Sashimi',
    name: 'Hirame Usuzukuri',
    japaneseName: '平目の薄造り',
    description:
      'Translucent paper-thin slices of wild flounder arranged in a rosette with momiji oroshi radish, negi, and aged ponzu.',
    ingredients: ['Wild Japanese flounder hirame', 'Momiji oroshi radish', 'Fine negi chives', 'Aged citrus ponzu'],
    origin: 'Aomori Coast',
    price: '$38',
    image: RESTAURANT_IMAGES.dishHirameUsuzukuri,
    imageAlt: 'Paper-thin hirame flounder usuzukuri sashimi rosette with ruby momiji oroshi and amber ponzu on obsidian plate',
  },

  // Signature Rolls (3)
  {
    id: 'm10',
    category: 'Signature Rolls',
    name: 'Unagi & Torched Toro Maki',
    japaneseName: '鰻と炙りトロ巻き',
    description:
      'Charcoal-glazed eel and torched bluefin belly layered with crisp takuan, ripe avocado, and toasted black sesame.',
    ingredients: ['Charcoal-grilled unagi', 'Torched toro belly', 'Pickled takuan', 'Ripe avocado', 'Ariake Sea nori'],
    origin: 'Ariake Nori',
    price: '$36',
    image: RESTAURANT_IMAGES.menuRoll,
    imageAlt: 'Precision-cut unagi and torched bluefin maki sushi roll plated on dark obsidian slate',
  },
  {
    id: 'm11',
    category: 'Signature Rolls',
    name: 'Crispy Negitoro & Caviar Temaki',
    japaneseName: 'ネギトロとキャビアの手巻き',
    description:
      'Crackling roasted nori cone cradling finely chopped bluefin toro, scallion rings, and glossy Kaluga caviar.',
    ingredients: ['Chopped bluefin toro', 'Kaluga caviar', 'Flame-toasted Ariake nori', 'Micro negi scallions', 'Warm akazu shari'],
    origin: 'Oma & Ariake',
    price: '$38',
    image: RESTAURANT_IMAGES.dishNegitoroTemaki,
    imageAlt: 'Crisp Ariake nori hand roll temaki filled with chopped bluefin toro, scallions, and black caviar on dark cedar cradle',
  },
  {
    id: 'm12',
    category: 'Signature Rolls',
    name: 'Torched Hotate & Yuzu Roll',
    japaneseName: '炙り帆立と柚子のロール',
    description:
      'Six precision cuts of sweet Hokkaido scallop maki crowned with flame-torched hotate, yuzu zest, and flaky sea salt.',
    ingredients: ['Hokkaido hotate scallop', 'Fresh yuzu zest', 'Flaky sea salt', 'Shiso leaf', 'Seasoned akazu shari'],
    origin: 'Hokkaido',
    price: '$34',
    image: RESTAURANT_IMAGES.dishHotateRoll,
    imageAlt: 'Six precision-cut Hokkaido scallop maki roll pieces crowned with torched scallop, yuzu zest, and gold leaf on dark slate',
  },

  // Otsumami (3)
  {
    id: 'm13',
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
  },
  {
    id: 'm14',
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
    id: 'm15',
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

  // Warm Plates & Robata (4)
  {
    id: 'm16',
    category: 'Warm Plates & Robata',
    name: 'A5 Miyazaki Wagyu Tataki',
    japaneseName: '宮崎牛炙りたたき',
    description:
      'Charcoal-seared Miyazaki ribeye cap with aged ponzu gelee, julienned negi, micro-shiso, and flaky salt.',
    ingredients: ['A5 Miyazaki ribeye cap', 'Kishu binchotan ember', 'Aged yuzu ponzu gelee', 'Micro-shiso blossom', 'Flaky sea salt'],
    origin: 'Miyazaki',
    price: '$68',
    image: RESTAURANT_IMAGES.menuWagyu,
    imageAlt: 'Seared rare A5 Miyazaki Wagyu beef tataki slices arranged on a deep burgundy ceramic plate',
    featured: true,
  },
  {
    id: 'm17',
    category: 'Warm Plates & Robata',
    name: 'Matsutake Dobin Mushi',
    japaneseName: '松茸土瓶蒸し',
    description:
      'Fragrant pine mushroom, pike conger, and ginkgo steamed tableside in translucent ichiban dashi.',
    ingredients: ['Kyoto matsutake mushroom', 'Pike conger hamo', 'Ginkgo nuts', 'Ichiban bonito dashi', 'Sudachi citrus'],
    origin: 'Kyoto Hills',
    price: '$44',
    image: RESTAURANT_IMAGES.dishMatsutake,
    imageAlt: 'Steaming earthenware teapot and golden broth cup of Matsutake Dobin Mushi with pine mushroom and ginkgo nut',
  },
  {
    id: 'm18',
    category: 'Warm Plates & Robata',
    name: 'Gindara Saikyo Yaki',
    japaneseName: '銀鱈西京焼き',
    description:
      'Black cod marinated 72 hours in sweet Kyoto Saikyo white miso, roasted until glossy and served with pickled hajikami ginger.',
    ingredients: ['Alaskan black cod', 'Kyoto Saikyo white miso', 'Hon-mirin glaze', 'Pickled hajikami ginger', 'Micro shiso'],
    origin: 'Kyoto Miso Cure',
    price: '$48',
    image: RESTAURANT_IMAGES.dishGindaraCod,
    imageAlt: 'Caramelized miso-glazed black cod gindara saikyo yaki on matte charcoal stoneware with pickled hajikami ginger stem',
  },
  {
    id: 'm19',
    category: 'Warm Plates & Robata',
    name: 'Binchotan A5 Wagyu Kushiyaki',
    japaneseName: '和牛備長炭串焼き',
    description:
      'Two skewers of marbled A5 Miyazaki beef grilled over white Kishu oak charcoal with blistered shishito and flaky sea salt.',
    ingredients: ['A5 Miyazaki striploin', 'White Kishu binchotan', 'Charred shishito pepper', 'Flaky sea salt', 'Aged tare brush'],
    origin: 'Miyazaki Robata',
    price: '$52',
    image: RESTAURANT_IMAGES.dishWagyuKushiyaki,
    imageAlt: 'Two binchotan-grilled A5 wagyu kushiyaki skewers with charred shishito pepper and flaky sea salt on dark stoneware',
  },

  // Ramen & Rice Bowls (3)
  {
    id: 'm20',
    category: 'Ramen & Rice Bowls',
    name: 'Black Truffle Duck Ramen',
    japaneseName: '黒トリュフ鴨だし拉麺',
    description:
      'Handmade noodles in clear duck and kombu dashi with roasted breast, ajitsuke egg, and shaved black truffle.',
    ingredients: ['Smoked duck breast', 'Black winter truffle', 'Rishiri kombu dashi', 'Marinated ajitsuke egg', 'Handmade wheat noodles'],
    origin: 'Kyoto Style',
    price: '$38',
    image: RESTAURANT_IMAGES.menuRamen,
    imageAlt: 'Clear amber truffle duck dashi ramen with handmade noodles, duck slices, jammy egg, and shaved black truffle',
  },
  {
    id: 'm21',
    category: 'Ramen & Rice Bowls',
    name: 'Unagi Kabayaki & Sansho Don',
    japaneseName: 'うな重・山椒仕立て',
    description:
      'Charcoal-grilled eel lacquered in aged tare soy over steaming Koshihikari rice, dusted with aromatic emerald sansho pepper.',
    ingredients: ['Charcoal-grilled unagi', 'Aged tare glaze', 'Koshihikari short-grain rice', 'Ground emerald sansho', 'Fine negi'],
    origin: 'Shizuoka Style',
    price: '$46',
    image: RESTAURANT_IMAGES.dishUnagiDonburi,
    imageAlt: 'Glossy charcoal-grilled unagi kabayaki fillets over steaming rice in black-and-burgundy lacquer donburi bowl',
  },
  {
    id: 'm22',
    category: 'Ramen & Rice Bowls',
    name: 'Yuzu Shio Scallop Ramen',
    japaneseName: '柚子塩帆立拉麺',
    description:
      'Delicate clear sea-salt dashi infused with Kochi yuzu, crowned with seared Hokkaido scallops, menma, and thin wheat noodles.',
    ingredients: ['Seared Hokkaido scallops', 'Kochi yuzu peel', 'Clear sea-salt dashi', 'Seasoned bamboo menma', 'Fine wheat noodles'],
    origin: 'Hokkaido & Kochi',
    price: '$34',
    image: RESTAURANT_IMAGES.dishYuzuRamen,
    imageAlt: 'Golden clear yuzu shio ramen topped with seared Hokkaido scallops, bamboo menma, and fresh yuzu peel in matte black bowl',
  },

  // Desserts (3)
  {
    id: 'm23',
    category: 'Desserts',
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
    id: 'm24',
    category: 'Desserts',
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
  {
    id: 'm25',
    category: 'Desserts',
    name: 'Yuzu Sorbet & Black Sesame Monaka',
    japaneseName: '柚子ソルベと黒胡麻最中',
    description:
      'Crisp golden rice wafer shell filled with bright Kochi yuzu sorbet, velvety black sesame cream, and Okinawa kuromitsu syrup.',
    ingredients: ['Kochi yuzu sorbet', 'Black sesame cream', 'Artisanal monaka wafer', 'Okinawa kuromitsu syrup', 'Grated yuzu zest'],
    origin: 'Kochi & Kyoto',
    price: '$22',
    image: RESTAURANT_IMAGES.dishYuzuMonaka,
    imageAlt: 'Crisp golden monaka wafer filled with pale yuzu sorbet, dark black sesame cream, and kuromitsu syrup droplets on obsidian stoneware',
  },

  // Sake & Tea (2)
  {
    id: 'm26',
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
    id: 'm27',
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
