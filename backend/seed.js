const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Recipe = require('./models/Recipe');

// Load environment variables
dotenv.config();

const recipes = [
  // --- INDIAN CUISINE ---
  // South Indian
  {
    name: 'Masala Dosa',
    description: 'Crispy fermented crepes filled with a spiced savory potato mash, served with coconut chutney and sambar.',
    cuisine: 'Indian',
    subCuisine: 'South Indian',
    category: 'Vegetarian',
    ingredients: [
      'Rice',
      'Urad dal (black gram)',
      'Potato',
      'Onion',
      'Mustard seeds',
      'Curry leaves',
      'Turmeric',
      'Green chillies',
      'Ghee',
      'Salt'
    ],
    instructions: [
      'Soak rice and urad dal for 6 hours, blend into a smooth batter, and ferment overnight.',
      'Boil and mash potatoes. Sauté mustard seeds, curry leaves, onions, green chillies, and turmeric in ghee.',
      'Mix the spiced potato filling (masala).',
      'Heat a tawa (griddle), pour a ladle of batter, and spread thinly in concentric circles.',
      'Drizzle oil/ghee, cook until crispy and golden brown, place potato masala in the center, fold, and serve hot.'
    ],
    calories: 320,
    preparationTime: 20,
    cookingTime: 25,
    image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=800&q=80',
    externalLink: 'https://en.wikipedia.org/wiki/Dosa'
  },
  {
    name: 'Idli Sambar',
    description: 'Soft steamed rice cakes served with a hot, tangy lentil vegetable stew.',
    cuisine: 'Indian',
    subCuisine: 'South Indian',
    category: 'Vegan',
    ingredients: [
      'Idli rice',
      'Urad dal',
      'Toor dal (pigeon peas)',
      'Tamarind',
      'Tomato',
      'Drumstick',
      'Sambar powder',
      'Mustard seeds',
      'Curry leaves'
    ],
    instructions: [
      'Soak and grind idli rice and urad dal, then ferment the batter overnight.',
      'Pour batter into greased idli molds and steam for 10-12 minutes.',
      'Cook toor dal with drumstick and tomatoes.',
      'Add tamarind extract and sambar powder, simmer until fragrant.',
      'Temper with mustard seeds and curry leaves in oil, then serve hot with idlis.'
    ],
    calories: 250,
    preparationTime: 15,
    cookingTime: 30,
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80',
    externalLink: 'https://en.wikipedia.org/wiki/Idli'
  },
  {
    name: 'Chicken Biryani',
    description: 'Fragrant basmati rice layered with juicy marinated chicken, caramelised onions, and aromatic spices.',
    cuisine: 'Indian',
    subCuisine: 'South Indian',
    category: 'Non-Vegetarian',
    ingredients: [
      'Basmati rice',
      'Chicken',
      'Yogurt',
      'Onion',
      'Tomato',
      'Ginger garlic paste',
      'Biryani masala',
      'Mint leaves',
      'Coriander',
      'Saffron'
    ],
    instructions: [
      'Marinate chicken with yogurt, ginger garlic paste, and spices for at least 1 hour.',
      'Par-cook basmati rice with whole spices until 70% done.',
      'Cook marinated chicken until tender in a heavy-bottomed pot.',
      'Layer par-cooked rice over chicken, garnish with fried onions, mint, and saffron milk.',
      'Seal and cook on low heat (Dum) for 20 minutes before serving.'
    ],
    calories: 550,
    preparationTime: 30,
    cookingTime: 45,
    image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=800&q=80',
    externalLink: 'https://en.wikipedia.org/wiki/Biryani'
  },
  {
    name: 'Chettinad Chicken Curry',
    description: 'A fiery South Indian chicken curry spiced with freshly roasted peppercorns and aromatic seeds.',
    cuisine: 'Indian',
    subCuisine: 'South Indian',
    category: 'Non-Vegetarian',
    ingredients: [
      'Chicken',
      'Onion',
      'Tomato',
      'Black peppercorns',
      'Fennel seeds',
      'Dry red chillies',
      'Coconut',
      'Curry leaves',
      'Ginger garlic paste'
    ],
    instructions: [
      'Dry roast peppercorns, fennel seeds, coriander seeds, and dry red chillies, then grind with coconut.',
      'Sauté onions, curry leaves, and ginger garlic paste in sesame oil.',
      'Add chicken pieces and sear on high heat.',
      'Mix in cooked tomato paste and ground spice paste with water.',
      'Simmer until chicken is fully tender and oil separates.'
    ],
    calories: 420,
    preparationTime: 20,
    cookingTime: 35,
    image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80',
    externalLink: ''
  },

  // North Indian
  {
    name: 'Paneer Butter Masala',
    description: 'Cubes of cottage cheese simmered in a rich, creamy tomato and cashew nut gravy.',
    cuisine: 'Indian',
    subCuisine: 'North Indian',
    category: 'Vegetarian',
    ingredients: [
      'Paneer (cottage cheese)',
      'Tomato',
      'Butter',
      'Heavy cream',
      'Cashew nuts',
      'Onion',
      'Garam masala',
      'Kasuri methi (dried fenugreek)',
      'Ginger'
    ],
    instructions: [
      'Blend boiled tomatoes, onions, and cashews into a fine paste.',
      'Melt butter in a pan, add ginger garlic paste and tomato purée.',
      'Cook until oil separates, then add spice powders and water.',
      'Add paneer cubes and simmer for 5 minutes.',
      'Finish with cream and crushed kasuri methi before serving with naan or rice.'
    ],
    calories: 410,
    preparationTime: 15,
    cookingTime: 25,
    image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=800&q=80',
    externalLink: 'https://en.wikipedia.org/wiki/Paneer_butter_masala'
  },
  {
    name: 'Chole',
    description: 'Tangy and spicy chickpea curry cooked with black tea, ginger, and North Indian ground spices.',
    cuisine: 'Indian',
    subCuisine: 'North Indian',
    category: 'Vegan',
    ingredients: [
      'Chickpeas',
      'Onion',
      'Tomato',
      'Tea bag (for dark color)',
      'Chole masala',
      'Cumin seeds',
      'Ginger',
      'Amchur (dry mango powder)',
      'Oil'
    ],
    instructions: [
      'Soak chickpeas overnight and pressure cook with a tea bag and salt.',
      'Sauté onions, ginger, and garlic in oil until golden brown.',
      'Add tomato purée and chole masala; cook until oil releases.',
      'Add boiled chickpeas and simmer until gravy thickens.',
      'Finish with amchur powder and fresh coriander.'
    ],
    calories: 310,
    preparationTime: 15,
    cookingTime: 40,
    image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=800&q=80',
    externalLink: ''
  },
  {
    name: 'Rajma',
    description: 'Hearty red kidney beans slow-cooked in a spiced tomato-onion thick gravy, best enjoyed with steamed rice.',
    cuisine: 'Indian',
    subCuisine: 'North Indian',
    category: 'Vegan',
    ingredients: [
      'Red kidney beans',
      'Onion',
      'Tomato',
      'Ginger garlic paste',
      'Cumin seeds',
      'Coriander powder',
      'Garam masala',
      'Chilli powder',
      'Mustard oil'
    ],
    instructions: [
      'Soak kidney beans overnight and pressure cook until soft.',
      'Sauté cumin seeds, chopped onions, and ginger-garlic paste in mustard oil.',
      'Add tomato puree and cook with dried spices until fragrant.',
      'Add cooked kidney beans with their cooking water and simmer for 20 minutes.',
      'Garnish with coriander and serve hot with basmati rice.'
    ],
    calories: 340,
    preparationTime: 15,
    cookingTime: 45,
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80',
    externalLink: ''
  },
  {
    name: 'Vegetable Biryani',
    description: 'Aromatic basmati rice layered with mixed vegetables, saffron, mint, and authentic spices.',
    cuisine: 'Indian',
    subCuisine: 'North Indian',
    category: 'Vegetarian',
    ingredients: [
      'Basmati rice',
      'Potato',
      'Carrot',
      'Green peas',
      'Cauliflower',
      'Yogurt',
      'Biryani masala',
      'Fried onions',
      'Ghee',
      'Saffron'
    ],
    instructions: [
      'Par-cook basmati rice with whole spices.',
      'Sauté mixed vegetables with yogurt and biryani masala until cooked through.',
      'Layer vegetables and rice in a pot.',
      'Top with ghee, saffron infused milk, fried onions, and mint leaves.',
      'Cover tightly and steam on low heat for 15 minutes.'
    ],
    calories: 380,
    preparationTime: 25,
    cookingTime: 35,
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80',
    externalLink: ''
  },
  {
    name: 'Butter Chicken',
    description: 'Tender tandoori chicken cooked in a velvety, mild tomato, cream, and butter gravy.',
    cuisine: 'Indian',
    subCuisine: 'North Indian',
    category: 'Non-Vegetarian',
    ingredients: [
      'Chicken',
      'Yogurt',
      'Tomato',
      'Butter',
      'Heavy cream',
      'Ginger garlic paste',
      'Kashmiri chilli powder',
      'Kasuri methi',
      'Garam masala'
    ],
    instructions: [
      'Marinate chicken in yogurt and spices; grill until charred.',
      'Cook tomato puree with ginger, garlic, butter, and spices until soft.',
      'Blend the tomato mix into a smooth sauce.',
      'Add grilled chicken pieces into the gravy and simmer.',
      'Stir in heavy cream and kasuri methi before serving.'
    ],
    calories: 490,
    preparationTime: 25,
    cookingTime: 30,
    image: 'https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?auto=format&fit=crop&w=800&q=80',
    externalLink: 'https://en.wikipedia.org/wiki/Butter_chicken'
  },
  {
    name: 'Palak Paneer',
    description: 'Indian cottage cheese cooked in a silky, vibrant smooth spinach sauce spiced with cumin and garlic.',
    cuisine: 'Indian',
    subCuisine: 'North Indian',
    category: 'Vegetarian',
    ingredients: [
      'Paneer',
      'Fresh spinach',
      'Garlic',
      'Onion',
      'Tomato',
      'Cumin seeds',
      'Garam masala',
      'Cream',
      'Green chillies'
    ],
    instructions: [
      'Blanch spinach leaves in hot water and blend into a purée.',
      'Sauté cumin seeds, finely chopped garlic, and onions until lightly golden.',
      'Add tomatoes, green chillies, and spice powders.',
      'Pour in spinach purée and simmer for 5 minutes.',
      'Add paneer cubes and finish with a dash of heavy cream.'
    ],
    calories: 330,
    preparationTime: 15,
    cookingTime: 20,
    image: 'https://images.unsplash.com/photo-1610057099443-fce8c4d50f91?auto=format&fit=crop&w=800&q=80',
    externalLink: ''
  },

  // West Indian
  {
    name: 'Vada Pav',
    description: 'Mumbai iconic street food featuring a spiced deep-fried potato dumpling served inside a bread bun with garlic chutney.',
    cuisine: 'Indian',
    subCuisine: 'West Indian',
    category: 'Vegetarian',
    ingredients: [
      'Potato',
      'Gram flour (besan)',
      'Pav (bread bun)',
      'Garlic',
      'Mustard seeds',
      'Curry leaves',
      'Dry garlic chutney',
      'Green chillies',
      'Oil'
    ],
    instructions: [
      'Boil potatoes and temper with mustard seeds, curry leaves, garlic, and green chillies.',
      'Form into round balls.',
      'Dip potato balls in a seasoned gram flour batter.',
      'Deep fry in hot oil until crisp and golden.',
      'Slit pav buns, apply spicy dry garlic chutney, insert hot vada, and serve immediately.'
    ],
    calories: 290,
    preparationTime: 20,
    cookingTime: 15,
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80',
    externalLink: 'https://en.wikipedia.org/wiki/Vada_pav'
  },
  {
    name: 'Dhokla',
    description: 'Spongy and savory steamed cake made from fermented gram flour, tempered with mustard seeds and curry leaves.',
    cuisine: 'Indian',
    subCuisine: 'West Indian',
    category: 'Vegan',
    ingredients: [
      'Gram flour (besan)',
      'Semolina (suji)',
      'Lemon juice',
      'Fruit salt (Eno)',
      'Mustard seeds',
      'Green chillies',
      'Curry leaves',
      'Sugar',
      'Coriander'
    ],
    instructions: [
      'Mix gram flour, semolina, lemon juice, turmeric, and water to make a smooth batter.',
      'Add fruit salt just before steaming and pour into a greased pan.',
      'Steam for 15-20 minutes until a toothpick inserted comes out clean.',
      'Prepare tempering of mustard seeds, green chillies, and curry leaves in warm sweet water.',
      'Pour tempering over sliced dhokla and garnish with coriander.'
    ],
    calories: 180,
    preparationTime: 10,
    cookingTime: 20,
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80',
    externalLink: ''
  },
  {
    name: 'Pav Bhaji',
    description: 'A thick, spicy mashed vegetable curry served with hot butter-toasted bread rolls.',
    cuisine: 'Indian',
    subCuisine: 'West Indian',
    category: 'Vegetarian',
    ingredients: [
      'Potato',
      'Cauliflower',
      'Green peas',
      'Tomato',
      'Capsicum',
      'Butter',
      'Pav bhaji masala',
      'Onion',
      'Lemon'
    ],
    instructions: [
      'Boil potatoes, cauliflower, and green peas, then mash thoroughly.',
      'Sauté onions, capsicum, and tomatoes in lots of butter.',
      'Add pav bhaji masala, red chilli powder, and mashed vegetables.',
      'Simmer with water while mashing further until smooth.',
      'Toast pav buns with butter and serve with sliced lemon and chopped onion.'
    ],
    calories: 410,
    preparationTime: 20,
    cookingTime: 30,
    image: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=800&q=80',
    externalLink: ''
  },
  {
    name: 'Dal Baati Churma',
    description: 'Traditional Rajasthani delicacy of baked hard wheat rolls served with spiced mixed lentils and sweet crumbled churma.',
    cuisine: 'Indian',
    subCuisine: 'West Indian',
    category: 'Vegetarian',
    ingredients: [
      'Whole wheat flour',
      'Toor dal',
      'Chana dal',
      'Ghee',
      'Jaggery powder',
      'Cumin seeds',
      'Garam masala',
      'Cardamom powder'
    ],
    instructions: [
      'Knead stiff dough with wheat flour, ghee, and water; shape into dough balls (baatis).',
      'Bake baatis in an oven or tandoor until golden brown, then dip in warm melted ghee.',
      'Pressure cook mixed lentils and temper with cumin, garlic, and spices for the dal.',
      'Crush baked baatis and mix with jaggery and cardamom to prepare churma.',
      'Serve hot dal, baatis, and churma together.'
    ],
    calories: 620,
    preparationTime: 30,
    cookingTime: 45,
    image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=800&q=80',
    externalLink: ''
  },

  // East Indian
  {
    name: 'Machher Jhol',
    description: 'Classic Bengali light and flavorful fish curry stewed with potatoes, mustard oil, and Nigella seeds.',
    cuisine: 'Indian',
    subCuisine: 'East Indian',
    category: 'Non-Vegetarian',
    ingredients: [
      'Rohu or Katla fish steaks',
      'Potato',
      'Mustard oil',
      'Panch phoron (5 spice mix)',
      'Turmeric',
      'Green chillies',
      'Tomato',
      'Ginger paste'
    ],
    instructions: [
      'Marinate fish steaks with turmeric powder and salt, then shallow fry in mustard oil.',
      'Fry potato wedges lightly in the same oil.',
      'Add panch phoron, green chillies, and ginger paste to hot oil.',
      'Add tomato, turmeric, cumin powder, and water to make a thin broth.',
      'Add fried fish and potatoes; simmer until potatoes are soft.'
    ],
    calories: 360,
    preparationTime: 15,
    cookingTime: 25,
    image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=800&q=80',
    externalLink: ''
  },
  {
    name: 'Bengali Vegetable Ghugni',
    description: 'A comforting East Indian curry made of yellow dried peas cooked with cumin, ginger, and coconut bits.',
    cuisine: 'Indian',
    subCuisine: 'East Indian',
    category: 'Vegan',
    ingredients: [
      'Yellow dried peas',
      'Potato',
      'Coconut slices',
      'Tomato',
      'Cumin seeds',
      'Ginger paste',
      'Bhaja masala (roasted spice powder)',
      'Green chillies'
    ],
    instructions: [
      'Soak yellow peas overnight and boil until cooked.',
      'Fry small coconut bits in oil until golden.',
      'Sauté cumin seeds, ginger paste, and chopped tomatoes.',
      'Add cooked peas, fried coconut bits, and boiled potato cubes with water.',
      'Simmer and garnish with bhaja masala and chopped coriander.'
    ],
    calories: 270,
    preparationTime: 15,
    cookingTime: 30,
    image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=800&q=80',
    externalLink: ''
  },
  {
    name: 'Kosha Mangsho',
    description: 'Rich Bengali-style slow-cooked mutton gravy cooked with thick onion, ginger, and aromatic ground spices.',
    cuisine: 'Indian',
    subCuisine: 'East Indian',
    category: 'Non-Vegetarian',
    ingredients: [
      'Mutton (goat meat)',
      'Yogurt',
      'Onion',
      'Mustard oil',
      'Ginger garlic paste',
      'Potato',
      'Garam masala',
      'Red chilli powder'
    ],
    instructions: [
      'Marinate mutton in yogurt, mustard oil, and spices for 2 hours.',
      'Fry halved potatoes in mustard oil and set aside.',
      'Sauté sliced onions until deep golden brown, then cook with ginger-garlic paste.',
      'Add marinated mutton and slow cook (kosha) on medium-low heat for 1 hour.',
      'Add fried potatoes and a little hot water, simmer until meat is tender.'
    ],
    calories: 580,
    preparationTime: 30,
    cookingTime: 75,
    image: 'https://images.unsplash.com/photo-1545247181-516773cae754?auto=format&fit=crop&w=800&q=80',
    externalLink: ''
  },

  // --- CHINESE CUISINE ---
  {
    name: 'Yangchow Fried Rice',
    description: 'Classic Chinese wok-fried jasmine rice tossed with scrambled eggs, diced vegetables, and soy sauce.',
    cuisine: 'Chinese',
    subCuisine: 'Cantonese',
    category: 'Non-Vegetarian',
    ingredients: [
      'Cooked Jasmine rice',
      'Eggs',
      'Shrimp or Chicken bits',
      'Green peas',
      'Carrot',
      'Spring onion',
      'Soy sauce',
      'Sesame oil',
      'White pepper'
    ],
    instructions: [
      'Scramble beaten eggs in a roaring hot wok with oil.',
      'Add diced chicken/shrimp and fry until cooked.',
      'Toss in diced carrots and green peas.',
      'Add cold leftover jasmine rice, break up clumps, and stir fry over high heat.',
      'Season with light soy sauce, white pepper, sesame oil, and spring onions.'
    ],
    calories: 430,
    preparationTime: 15,
    cookingTime: 15,
    image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=800&q=80',
    externalLink: ''
  },
  {
    name: 'Vegetable Manchurian',
    description: 'Crispy fried vegetable balls tossed in a savory, tangy Indo-Chinese garlic soy sauce.',
    cuisine: 'Chinese',
    subCuisine: 'Indo-Chinese',
    category: 'Vegan',
    ingredients: [
      'Cabbage',
      'Carrot',
      'Capsicum',
      'Cornflour',
      'Soy sauce',
      'Chilli sauce',
      'Garlic',
      'Ginger',
      'Spring onions'
    ],
    instructions: [
      'Finely grate cabbage and carrots, squeeze out excess water.',
      'Mix with cornflour, salt, pepper, and shape into small dumplings.',
      'Deep fry dumplings until crispy.',
      'Sauté minced garlic, ginger, and chillies in high heat wok.',
      'Add soy sauce, chilli sauce, cornflour slurry, and toss fried balls in sauce.'
    ],
    calories: 320,
    preparationTime: 25,
    cookingTime: 20,
    image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=800&q=80',
    externalLink: ''
  },
  {
    name: 'Vegetable Chow Mein',
    description: 'Stir-fried Chinese noodles tossed with crisp bell peppers, cabbage, soy sauce, and sesame oil.',
    cuisine: 'Chinese',
    subCuisine: 'Cantonese',
    category: 'Vegetarian',
    ingredients: [
      'Egg noodles',
      'Capsicum',
      'Cabbage',
      'Carrot',
      'Dark soy sauce',
      'Vinegar',
      'Garlic',
      'Sesame oil',
      'Spring onions'
    ],
    instructions: [
      'Boil egg noodles, drain, and toss with a drop of oil.',
      'Heat oil in a wok on high heat, stir-fry garlic and sliced veggies for 2 minutes.',
      'Add boiled noodles.',
      'Pour dark soy sauce, chilli sauce, and vinegar over the noodles.',
      'Toss vigorously over high heat and serve hot with spring onion garnish.'
    ],
    calories: 390,
    preparationTime: 15,
    cookingTime: 15,
    image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=800&q=80',
    externalLink: ''
  },
  {
    name: 'Kung Pao Chicken',
    description: 'Szechuan classic stir-fry dish of diced chicken, crunchy peanuts, and dried red chillies in a sweet & spicy sauce.',
    cuisine: 'Chinese',
    subCuisine: 'Szechuan',
    category: 'Non-Vegetarian',
    ingredients: [
      'Chicken breast',
      'Peanuts',
      'Szechuan peppercorns',
      'Dried red chillies',
      'Soy sauce',
      'Shaoxing wine / Vinegar',
      'Garlic',
      'Ginger',
      'Cornstarch'
    ],
    instructions: [
      'Marinate diced chicken with soy sauce and cornstarch.',
      'Fry peanuts until golden brown and drain.',
      'Stir fry dried red chillies and Szechuan peppercorns in hot wok.',
      'Add chicken pieces and cook through.',
      'Add garlic, ginger, sauce mix, and toss in roasted peanuts.'
    ],
    calories: 470,
    preparationTime: 20,
    cookingTime: 15,
    image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=800&q=80',
    externalLink: ''
  },
  {
    name: 'Mapo Tofu',
    description: 'Silken tofu cubes simmered in a spicy, fiery red bean chili sauce with minced beef.',
    cuisine: 'Chinese',
    subCuisine: 'Szechuan',
    category: 'Non-Vegetarian',
    ingredients: [
      'Silken tofu',
      'Minced beef',
      'Doubanjiang (Szechuan chili paste)',
      'Szechuan peppercorn powder',
      'Garlic',
      'Ginger',
      'Chicken broth',
      'Cornstarch slurry',
      'Spring onions'
    ],
    instructions: [
      'Cut tofu into small cubes and blanch in salted boiling water.',
      'Stir-fry minced beef until browned in a hot wok.',
      'Add garlic, ginger, and Doubanjiang chili paste.',
      'Pour in broth, simmer gently with tofu cubes for 5 minutes.',
      'Thicken with cornstarch slurry and top with grounded Szechuan pepper.'
    ],
    calories: 360,
    preparationTime: 15,
    cookingTime: 15,
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80',
    externalLink: ''
  },
  {
    name: 'Sweet and Sour Chicken',
    description: 'Crispy battered chicken nuggets tossed with bell peppers, pineapple chunks, and glossy sweet & sour glaze.',
    cuisine: 'Chinese',
    subCuisine: 'Cantonese',
    category: 'Non-Vegetarian',
    ingredients: [
      'Chicken thigh',
      'Pineapple chunks',
      'Bell peppers',
      'Tomato ketchup',
      'Rice vinegar',
      'Sugar',
      'Cornstarch',
      'Egg',
      'Oil'
    ],
    instructions: [
      'Coat chicken pieces in egg and cornstarch batter, deep fry until crisp.',
      'In a saucepan, mix ketchup, vinegar, sugar, and water to make sweet & sour glaze.',
      'Stir fry diced bell peppers and pineapple chunks.',
      'Combine sauce, fried chicken, and pineapple in the wok.',
      'Toss until sauce coats chicken completely.'
    ],
    calories: 510,
    preparationTime: 20,
    cookingTime: 20,
    image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=800&q=80',
    externalLink: ''
  },

  // --- JAPANESE CUISINE ---
  {
    name: 'Nigiri Sushi',
    description: 'Hand-pressed sushi rice topped with premium fresh slice of raw salmon and served with wasabi.',
    cuisine: 'Japanese',
    subCuisine: 'Traditional',
    category: 'Non-Vegetarian',
    ingredients: [
      'Sushi rice',
      'Rice vinegar',
      'Sugar',
      'Fresh raw Salmon / Tuna',
      'Wasabi paste',
      'Soy sauce',
      'Pickled ginger'
    ],
    instructions: [
      'Season warm cooked sushi rice with rice vinegar, sugar, and salt.',
      'Slice fresh sushi-grade salmon into thin rectangles.',
      'Form small oval rice mounds by hand.',
      'Dab a tiny smear of wasabi on each fish slice.',
      'Place salmon over rice mound, press gently, and serve with soy sauce and pickled ginger.'
    ],
    calories: 310,
    preparationTime: 25,
    cookingTime: 15,
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=800&q=80',
    externalLink: ''
  },
  {
    name: 'Tonkotsu Ramen',
    description: 'Rich pork bone broth served with tender chashu pork, soft-boiled egg, and ramen wheat noodles.',
    cuisine: 'Japanese',
    subCuisine: 'Traditional',
    category: 'Non-Vegetarian',
    ingredients: [
      'Ramen noodles',
      'Pork bone broth',
      'Pork belly (Chashu)',
      'Ramen soft-boiled egg',
      'Nori (seaweed sheets)',
      'Green onions',
      'Bamboo shoots (Menma)',
      'Garlic oil'
    ],
    instructions: [
      'Simmer rich pork bone broth for hours until milky and creamy.',
      'Boil ramen noodles until al dente.',
      'Place hot broth in bowl, stir in soy tare flavor base.',
      'Add cooked noodles to the bowl.',
      'Top with sliced chashu pork, halved soft egg, menma, nori sheet, and scallions.'
    ],
    calories: 640,
    preparationTime: 30,
    cookingTime: 60,
    image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=80',
    externalLink: ''
  },
  {
    name: 'Teriyaki Chicken',
    description: 'Juicy pan-seared chicken thighs glazed with a sweet and savory soy-mirin teriyaki glaze.',
    cuisine: 'Japanese',
    subCuisine: 'Traditional',
    category: 'Non-Vegetarian',
    ingredients: [
      'Chicken thighs',
      'Soy sauce',
      'Mirin',
      'Sake',
      'Sugar',
      'Ginger',
      'Sesame seeds',
      'Steamed rice'
    ],
    instructions: [
      'Mix soy sauce, mirin, sake, sugar, and grated ginger to prepare teriyaki sauce.',
      'Sear chicken thighs skin-side down until golden brown.',
      'Flip chicken and cook through.',
      'Pour teriyaki sauce into pan; simmer until sauce thickens to a shiny glaze.',
      'Slice chicken, sprinkle sesame seeds, and serve over rice.'
    ],
    calories: 450,
    preparationTime: 15,
    cookingTime: 20,
    image: 'https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?auto=format&fit=crop&w=800&q=80',
    externalLink: ''
  },
  {
    name: 'Vegetable Tempura',
    description: 'Assorted crisp fried fresh vegetables coated in a light ice-cold Japanese batter.',
    cuisine: 'Japanese',
    subCuisine: 'Traditional',
    category: 'Vegetarian',
    ingredients: [
      'Sweet potato',
      'Eggplant',
      'Bell pepper',
      'Zucchini',
      'All-purpose flour',
      'Ice cold water',
      'Egg yolk',
      'Tentsuyu dipping sauce'
    ],
    instructions: [
      'Slice sweet potato, eggplant, zucchini, and peppers thinly.',
      'Whisk cold water, egg yolk, and flour together lightly without over-mixing.',
      'Heat oil to 175°C (350°F).',
      'Dip vegetable slices in cold batter and fry for 2-3 minutes until light crisp.',
      'Drain on paper towels and serve immediately with tentsuyu sauce.'
    ],
    calories: 290,
    preparationTime: 15,
    cookingTime: 15,
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80',
    externalLink: ''
  },
  {
    name: 'Miso Soup',
    description: 'Traditional Japanese starter broth made of dashi stock, miso soybean paste, tofu, and wakame seaweed.',
    cuisine: 'Japanese',
    subCuisine: 'Traditional',
    category: 'Vegan',
    ingredients: [
      'Kombu kelp dashi stock',
      'White Miso paste',
      'Silken tofu',
      'Wakame seaweed',
      'Green onion'
    ],
    instructions: [
      'Rehydrate wakame seaweed in cold water for 5 minutes.',
      'Heat dashi stock in a pot until simmering.',
      'Add cubed silken tofu and rehydrated wakame.',
      'Dissolve miso paste into hot stock using a ladle and sieve.',
      'Turn off heat before boiling, stir gently, and serve topped with sliced green onion.'
    ],
    calories: 90,
    preparationTime: 10,
    cookingTime: 10,
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80',
    externalLink: ''
  },

  // --- KOREAN CUISINE ---
  {
    name: 'Bibimbap',
    description: 'Iconic Korean rice bowl topped with sauteed vegetables, marinated beef, fried egg, and gochujang paste.',
    cuisine: 'Korean',
    subCuisine: 'Traditional',
    category: 'Non-Vegetarian',
    ingredients: [
      'Cooked rice',
      'Marinated sliced beef',
      'Spinach',
      'Bean sprouts',
      'Carrot',
      'Shiitake mushroom',
      'Egg',
      'Gochujang (chili paste)',
      'Sesame oil'
    ],
    instructions: [
      'Sauté each vegetable individually with garlic and sesame oil.',
      'Stir fry beef until browned.',
      'Place warm rice in a large bowl.',
      'Arrange vegetables and beef neatly around the rice bowl.',
      'Top with a fried egg and a generous dollop of Gochujang sauce.'
    ],
    calories: 520,
    preparationTime: 25,
    cookingTime: 20,
    image: 'https://images.unsplash.com/photo-1553163147-622ab57be1c7?auto=format&fit=crop&w=800&q=80',
    externalLink: ''
  },
  {
    name: 'Kimchi Fried Rice',
    description: 'Flavorful Korean stir-fried rice made with spicy aged kimchi, gochujang, and sesame seeds.',
    cuisine: 'Korean',
    subCuisine: 'Traditional',
    category: 'Vegan',
    ingredients: [
      'Aged vegan Kimchi',
      'Cooked leftover rice',
      'Kimchi juice',
      'Gochujang',
      'Garlic',
      'Sesame oil',
      'Green onion',
      'Nori flakes'
    ],
    instructions: [
      'Chop aged kimchi into small bites.',
      'Sauté garlic and kimchi in sesame oil until fragrant.',
      'Add Gochujang and kimchi juice.',
      'Add rice and stir-fry over medium-high heat until rice turns red and glossy.',
      'Garnish with green onions and crushed nori flakes.'
    ],
    calories: 340,
    preparationTime: 10,
    cookingTime: 15,
    image: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?auto=format&fit=crop&w=800&q=80',
    externalLink: ''
  },
  {
    name: 'Beef Bulgogi',
    description: 'Thinly sliced tender beef marinated in sweet soy sauce, pear puree, garlic, and sesame oil.',
    cuisine: 'Korean',
    subCuisine: 'Traditional',
    category: 'Non-Vegetarian',
    ingredients: [
      'Thinly sliced ribeye beef',
      'Soy sauce',
      'Grated Asian pear',
      'Brown sugar',
      'Garlic',
      'Sesame oil',
      'Green onions',
      'Onion'
    ],
    instructions: [
      'Blend Asian pear, soy sauce, garlic, sugar, and sesame oil into marinade.',
      'Marinate beef slices for 1 hour.',
      'Sauté sliced onions and marinated beef over high heat.',
      'Cook quickly for 3-5 minutes until caramelized.',
      'Sprinkle green onions and sesame seeds before serving.'
    ],
    calories: 480,
    preparationTime: 20,
    cookingTime: 10,
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
    externalLink: ''
  },
  {
    name: 'Tteokbokki',
    description: 'Chewy Korean rice cakes simmered in a sweet and spicy gochujang broth with fish cakes.',
    cuisine: 'Korean',
    subCuisine: 'Street Food',
    category: 'Vegetarian',
    ingredients: [
      'Korean rice cakes (Tteok)',
      'Gochujang',
      'Gochugaru (chili flakes)',
      'Soy sauce',
      'Sugar',
      'Vegetable broth',
      'Hard boiled egg',
      'Green onions'
    ],
    instructions: [
      'Soak rice cakes in warm water for 10 minutes.',
      'Bring vegetable broth, gochujang, gochugaru, soy sauce, and sugar to boil.',
      'Add rice cakes and boil for 10 minutes until sauce thickens.',
      'Add boiled egg and simmer until sauce becomes sticky.',
      'Garnish with chopped scallions.'
    ],
    calories: 380,
    preparationTime: 15,
    cookingTime: 20,
    image: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?auto=format&fit=crop&w=800&q=80',
    externalLink: ''
  },

  // --- ASIAN CUISINE (OTHER) ---
  {
    name: 'Thai Green Curry',
    description: 'Aromatic Thai curry cooked with green curry paste, coconut milk, eggplant, and bamboo shoots.',
    cuisine: 'Asian',
    subCuisine: 'Thai',
    category: 'Vegan',
    ingredients: [
      'Thai green curry paste',
      'Coconut milk',
      'Tofu',
      'Thai eggplant',
      'Bamboo shoots',
      'Kaffir lime leaves',
      'Thai basil leaves',
      'Soy sauce'
    ],
    instructions: [
      'Fry green curry paste in a skillet with a spoon of thick coconut cream.',
      'Pour in remaining coconut milk and bring to boil.',
      'Add cubed tofu, Thai eggplant, and bamboo shoots.',
      'Simmer until veggies are tender.',
      'Stir in soy sauce, torn kaffir lime leaves, and fresh Thai basil.'
    ],
    calories: 410,
    preparationTime: 15,
    cookingTime: 20,
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80',
    externalLink: ''
  },
  {
    name: 'Pad Thai',
    description: 'Stir-fried rice noodles with shrimp, bean sprouts, crushed peanuts, tamarind, and eggs.',
    cuisine: 'Asian',
    subCuisine: 'Thai',
    category: 'Non-Vegetarian',
    ingredients: [
      'Flat rice noodles',
      'Shrimp',
      'Tofu',
      'Eggs',
      'Tamarind paste',
      'Fish sauce',
      'Palm sugar',
      'Bean sprouts',
      'Crushed peanuts'
    ],
    instructions: [
      'Soak rice noodles in warm water until soft.',
      'Mix tamarind paste, fish sauce, and palm sugar to make sauce.',
      'Stir fry shrimp and tofu in hot wok.',
      'Push to side, scramble eggs, add noodles and tamarind sauce.',
      'Toss with bean sprouts and serve topped with roasted crushed peanuts and lime wedge.'
    ],
    calories: 490,
    preparationTime: 20,
    cookingTime: 15,
    image: 'https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&w=800&q=80',
    externalLink: ''
  },
  {
    name: 'Chicken Satay',
    description: 'Grilled marinated skewers of chicken served with a creamy spiced peanut sauce.',
    cuisine: 'Asian',
    subCuisine: 'Southeast Asian',
    category: 'Non-Vegetarian',
    ingredients: [
      'Chicken breast',
      'Lemongrass',
      'Turmeric',
      'Garlic',
      'Peanut butter',
      'Coconut milk',
      'Soy sauce',
      'Brown sugar'
    ],
    instructions: [
      'Blend lemongrass, turmeric, garlic, soy sauce, and oil into marinade.',
      'Marinate chicken strips and thread onto wooden skewers.',
      'Grill skewers on high flame until cooked and charred.',
      'Simmer peanut butter, coconut milk, soy sauce, and sugar to make sauce.',
      'Serve warm skewers drizzled with peanut sauce.'
    ],
    calories: 390,
    preparationTime: 25,
    cookingTime: 15,
    image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=800&q=80',
    externalLink: ''
  },

  // --- AMERICAN CUISINE ---
  {
    name: 'Classic Fluffy Pancakes',
    description: 'Golden fluffy stack of American pancakes served with maple syrup and melted butter.',
    cuisine: 'American',
    subCuisine: 'Breakfast',
    category: 'Vegetarian',
    ingredients: [
      'All-purpose flour',
      'Baking powder',
      'Milk',
      'Egg',
      'Butter',
      'Sugar',
      'Maple syrup',
      'Vanilla extract'
    ],
    instructions: [
      'Whisk dry ingredients (flour, baking powder, sugar, salt) in a bowl.',
      'Whisk milk, egg, melted butter, and vanilla extract in another bowl.',
      'Combine wet and dry ingredients gently until just mixed.',
      'Pour batter onto hot oiled skillet and cook until bubbles form on top.',
      'Flip pancake and cook until golden brown; serve with warm maple syrup.'
    ],
    calories: 350,
    preparationTime: 10,
    cookingTime: 15,
    image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=800&q=80',
    externalLink: ''
  },
  {
    name: 'Classic Cheeseburger',
    description: 'Juicy beef patty topped with melted cheddar cheese, lettuce, tomato, pickles in toasted brioche bun.',
    cuisine: 'American',
    subCuisine: 'Fast Food',
    category: 'Non-Vegetarian',
    ingredients: [
      'Ground beef patty',
      'Cheddar cheese slice',
      'Brioche burger bun',
      'Lettuce',
      'Tomato',
      'Pickles',
      'Onion',
      'Burger sauce'
    ],
    instructions: [
      'Season ground beef patty with salt and pepper.',
      'Sear patty on hot griddle for 3 minutes per side.',
      'Place cheddar cheese slice on patty to melt.',
      'Toast brioche buns with butter.',
      'Assemble burger with sauce, lettuce, tomato, patty, pickles, and top bun.'
    ],
    calories: 590,
    preparationTime: 15,
    cookingTime: 10,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80',
    externalLink: ''
  },
  {
    name: 'Baked Macaroni and Cheese',
    description: 'Elbow macaroni baked in a rich, creamy three-cheese sauce topped with crispy breadcrumbs.',
    cuisine: 'American',
    subCuisine: 'Comfort Food',
    category: 'Vegetarian',
    ingredients: [
      'Elbow macaroni',
      'Cheddar cheese',
      'Mozzarella cheese',
      'Parmesan cheese',
      'Butter',
      'Flour',
      'Milk',
      'Breadcrumbs'
    ],
    instructions: [
      'Boil macaroni in salted water until al dente.',
      'Make a roux with butter and flour, whisk in milk until smooth sauce forms.',
      'Stir shredded cheddar, mozzarella, and parmesan into sauce until melted.',
      'Mix pasta with cheese sauce, pour into baking dish.',
      'Top with breadcrumbs and bake at 190°C (375°F) for 20 minutes until golden.'
    ],
    calories: 520,
    preparationTime: 15,
    cookingTime: 25,
    image: 'https://images.unsplash.com/photo-1543339308-43e59d6b73a6?auto=format&fit=crop&w=800&q=80',
    externalLink: ''
  },
  {
    name: 'BBQ Pulled Pork Sandwich',
    description: 'Slow-cooked shredded pork coated in smoky barbecue sauce served on toasted potato buns.',
    cuisine: 'American',
    subCuisine: 'Southern BBQ',
    category: 'Non-Vegetarian',
    ingredients: [
      'Pork shoulder',
      'Smoky BBQ sauce',
      'Brown sugar',
      'Apple cider vinegar',
      'Paprika',
      'Garlic powder',
      'Coleslaw',
      'Burger buns'
    ],
    instructions: [
      'Rub pork shoulder with brown sugar, paprika, and garlic powder.',
      'Slow roast pork for 6 hours until tender enough to shred.',
      'Shred pork using two forks and toss thoroughly with BBQ sauce.',
      'Pile pulled pork high onto toasted buns.',
      'Top with fresh coleslaw before closing sandwich.'
    ],
    calories: 610,
    preparationTime: 20,
    cookingTime: 360,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80',
    externalLink: ''
  },
  {
    name: 'Buffalo Chicken Wings',
    description: 'Crispy fried chicken wings tossed in fiery cayenne pepper hot sauce and butter, served with ranch.',
    cuisine: 'American',
    subCuisine: 'Fast Food',
    category: 'Non-Vegetarian',
    ingredients: [
      'Chicken wings',
      'Frank hot sauce',
      'Butter',
      'Garlic powder',
      'Celery sticks',
      'Ranch dressing',
      'Oil'
    ],
    instructions: [
      'Deep fry chicken wings at 190°C (375°F) for 12 minutes until crispy.',
      'Melt butter and whisk with hot sauce and garlic powder.',
      'Toss fried wings in hot sauce mixture until well coated.',
      'Serve hot with crisp celery sticks and ranch dipping sauce.'
    ],
    calories: 480,
    preparationTime: 15,
    cookingTime: 20,
    image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=800&q=80',
    externalLink: ''
  },

  // --- ITALIAN CUISINE ---
  {
    name: 'Margherita Pizza',
    description: 'Classic Neapolitan thin-crust pizza topped with crushed San Marzano tomatoes, fresh mozzarella, and basil.',
    cuisine: 'Italian',
    subCuisine: 'Neapolitan',
    category: 'Vegetarian',
    ingredients: [
      'Pizza dough',
      'San Marzano tomato sauce',
      'Fresh Mozzarella cheese',
      'Fresh Basil leaves',
      'Extra virgin olive oil',
      'Salt'
    ],
    instructions: [
      'Stretch pizza dough out into a 12-inch circle.',
      'Spread tomato sauce evenly over dough leaving border for crust.',
      'Distribute torn fresh mozzarella pieces over sauce.',
      'Bake in preheated high temperature oven (250°C/500°F) for 10 minutes.',
      'Top with fresh basil leaves and a drizzle of olive oil before slicing.'
    ],
    calories: 450,
    preparationTime: 20,
    cookingTime: 10,
    image: 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?auto=format&fit=crop&w=800&q=80',
    externalLink: ''
  },
  {
    name: 'Pasta Arrabbiata',
    description: 'Penne pasta tossed in a fiery Italian tomato sauce cooked with garlic, olive oil, and red chili flakes.',
    cuisine: 'Italian',
    subCuisine: 'Traditional',
    category: 'Vegan',
    ingredients: [
      'Penne pasta',
      'Whole peeled tomatoes',
      'Garlic',
      'Red chilli flakes',
      'Extra virgin olive oil',
      'Fresh parsley',
      'Salt'
    ],
    instructions: [
      'Boil penne pasta in salted water until al dente.',
      'Sauté sliced garlic and red chilli flakes in olive oil until golden.',
      'Add crushed tomatoes and simmer sauce for 15 minutes.',
      'Toss cooked penne pasta into sauce with a splash of pasta water.',
      'Garnish with freshly chopped parsley.'
    ],
    calories: 360,
    preparationTime: 10,
    cookingTime: 20,
    image: 'https://images.unsplash.com/photo-1621996346565-e3d5d6281288?auto=format&fit=crop&w=800&q=80',
    externalLink: ''
  },
  {
    name: 'Classic Beef Lasagna',
    description: 'Layers of rich bolognese meat ragù, creamy bechamel sauce, pasta sheets, and melted mozzarella.',
    cuisine: 'Italian',
    subCuisine: 'Traditional',
    category: 'Non-Vegetarian',
    ingredients: [
      'Lasagna pasta sheets',
      'Ground beef',
      'Tomato purée',
      'Milk',
      'Butter',
      'Flour',
      'Mozzarella cheese',
      'Parmesan cheese',
      'Onion'
    ],
    instructions: [
      'Cook ground beef with onion, garlic, and tomato purée for 45 minutes to make ragù.',
      'Prepare bechamel sauce by whisking milk into butter-flour roux.',
      'In a baking dish, layer meat ragù, lasagna sheets, and bechamel sauce.',
      'Repeat layers and finish top layer with mozzarella and parmesan cheese.',
      'Bake at 180°C (350°F) for 40 minutes until golden and bubbling.'
    ],
    calories: 580,
    preparationTime: 30,
    cookingTime: 60,
    image: 'https://images.unsplash.com/photo-1574894709920-11b28e7367e3?auto=format&fit=crop&w=800&q=80',
    externalLink: ''
  },
  {
    name: 'Creamy Fettuccine Alfredo',
    description: 'Fettuccine pasta tossed in a rich, buttery sauce made with heavy cream and aged parmesan cheese.',
    cuisine: 'Italian',
    subCuisine: 'Traditional',
    category: 'Vegetarian',
    ingredients: [
      'Fettuccine pasta',
      'Butter',
      'Heavy cream',
      'Parmesan cheese',
      'Garlic',
      'Black pepper',
      'Parsley'
    ],
    instructions: [
      'Boil fettuccine pasta in salted water.',
      'Melt butter in skillet, add minced garlic and heavy cream; simmer gently.',
      'Whisk in grated parmesan cheese until sauce is smooth.',
      'Toss pasta into cream sauce until well coated.',
      'Season with freshly cracked black pepper and fresh parsley.'
    ],
    calories: 540,
    preparationTime: 10,
    cookingTime: 15,
    image: 'https://images.unsplash.com/photo-1621996346565-e3d5d6281288?auto=format&fit=crop&w=800&q=80',
    externalLink: ''
  },
  {
    name: 'Wild Mushroom Risotto',
    description: 'Creamy Italian Arborio rice slow-cooked with wild mushrooms, white wine, vegetable broth, and parmesan.',
    cuisine: 'Italian',
    subCuisine: 'Traditional',
    category: 'Vegetarian',
    ingredients: [
      'Arborio rice',
      'Wild mushrooms (Cremini/Shiitake)',
      'Vegetable broth',
      'White wine',
      'Shallots',
      'Butter',
      'Parmesan cheese',
      'Olive oil'
    ],
    instructions: [
      'Sauté mushrooms in olive oil until golden and set aside.',
      'Sauté shallots in butter, add Arborio rice and toast for 2 minutes.',
      'Pour in white wine and stir until absorbed.',
      'Add warm vegetable broth one ladle at a time while constantly stirring.',
      'Stir in sautéed mushrooms, butter, and parmesan cheese before serving creamy.'
    ],
    calories: 420,
    preparationTime: 15,
    cookingTime: 30,
    image: 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?auto=format&fit=crop&w=800&q=80',
    externalLink: ''
  },

  // --- MEXICAN CUISINE ---
  {
    name: 'Street Style Beef Tacos',
    description: 'Warm corn tortillas packed with seasoned grilled steak, diced onions, cilantro, and fresh lime juice.',
    cuisine: 'Mexican',
    subCuisine: 'Street Food',
    category: 'Non-Vegetarian',
    ingredients: [
      'Small corn tortillas',
      'Flank steak / Beef',
      'Onion',
      'Cilantro (coriander)',
      'Lime juice',
      'Cumin powder',
      'Chili powder',
      'Salsa verde'
    ],
    instructions: [
      'Marinate steak in lime juice, cumin, chili powder, and garlic.',
      'Sear steak on hot skillet for 4 minutes per side, then dice into small bites.',
      'Warm corn tortillas on dry skillet.',
      'Fill tortillas with diced steak.',
      'Top with chopped onions, cilantro, salsa verde, and squeeze of fresh lime juice.'
    ],
    calories: 410,
    preparationTime: 20,
    cookingTime: 15,
    image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=800&q=80',
    externalLink: ''
  },
  {
    name: 'Bean and Rice Burrito',
    description: 'A large flour tortilla wrapped with black beans, cilantro-lime rice, pico de gallo, and guacamole.',
    cuisine: 'Mexican',
    subCuisine: 'Tex-Mex',
    category: 'Vegan',
    ingredients: [
      'Large flour tortilla',
      'Black beans',
      'White rice',
      'Lime juice',
      'Cilantro',
      'Tomato (for Pico de Gallo)',
      'Onion',
      'Guacamole'
    ],
    instructions: [
      'Cook white rice and toss with lime juice and chopped cilantro.',
      'Warm black beans with cumin and garlic.',
      'Make Pico de Gallo by mixing chopped tomatoes, onions, cilantro, and lime juice.',
      'Warm tortilla and layer rice, black beans, Pico de Gallo, and guacamole.',
      'Tightly fold sides in and roll into burrito.'
    ],
    calories: 460,
    preparationTime: 15,
    cookingTime: 15,
    image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=800&q=80',
    externalLink: ''
  },
  {
    name: 'Fresh Guacamole with Chips',
    description: 'Creamy mashed Hass avocados mixed with lime juice, cilantro, tomatoes, and crispy tortilla chips.',
    cuisine: 'Mexican',
    subCuisine: 'Traditional',
    category: 'Vegan',
    ingredients: [
      'Ripe Hass avocados',
      'Lime',
      'Red onion',
      'Tomato',
      'Fresh cilantro',
      'Jalapeño pepper',
      'Tortilla chips',
      'Salt'
    ],
    instructions: [
      'Halve avocados, remove pit, and scoop pulp into bowl.',
      'Coarsely mash avocado with fork.',
      'Stir in finely chopped red onion, tomato, jalapeño, and cilantro.',
      'Squeeze fresh lime juice and season with salt.',
      'Serve immediately accompanied with crisp corn tortilla chips.'
    ],
    calories: 280,
    preparationTime: 15,
    cookingTime: 0,
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80',
    externalLink: ''
  },
  {
    name: 'Chicken Quesadilla',
    description: 'Folded tortilla filled with spiced shredded chicken and melted Monterey Jack cheese, grilled golden.',
    cuisine: 'Mexican',
    subCuisine: 'Tex-Mex',
    category: 'Non-Vegetarian',
    ingredients: [
      'Flour tortillas',
      'Shredded cooked chicken',
      'Monterey Jack / Cheddar cheese',
      'Bell pepper',
      'Onion',
      'Taco seasoning',
      'Sour cream',
      'Salsa'
    ],
    instructions: [
      'Sauté bell peppers and onions with shredded chicken and taco seasoning.',
      'Place tortilla on skillet, sprinkle cheese over half of tortilla.',
      'Top with chicken mixture and more cheese, fold tortilla over.',
      'Cook on medium heat until tortilla is crispy and cheese is melted.',
      'Slice into wedges and serve with sour cream and salsa.'
    ],
    calories: 490,
    preparationTime: 15,
    cookingTime: 10,
    image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=800&q=80',
    externalLink: ''
  },

  // --- MEDITERRANEAN CUISINE ---
  {
    name: 'Authentic Hummus',
    description: 'Velvety smooth dip made from blended chickpeas, tahini, lemon juice, garlic, and olive oil.',
    cuisine: 'Mediterranean',
    subCuisine: 'Middle Eastern',
    category: 'Vegan',
    ingredients: [
      'Cooked chickpeas',
      'Tahini paste',
      'Lemon juice',
      'Garlic',
      'Extra virgin olive oil',
      'Ice water',
      'Cumin',
      'Pita bread'
    ],
    instructions: [
      'Blend tahini and lemon juice in food processor until creamy.',
      'Add garlic, cumin, salt, and cooked chickpeas.',
      'Drizzle olive oil and ice water while blending to achieve silky texture.',
      'Spread hummus in shallow bowl with a well in the center.',
      'Drizzle extra olive oil, sprinkle paprika, and serve with warm pita bread.'
    ],
    calories: 260,
    preparationTime: 15,
    cookingTime: 0,
    image: 'https://images.unsplash.com/photo-1637949385162-e416fb15b2ce?auto=format&fit=crop&w=800&q=80',
    externalLink: ''
  },
  {
    name: 'Crispy Falafel Wrap',
    description: 'Golden deep-fried chickpea fritters wrapped in pita bread with tahini sauce, pickled turnip, and veggies.',
    cuisine: 'Mediterranean',
    subCuisine: 'Middle Eastern',
    category: 'Vegan',
    ingredients: [
      'Soaked chickpeas',
      'Parsley',
      'Coriander',
      'Garlic',
      'Cumin powder',
      'Pita bread',
      'Tahini sauce',
      'Tomato',
      'Cucumber'
    ],
    instructions: [
      'Pulse soaked chickpeas, herbs, garlic, and spices in food processor.',
      'Form mixture into small balls or patties.',
      'Deep fry falafel balls in hot oil until deep golden and crisp.',
      'Warm pita bread and spread tahini sauce.',
      'Add falafels, sliced tomatoes, cucumbers, and wrap tightly.'
    ],
    calories: 420,
    preparationTime: 20,
    cookingTime: 15,
    image: 'https://images.unsplash.com/photo-1593001874117-c99c800e3eb7?auto=format&fit=crop&w=800&q=80',
    externalLink: ''
  },
  {
    name: 'Classic Greek Salad',
    description: 'Refreshing Mediterranean salad of crisp cucumbers, ripe tomatoes, Kalamata olives, and feta cheese block.',
    cuisine: 'Mediterranean',
    subCuisine: 'Greek',
    category: 'Vegetarian',
    ingredients: [
      'Cucumber',
      'Ripe tomatoes',
      'Red onion',
      'Kalamata olives',
      'Feta cheese block',
      'Extra virgin olive oil',
      'Dried oregano',
      'Red wine vinegar'
    ],
    instructions: [
      'Cut cucumbers, tomatoes, and red onions into thick chunks.',
      'Combine vegetables and olives in a bowl.',
      'Whisk olive oil, red wine vinegar, oregano, and salt for dressing.',
      'Toss salad gently with dressing.',
      'Top with a slab of feta cheese and sprinkle dried oregano on top.'
    ],
    calories: 290,
    preparationTime: 15,
    cookingTime: 0,
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80',
    externalLink: ''
  },
  {
    name: 'Grilled Chicken Souvlaki',
    description: 'Greek chicken skewers marinated in lemon juice, garlic, oregano, served with tzatziki and pita.',
    cuisine: 'Mediterranean',
    subCuisine: 'Greek',
    category: 'Non-Vegetarian',
    ingredients: [
      'Chicken breast',
      'Olive oil',
      'Lemon juice',
      'Garlic',
      'Dried oregano',
      'Greek yogurt',
      'Cucumber',
      'Pita bread'
    ],
    instructions: [
      'Marinate chicken cubes in olive oil, lemon juice, garlic, and oregano for 1 hour.',
      'Thread marinated chicken onto skewers.',
      'Grate cucumber, squeeze dry, and mix with Greek yogurt and garlic for tzatziki.',
      'Grill chicken skewers over high heat for 10-12 minutes.',
      'Serve with warm pita bread and tzatziki dip.'
    ],
    calories: 430,
    preparationTime: 20,
    cookingTime: 15,
    image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=800&q=80',
    externalLink: ''
  },

  // --- CONTINENTAL CUISINE ---
  {
    name: 'French Onion Soup',
    description: 'Rich beef broth loaded with slow caramelised onions, topped with toasted baguette and melted Gruyère cheese.',
    cuisine: 'Continental',
    subCuisine: 'French',
    category: 'Non-Vegetarian',
    ingredients: [
      'Yellow onions',
      'Beef broth',
      'Butter',
      'Dry white wine',
      'Baguette slice',
      'Gruyère cheese',
      'Thyme',
      'Garlic'
    ],
    instructions: [
      'Caramelise sliced onions in butter on low heat for 40 minutes until golden brown.',
      'Deglaze pot with white wine.',
      'Pour beef broth, add fresh thyme, simmer for 20 minutes.',
      'Ladle soup into oven-safe bowls, top with toasted baguette slice.',
      'Cover with Gruyère cheese and broil in oven until cheese is bubbling brown.'
    ],
    calories: 380,
    preparationTime: 15,
    cookingTime: 65,
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80',
    externalLink: ''
  },
  {
    name: 'Chicken Cordon Bleu',
    description: 'Breaded chicken breast stuffed with sliced ham and Swiss cheese, fried golden brown.',
    cuisine: 'Continental',
    subCuisine: 'French',
    category: 'Non-Vegetarian',
    ingredients: [
      'Chicken breast',
      'Sliced ham',
      'Swiss cheese',
      'Breadcrumbs',
      'All-purpose flour',
      'Eggs',
      'Butter',
      'Dijon mustard'
    ],
    instructions: [
      'Pound chicken breasts thin and spread a thin layer of Dijon mustard.',
      'Place ham slice and Swiss cheese, roll chicken up tightly.',
      'Dredge roll in flour, beaten egg, and coat with breadcrumbs.',
      'Pan-fry in butter until golden brown on all sides.',
      'Bake at 190°C (375°F) for 15 minutes until fully cooked inside.'
    ],
    calories: 560,
    preparationTime: 25,
    cookingTime: 25,
    image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80',
    externalLink: ''
  }
];

const seedDatabase = async () => {
  try {
    const mongoUri = process.env.MONGO_URI;
    if (!mongoUri) {
      console.error('❌ MONGO_URI environment variable is missing in .env file');
      process.exit(1);
    }

    console.log('Connecting to MongoDB...');
    await mongoose.connect(mongoUri);
    console.log('✅ MongoDB connected successfully');

    console.log('Clearing existing recipe dataset...');
    const deleteResult = await Recipe.deleteMany({});
    console.log(`🗑️ Deleted ${deleteResult.deletedCount} existing recipes.`);

    console.log(`Inserting ${recipes.length} realistic recipes...`);
    const insertedRecipes = await Recipe.insertMany(recipes);
    console.log(`🎉 Successfully inserted ${insertedRecipes.length} recipes into database!`);

    await mongoose.connection.close();
    console.log('🔒 MongoDB connection closed cleanly.');
    process.exit(0);
  } catch (error) {
    console.error(`❌ Database seeding failed: ${error.message}`);
    process.exit(1);
  }
};

seedDatabase();
