export type Category =
  | 'Burgers'
  | 'Sushi'
  | 'Healthy'
  | 'Desserts'
  | 'Street Food'
  | 'Pizza'
  | 'Ramen'
  | 'Bowls'

export interface Restaurant {
  id: string
  name: string
  cuisine: string
  rating: number
  eta: string
  neighborhood: string
  accent: string
}

export interface Dish {
  id: string
  name: string
  restaurantId: string
  price: number
  image: string
  ratio: string
  category: Category
  tags: string[]
  description: string
  minutes: number
  rating: number
  freeDelivery?: boolean
  chefsPick?: boolean
  isClip?: boolean
  boardIds: string[]
  extras: { label: string; price: number }[]
  accent: string
}

export interface Board {
  id: string
  title: string
  subtitle: string
  count: string
  images: string[]
  tint: string
}

export interface OptionGroup {
  id: string
  title: string
  subtitle?: string
  type: 'single' | 'multi'
  required?: boolean
  options: { id: string; label: string; price: number }[]
}

const u = (id: string, w = 900) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=82`

export const IMAGES = {
  smashBurger: u('photo-1568909344668-6f14a07b56ae'),
  doubleBurger: u('photo-1571091718767-18b5b1457add'),
  classicBurger: u('photo-1550547660-d9450f859349'),
  friesSide: u('photo-1573080496219-bb080dd4f877'),
  ribeye: u('photo-1600891964599-f61ba0e24092'),
  margherita: u('photo-1565299624946-b28f40a0ae38'),
  pizzaSlice: u('photo-1513104890138-7c749659a591'),
  pizzaOven: u('photo-1574071318508-1cdbab80d002'),
  cacio: u('photo-1473093295043-cdd812d0e601'),
  pastaCream: u('photo-1551183053-bf91a1d81141'),
  pastaTwirl: u('photo-1621996346565-e3dbc646d9a9'),
  burrata: u('photo-1540189549336-e6e99c3679fe'),
  aburi: u('photo-1579871494447-9811cf80d66c'),
  sashimi: u('photo-1553621042-f6e147245754'),
  sushiPlatter: u('photo-1617196034796-73dfa7b1fd56'),
  sushiSet: u('photo-1579584425555-c3ce17fd4351'),
  ramen: u('photo-1569718212165-3a8278d5f624'),
  ramenDark: u('photo-1555126634-323283e090fa'),
  goddess: u('photo-1546069901-ba9599a7e63c'),
  salad: u('photo-1512621776951-a57141f2eefd'),
  spread: u('photo-1490645935967-10de6ba17061'),
  toast: u('photo-1484723091739-30a097e8f929'),
  eggs: u('photo-1525351484163-7529414344d8'),
  bowl: u('photo-1511690743698-d9d85f2fbf38'),
  birria: u('photo-1551504734-5ee1c4a1479b'),
  tacos: u('photo-1562967914-608f82629710'),
  corn: u('photo-1613514785940-daed07799d9b'),
  quesadilla: u('photo-1596797038530-2c107229654b'),
  cake: u('photo-1578985545062-69928b1d9587'),
  donut: u('photo-1551024506-0bccd828d307'),
  icecream: u('photo-1488477181946-6428a0291777'),
  cones: u('photo-1497034825429-c343d7c6a68f'),
  pancakes: u('photo-1567620905732-2d1ec7ab7445'),
  cookies: u('photo-1558961363-fa8fdf82db35'),
  brownie: u('photo-1606313564200-e75d5e30476c'),
  berries: u('photo-1565958011703-44f9829ba187'),
  matcha: u('photo-1536256263959-770b48d82b0a'),
}

export const restaurants: Restaurant[] = [
  { id: 'ember', name: 'Ember & Oak', cuisine: 'Fire-kissed American', rating: 4.9, eta: '20–30 min', neighborhood: 'Kampala Heights', accent: '#8A6A3A' },
  { id: 'kumo', name: 'Kumo Sushi House', cuisine: 'Japanese · Omakase', rating: 4.8, eta: '25–35 min', neighborhood: 'Nakasero', accent: '#6E6440' },
  { id: 'verde', name: 'Verde Studio', cuisine: 'Plant-forward kitchen', rating: 4.9, eta: '15–25 min', neighborhood: 'Kololo', accent: '#5F6B3C' },
  { id: 'nonna', name: "Nonna's Hearth", cuisine: 'Italian · Wood-fired', rating: 4.7, eta: '30–40 min', neighborhood: 'Bugolobi', accent: '#9B7434' },
  { id: 'masa', name: 'Masa Calle', cuisine: 'Mexican street food', rating: 4.8, eta: '20–30 min', neighborhood: 'Ntinda', accent: '#8A5230' },
  { id: 'sugar', name: 'Sugar Atelier', cuisine: 'Desserts & bakery', rating: 4.9, eta: '15–25 min', neighborhood: 'Kisementi', accent: '#A17A46' },
]

export const categories = [
  'All',
  'Burgers',
  'Sushi',
  'Healthy',
  'Desserts',
  'Street Food',
  'Pizza',
  'Ramen',
  'Bowls',
  'Under 25 mins',
] as const

export const boards: Board[] = [
  {
    id: 'late-night',
    title: 'Late Night Comfort',
    subtitle: 'For the 11pm "just one more bite" feeling',
    count: '6 saved dishes',
    images: [IMAGES.smashBurger, IMAGES.pizzaSlice, IMAGES.cookies],
    tint: '#EAD4A6',
  },
  {
    id: 'rainy-ramen',
    title: 'Rainy Day Ramen',
    subtitle: 'Steam, broth, and something warm to hold',
    count: '5 saved dishes',
    images: [IMAGES.ramen, IMAGES.ramenDark, IMAGES.sushiSet],
    tint: '#F1E3C2',
  },
  {
    id: 'desk-lunch',
    title: 'Healthy Desk Lunches',
    subtitle: 'Bright bowls that travel beautifully',
    count: '5 saved dishes',
    images: [IMAGES.goddess, IMAGES.toast, IMAGES.salad],
    tint: '#F6EBCB',
  },
  {
    id: 'sweet-tooth',
    title: 'Sweet Tooth Hours',
    subtitle: 'A little something after everything',
    count: '5 saved dishes',
    images: [IMAGES.cake, IMAGES.donut, IMAGES.icecream],
    tint: '#F9E7B7',
  },
  {
    id: 'date-night',
    title: 'Date Night In',
    subtitle: 'Candles optional, flavour essential',
    count: '5 saved dishes',
    images: [IMAGES.aburi, IMAGES.cacio, IMAGES.berries],
    tint: '#E7D3AC',
  },
]

const extras = (...items: [string, number][]) => items.map(([label, price]) => ({ label, price }))

export const dishes: Dish[] = [
  {
    id: 'd01', name: 'The Ember Smash Burger', restaurantId: 'ember', price: 14.5,
    image: IMAGES.smashBurger, ratio: '4/5', category: 'Burgers', tags: ['Halal', "Chef's pick"],
    description: 'Two smashed dry-aged patties, torched cheddar, house pickles and ember aioli on a toasted potato bun. Made to order over open flame.',
    minutes: 22, rating: 4.9, chefsPick: true, freeDelivery: true,
    boardIds: ['late-night', 'date-night'], accent: '#F1E9DA',
    extras: extras(['Extra smashed patty', 4], ['Aged cheddar', 1.5], ['Crispy onions', 1], ['Truffle aioli', 1.5]),
  },
  {
    id: 'd02', name: 'Truffle Parmesan Fries', restaurantId: 'ember', price: 7.25,
    image: IMAGES.friesSide, ratio: '1/1', category: 'Street Food', tags: ['Vegetarian'],
    description: 'Hand-cut twice-cooked fries tossed in black truffle oil, aged parmesan, cracked pepper and soft herbs.',
    minutes: 18, rating: 4.8, boardIds: ['late-night'], accent: '#E6DDC6',
    extras: extras(['Extra parmesan', 1.5], ['Truffle oil', 2], ['Ember aioli dip', 1]),
  },
  {
    id: 'd03', name: 'Charred Ribeye Plate', restaurantId: 'ember', price: 24.0,
    image: IMAGES.ribeye, ratio: '3/4', category: 'Burgers', tags: ['Halal', 'High protein'],
    description: 'Flame-kissed ribeye, bone marrow butter, blistered greens and a little smoke. A full-on dinner, delivered.',
    minutes: 32, rating: 4.9, chefsPick: true, boardIds: ['date-night', 'late-night'], accent: '#EFE4D1',
    extras: extras(['Bone marrow butter', 2.5], ['Extra chimichurri', 1.5], ['Roasted garlic', 1]),
  },
  {
    id: 'd04', name: 'Salmon Aburi Roll', restaurantId: 'kumo', price: 16.75,
    image: IMAGES.aburi, ratio: '4/5', category: 'Sushi', tags: ['Gluten-free', "Chef's pick"],
    description: 'Torched Ora King salmon, yuzu kosho, shiso and a whisper of smoked soy. Eight pieces, seared seconds before packing.',
    minutes: 28, rating: 4.9, chefsPick: true, boardIds: ['date-night', 'rainy-ramen'], accent: '#E8DEC5',
    extras: extras(['Extra ginger', 0.5], ['Spicy mayo', 1], ['Yuzu ponzu', 1]),
  },
  {
    id: 'd05', name: 'Midnight Sashimi Set', restaurantId: 'kumo', price: 21.5,
    image: IMAGES.sashimi, ratio: '3/4', category: 'Sushi', tags: ['Gluten-free', 'High protein'],
    description: 'Twelve cuts of the chef’s daily selection, aged shoyu, fresh wasabi root and a citrus-soy dipping flight.',
    minutes: 30, rating: 4.8, isClip: true, boardIds: ['date-night'], accent: '#ECDFCB',
    extras: extras(['Extra wasabi root', 1], ['Ponzu flight', 2], ['Miso soup', 3]),
  },
  {
    id: 'd06', name: 'Tonkotsu Black Ramen', restaurantId: 'kumo', price: 17.0,
    image: IMAGES.ramen, ratio: '4/5', category: 'Ramen', tags: ['Spicy', 'Halal'],
    description: 'Eighteen-hour pork-free bone broth, black garlic oil, ajitama egg, chashu and spring onion. Best eaten immediately.',
    minutes: 26, rating: 4.9, chefsPick: true, boardIds: ['rainy-ramen', 'late-night'], accent: '#EBE4D0',
    extras: extras(['Ajitama egg', 2], ['Extra chashu', 4], ['Corn & butter', 1.5], ['Extra noodles', 2.5]),
  },
  {
    id: 'd07', name: 'Spicy Miso Ramen Bowl', restaurantId: 'kumo', price: 15.5,
    image: IMAGES.ramenDark, ratio: '1/1', category: 'Ramen', tags: ['Spicy', 'Vegan'],
    description: 'Red miso tare, chili crisp, silken tofu and charred scallions in a deep mushroom broth. A slow-building heat.',
    minutes: 24, rating: 4.7, freeDelivery: true, boardIds: ['rainy-ramen'], accent: '#F1EBDA',
    extras: extras(['Extra chili crisp', 1], ['Silken tofu', 1.5], ['Extra noodles', 2.5]),
  },
  {
    id: 'd08', name: 'Green Goddess Bowl', restaurantId: 'verde', price: 13.0,
    image: IMAGES.goddess, ratio: '3/4', category: 'Healthy', tags: ['Vegan', 'Gluten-free'],
    description: 'Herby quinoa, avocado, charred broccoli, edamame, pickled onion and a lemon-tahini dressing that does the heavy lifting.',
    minutes: 17, rating: 4.9, freeDelivery: true, chefsPick: true, boardIds: ['desk-lunch'], accent: '#ECE3D5',
    extras: extras(['Avocado half', 2], ['Falafel trio', 3], ['Extra dressing', 1]),
  },
  {
    id: 'd09', name: 'Avocado Sunrise Toast', restaurantId: 'verde', price: 11.25,
    image: IMAGES.toast, ratio: '4/5', category: 'Healthy', tags: ['Vegan', 'Vegetarian'],
    description: 'Sourdough charred to order, smashed avocado, heirloom tomato, dukkah, micro herbs and a lime finish.',
    minutes: 15, rating: 4.8, boardIds: ['desk-lunch', 'sweet-tooth'], accent: '#F2EDDE',
    extras: extras(['Poached egg', 2], ['Smoked salmon', 4], ['Extra dukkah', 1]),
  },
  {
    id: 'd10', name: 'Harvest Crunch Salad', restaurantId: 'verde', price: 12.5,
    image: IMAGES.salad, ratio: '1/1', category: 'Bowls', tags: ['Vegan', 'Raw'],
    description: 'A very good argument for salad: rainbow chard, roasted squash, pomegranate, toasted seeds and maple-mustard vinaigrette.',
    minutes: 16, rating: 4.8, isClip: true, boardIds: ['desk-lunch'], accent: '#EAE0C8',
    extras: extras(['Grilled chicken', 4], ['Feta crumble', 2], ['Extra seeds', 1]),
  },
  {
    id: 'd11', name: 'Sunshine Protein Bowl', restaurantId: 'verde', price: 14.75,
    image: IMAGES.bowl, ratio: '3/4', category: 'Bowls', tags: ['High protein', 'Gluten-free'],
    description: 'Turmeric rice, miso-glazed tofu, jammy egg, quick-pickled cucumber and a bright ginger-lime dressing.',
    minutes: 19, rating: 4.7, boardIds: ['desk-lunch'], accent: '#EBE2CC',
    extras: extras(['Extra jammy egg', 1.5], ['Double tofu', 3], ['Chili crunch', 1]),
  },
  {
    id: 'd12', name: 'Wood-Fired Margherita', restaurantId: 'nonna', price: 15.0,
    image: IMAGES.margherita, ratio: '4/5', category: 'Pizza', tags: ['Vegetarian', "Chef's pick"],
    description: '48-hour fermented dough, San Marzano, fior di latte, basil and a lick of olive oil. Ninety seconds in the oven.',
    minutes: 31, rating: 4.9, chefsPick: true, boardIds: ['late-night', 'date-night'], accent: '#EBDBC2',
    extras: extras(['Burrata centre', 3.5], ['Nduja', 3], ['Hot honey', 1.5]),
  },
  {
    id: 'd13', name: 'Cacio e Pepe', restaurantId: 'nonna', price: 16.5,
    image: IMAGES.cacio, ratio: '3/4', category: 'Bowls', tags: ['Vegetarian'],
    description: 'Tonnarelli, pecorino romano and an unapologetic amount of cracked black pepper. Deceptively simple, exactly right.',
    minutes: 27, rating: 4.7, freeDelivery: true, boardIds: ['date-night', 'late-night'], accent: '#F0E9DB',
    extras: extras(['Extra pecorino', 1.5], ['Truffle shave', 4], ['Side of focaccia', 3]),
  },
  {
    id: 'd14', name: 'Burrata & Heirloom', restaurantId: 'nonna', price: 14.0,
    image: IMAGES.burrata, ratio: '1/1', category: 'Healthy', tags: ['Vegetarian', 'Gluten-free'],
    description: 'Whole burrata, peak-season heirloom tomatoes, basil oil, aged balsamic and grilled sourdough on the side.',
    minutes: 20, rating: 4.8, boardIds: ['date-night', 'desk-lunch'], accent: '#EDE3D4',
    extras: extras(['Extra burrata', 4], ['Prosciutto', 4], ['Grilled sourdough', 2]),
  },
  {
    id: 'd15', name: 'Birria Tacos Trio', restaurantId: 'masa', price: 13.5,
    image: IMAGES.birria, ratio: '4/5', category: 'Street Food', tags: ['Spicy', 'Halal', "Chef's pick"],
    description: 'Three slow-braised birria tacos, crisped on the plancha, with melted Oaxaca cheese and a cup of consommé for dipping.',
    minutes: 23, rating: 4.9, chefsPick: true, freeDelivery: true, isClip: true,
    boardIds: ['late-night', 'rainy-ramen'], accent: '#EFE7D2',
    extras: extras(['Extra consommé', 1.5], ['Extra taco', 3.5], ['Pickled jalapeños', 1]),
  },
  {
    id: 'd16', name: 'Street Corn Esquites', restaurantId: 'masa', price: 8.0,
    image: IMAGES.corn, ratio: '1/1', category: 'Street Food', tags: ['Vegetarian', 'Spicy'],
    description: 'Charred corn off the cob, lime crema, cotija, chili and cilantro. Served in a cup, eaten with a spoon.',
    minutes: 18, rating: 4.7, boardIds: ['late-night'], accent: '#EFEADC',
    extras: extras(['Extra cotija', 1.5], ['Chili lime dust', 0.75], ['Avocado', 2]),
  },
  {
    id: 'd17', name: 'Al Pastor Quesadilla', restaurantId: 'masa', price: 12.75,
    image: IMAGES.quesadilla, ratio: '3/4', category: 'Street Food', tags: ['Halal', 'Spicy'],
    description: 'Trompo-style al pastor, pineapple, melted cheese and salsa verde in a pressed blue-corn tortilla.',
    minutes: 21, rating: 4.8, boardIds: ['late-night', 'rainy-ramen'], accent: '#EEE5D3',
    extras: extras(['Extra pineapple', 1], ['Guacamole', 2], ['Salsa roja', 1]),
  },
  {
    id: 'd18', name: 'Pistachio Cloud Cake', restaurantId: 'sugar', price: 9.5,
    image: IMAGES.cake, ratio: '4/5', category: 'Desserts', tags: ['Vegetarian', "Chef's pick"],
    description: 'Pistachio sponge, whipped mascarpone cloud, rose syrup and crushed Sicilian pistachios. A very soft landing.',
    minutes: 16, rating: 4.9, chefsPick: true, boardIds: ['sweet-tooth', 'date-night'], accent: '#EFE8DC',
    extras: extras(['Extra pistachio crumb', 1.5], ['Vanilla gelato scoop', 3], ['Candle + note', 0]),
  },
  {
    id: 'd19', name: 'Salted Caramel Donut', restaurantId: 'sugar', price: 5.75,
    image: IMAGES.donut, ratio: '1/1', category: 'Desserts', tags: ['Vegetarian'],
    description: '24-hour brioche dough, filled with slow-cooked salted caramel and rolled in cinnamon sugar while warm.',
    minutes: 14, rating: 4.8, freeDelivery: true, boardIds: ['sweet-tooth', 'late-night'], accent: '#ECDFCA',
    extras: extras(['Extra caramel dip', 1.5], ['Vanilla gelato scoop', 3]),
  },
  {
    id: 'd20', name: 'Matcha Soft Serve', restaurantId: 'sugar', price: 8.25,
    image: IMAGES.icecream, ratio: '3/4', category: 'Desserts', tags: ['Vegan', 'Gluten-free'],
    description: 'Ceremonial-grade matcha, coconut-oat soft serve, black sesame crumble and a drizzle of kuromitsu.',
    minutes: 15, rating: 4.9, isClip: true, boardIds: ['sweet-tooth', 'desk-lunch'], accent: '#F1EBDF',
    extras: extras(['Black sesame crumble', 1], ['Extra kuromitsu', 1], ['Mochi pieces', 2]),
  },
  {
    id: 'd21', name: 'Brown Butter Cookie Stack', restaurantId: 'sugar', price: 7.5,
    image: IMAGES.cookies, ratio: '4/5', category: 'Desserts', tags: ['Vegetarian'],
    description: 'Three brown-butter chocolate chunk cookies, flaky salt, still a little warm in the middle. Baked every hour.',
    minutes: 14, rating: 4.9, boardIds: ['sweet-tooth', 'late-night'], accent: '#EFE8DC',
    extras: extras(['Extra cookie', 2], ['Cold milk', 2], ['Salted caramel dip', 1.5]),
  },
  {
    id: 'd22', name: 'Berry Ricotta Pancakes', restaurantId: 'sugar', price: 12.0,
    image: IMAGES.pancakes, ratio: '1/1', category: 'Desserts', tags: ['Vegetarian'],
    description: 'Whipped-ricotta pancakes, macerated berries, maple butter and a dusting of lemon sugar.',
    minutes: 20, rating: 4.7, boardIds: ['sweet-tooth'], accent: '#EEE5D3',
    extras: extras(['Extra berries', 2], ['Maple butter', 1], ['Whipped cream', 1]),
  },
]

export const dishById = (id: string) => dishes.find((d) => d.id === id)
export const restaurantById = (id: string) => restaurants.find((r) => r.id === id) ?? restaurants[0]
export const moreFromRestaurant = (dish: Dish) =>
  dishes.filter((d) => d.restaurantId === dish.restaurantId && d.id !== dish.id).slice(0, 3)

export function getOptionGroups(dish: Dish): OptionGroup[] {
  return [
    {
      id: 'spice',
      title: 'Spice level',
      subtitle: 'Required · choose one',
      type: 'single',
      required: true,
      options: [
        { id: 'mild', label: 'Mild', price: 0 },
        { id: 'medium', label: 'Medium', price: 0 },
        { id: 'hot', label: 'Extra hot', price: 0.5 },
      ],
    },
    {
      id: 'toppings',
      title: 'Extra toppings',
      subtitle: 'Add as many as you like',
      type: 'multi',
      options: dish.extras.map((e, i) => ({ id: `extra-${i}`, label: e.label, price: e.price })),
    },
    {
      id: 'drink',
      title: 'Make it a combo',
      subtitle: 'Optional · choose one',
      type: 'single',
      options: [
        { id: 'none', label: 'No drink', price: 0 },
        { id: 'sparkling', label: 'Sparkling water', price: 2.5 },
        { id: 'lemonade', label: 'House lemonade', price: 3.5 },
        { id: 'matcha', label: 'Iced matcha latte', price: 4.5 },
      ],
    },
  ]
}

export const currency = (n: number) => `$${n.toFixed(2)}`
