import { MenuItem } from '../types';

export const MENU_ITEMS: MenuItem[] = [
  // COFFEE & COLD BREWS
  {
    id: 'c1',
    name: 'Saffron & Pistachio Latte',
    category: 'coffee',
    description: 'Our signature signature espresso infused with real Spanish saffron syrup, garnished with hand-crushed roasted Akota pistachios.',
    price: 320,
    isVeg: true,
    isChefSpecial: true,
    image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=600&q=80',
    allergens: ['Nuts', 'Dairy'],
    calories: 220
  },
  {
    id: 'c2',
    name: 'Classic Hazelnut Cappuccino',
    category: 'coffee',
    description: 'Double shot of locally roasted Arabica beans, steamed micro-foam, and smooth roasted European hazelnut extract.',
    price: 240,
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53f?auto=format&fit=crop&w=600&q=80',
    allergens: ['Dairy', 'Nuts'],
    calories: 180
  },
  {
    id: 'c3',
    name: 'Affogato al Caffè',
    category: 'coffee',
    description: 'A scoop of creamy slow-churned Madagascan vanilla bean gelato drowned in a hot shot of robust ristretto espresso.',
    price: 260,
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1594911774802-8822a707c9f3?auto=format&fit=crop&w=600&q=80',
    allergens: ['Dairy'],
    calories: 240
  },
  {
    id: 'c4',
    name: 'Sea Salt Caramel Cold Brew',
    category: 'coffee',
    description: '24-hour slow steep cold brew layered with a velvety blanket of local sea-salted high-cream caramel cold foam.',
    price: 280,
    isVeg: true,
    isChefSpecial: true,
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=600&q=80',
    allergens: ['Dairy'],
    calories: 150
  },

  // REFRESHING BEVERAGES
  {
    id: 'b1',
    name: 'Hibiscus Rose Sparkler',
    category: 'beverages',
    description: 'A crisp, cold-brewed infusion of organic Egyptian hibiscus, fresh sweet-lime, elderflower cordial, and sparking soda.',
    price: 210,
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1497534446932-c925b458314e?auto=format&fit=crop&w=600&q=80',
    calories: 90
  },
  {
    id: 'b2',
    name: 'Charcoal Mint Lemonade',
    category: 'beverages',
    description: 'Detoxifying premium activated charcoal, cold-pressed mint syrup, squeeze of fresh organic lemons, served over crushed ice.',
    price: 190,
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80',
    calories: 60
  },

  // ALL-DAY BREAKFAST
  {
    id: 'bf1',
    name: 'Avocado Tartine with Feta',
    category: 'breakfast',
    description: 'Chunky mashed Hass avocado, premium Danish feta crumbs, sliced cherry tomatoes, radical microgreens on toasted artisanal sourdough.',
    price: 380,
    isVeg: true,
    isChefSpecial: true,
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=600&q=80',
    allergens: ['Gluten', 'Dairy'],
    calories: 340
  },
  {
    id: 'bf2',
    name: 'Truffled Wild Mushroom Toast',
    category: 'breakfast',
    description: 'Sautéed shimeji, button, and portobello mushrooms tossed in white truffle oil and fine herbs, over a spread of garlic labneh.',
    price: 360,
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1603046891744-1f76eb10aec1?auto=format&fit=crop&w=600&q=80',
    allergens: ['Gluten', 'Dairy'],
    calories: 310
  },

  // PIZZAS & MAINS
  {
    id: 'm1',
    name: 'Four-Cheese & Honey Fig Pizza',
    category: 'mains',
    description: 'Artisanal sourdough crust topped with fresh mozzarella, gorgonzola, aged parmesan, creamy goat cheese, sliced dry figs, and premium honey drizzle.',
    price: 520,
    isVeg: true,
    isChefSpecial: true,
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80',
    allergens: ['Gluten', 'Dairy'],
    calories: 650
  },
  {
    id: 'm2',
    name: 'Sun-dried Tomato & Pesto Gnocchi',
    category: 'mains',
    description: 'Hand-rolled tender potato gnocchi tossed in loaded high-aroma basil pine nut pesto, sundried Italian tomatoes, topped with micro-shaved pecorino.',
    price: 460,
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80',
    allergens: ['Gluten', 'Dairy', 'Nuts'],
    calories: 480
  },

  // SWEET DELIGHTS
  {
    id: 'd1',
    name: 'Bistro Molten Lava Fondant',
    category: 'desserts',
    description: 'Classic rich 70% dark Belgian chocolate lava cake with an oozing warm center, accompanied by house-made Tahitian vanilla gelato.',
    price: 290,
    isVeg: true,
    isChefSpecial: true,
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80',
    allergens: ['Dairy', 'Gluten'],
    calories: 420
  },
  {
    id: 'd2',
    name: 'Rose & Cardamom Tres Leches',
    category: 'desserts',
    description: 'A signature local adaptation. Soft vanilla sponge soaked in a fragrant cardamom, saffron, and organic rosewater infused rich three-milk blend.',
    price: 310,
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=600&q=80',
    allergens: ['Dairy', 'Gluten'],
    calories: 390
  }
];
