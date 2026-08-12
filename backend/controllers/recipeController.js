const Recipe = require('../models/Recipe');

// Sample initial seed recipes to make the app work out of the box even before adding DB items
const initialRecipes = [
  // --- INDIAN (7 dishes) ---
  {
    name: 'Chicken Biryani',
    description: 'A rich and flavorful aromatic rice dish with spiced marinated chicken.',
    cuisine: 'Indian',
    subCuisine: 'North Indian',
    category: 'Non-Vegetarian',
    ingredients: ['basmati rice', 'chicken', 'onion', 'tomato', 'ginger', 'garlic', 'biryani masala', 'yogurt', 'mint'],
    instructions: [
      'Marinate chicken with yogurt, ginger-garlic paste, and spices for 30 minutes.',
      'Soak basmati rice for 20 minutes and boil until 70% cooked.',
      'Sauté sliced onions until golden brown.',
      'Layer chicken marinade and rice in a pot, add fried onions and mint.',
      'Cover tightly and cook on low heat (dum) for 25 minutes.'
    ],
    calories: 550,
    preparationTime: 30,
    cookingTime: 40,
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=800&auto=format&fit=crop',
    externalLink: 'https://en.wikipedia.org/wiki/Biryani',
    nutrition: { protein: '35g', carbs: '65g', fat: '18g', fiber: '4g' }
  },
  {
    name: 'Masala Dosa',
    description: 'Crispy fermented rice-lentil crepes filled with spiced potato masala.',
    cuisine: 'Indian',
    subCuisine: 'South Indian',
    category: 'Vegetarian',
    ingredients: ['rice', 'urad dal', 'potato', 'onion', 'mustard seeds', 'curry leaves', 'turmeric', 'green chili'],
    instructions: [
      'Soak and grind rice and dal, ferment batter overnight.',
      'Boil potatoes and temper with mustard seeds, curry leaves, onions, and turmeric.',
      'Spread batter thinly on a hot tawa, add oil, and cook until crisp.',
      'Fill with potato masala and fold.'
    ],
    calories: 350,
    preparationTime: 20,
    cookingTime: 15,
    image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?q=80&w=800&auto=format&fit=crop',
    externalLink: 'https://en.wikipedia.org/wiki/Dosa',
    nutrition: { protein: '8g', carbs: '60g', fat: '9g', fiber: '5g' }
  },
  {
    name: 'Paneer Butter Masala',
    description: 'Soft cottage cheese cubes simmered in a creamy tomato-butter gravy.',
    cuisine: 'Indian',
    subCuisine: 'North Indian',
    category: 'Vegetarian',
    ingredients: ['paneer', 'tomato', 'butter', 'cream', 'onion', 'ginger', 'garlic', 'cashews', 'garam masala'],
    instructions: [
      'Puree tomatoes, onions, ginger, garlic, and cashews.',
      'Cook puree in butter until aromatic.',
      'Add fresh cream, spices, and cubed paneer.',
      'Simmer for 5-7 minutes and serve hot with naan.'
    ],
    calories: 480,
    preparationTime: 15,
    cookingTime: 20,
    image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?q=80&w=800&auto=format&fit=crop',
    externalLink: '',
    nutrition: { protein: '18g', carbs: '22g', fat: '34g', fiber: '3g' }
  },
  {
    name: 'Idli Sambar',
    description: 'Soft steamed rice cakes served with a hot, tangy lentil vegetable stew.',
    cuisine: 'Indian',
    subCuisine: 'South Indian',
    category: 'Vegan',
    ingredients: ['idli rice', 'urad dal', 'toor dal', 'tamarind', 'tomato', 'drumstick', 'sambar powder', 'mustard seeds'],
    instructions: [
      'Soak and grind idli rice and urad dal, then ferment overnight.',
      'Pour batter into greased idli molds and steam for 10-12 minutes.',
      'Cook toor dal with vegetables, tamarind extract, and sambar powder.',
      'Temper with mustard seeds and curry leaves in oil, then serve hot.'
    ],
    calories: 250,
    preparationTime: 15,
    cookingTime: 30,
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?q=80&w=800&auto=format&fit=crop',
    externalLink: '',
    nutrition: { protein: '9g', carbs: '50g', fat: '2g', fiber: '6g' }
  },
  {
    name: 'Chole Bhature',
    description: 'Tangy and spicy chickpea curry paired with golden puffed fried bread.',
    cuisine: 'Indian',
    subCuisine: 'North Indian',
    category: 'Vegetarian',
    ingredients: ['chickpeas', 'flour', 'onion', 'tomato', 'chole masala', 'ginger', 'amchur', 'yogurt', 'oil'],
    instructions: [
      'Soak chickpeas overnight and pressure cook until tender.',
      'Sauté onions, ginger, tomato purée, and chole masala.',
      'Knead flour with yogurt, roll into discs, and deep fry into puffed bhaturas.',
      'Serve spicy chole hot with fresh bhature and sliced onions.'
    ],
    calories: 520,
    preparationTime: 25,
    cookingTime: 35,
    image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?q=80&w=800&auto=format&fit=crop',
    externalLink: '',
    nutrition: { protein: '16g', carbs: '68g', fat: '18g', fiber: '11g' }
  },
  {
    name: 'Vada Pav',
    description: 'Mumbai iconic street food featuring a spiced deep-fried potato dumpling inside a soft pav bun.',
    cuisine: 'Indian',
    subCuisine: 'West Indian',
    category: 'Vegetarian',
    ingredients: ['potato', 'gram flour', 'pav', 'garlic', 'mustard seeds', 'curry leaves', 'dry garlic chutney', 'green chili'],
    instructions: [
      'Boil potatoes and temper with mustard seeds, curry leaves, and garlic.',
      'Dip potato balls in seasoned gram flour batter and deep fry until crisp.',
      'Slit pav buns, apply spicy garlic chutney, insert vada, and serve.'
    ],
    calories: 290,
    preparationTime: 20,
    cookingTime: 15,
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?q=80&w=800&auto=format&fit=crop',
    externalLink: '',
    nutrition: { protein: '7g', carbs: '45g', fat: '10g', fiber: '4g' }
  },
  {
    name: 'Machher Jhol',
    description: 'Classic Bengali light fish curry stewed with potatoes, mustard oil, and Nigella seeds.',
    cuisine: 'Indian',
    subCuisine: 'East Indian',
    category: 'Non-Vegetarian',
    ingredients: ['fish steaks', 'potato', 'mustard oil', 'panch phoron', 'turmeric', 'green chillies', 'tomato', 'ginger'],
    instructions: [
      'Marinate fish steaks with turmeric powder and salt, then shallow fry in mustard oil.',
      'Sauté panch phoron, green chillies, and ginger paste.',
      'Add tomatoes, potato wedges, turmeric, and water to make a thin broth.',
      'Add fried fish and simmer until potatoes are tender.'
    ],
    calories: 360,
    preparationTime: 15,
    cookingTime: 25,
    image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?q=80&w=800&auto=format&fit=crop',
    externalLink: '',
    nutrition: { protein: '28g', carbs: '18g', fat: '14g', fiber: '3g' }
  },

  // --- CHINESE (5 dishes) ---
  {
    name: 'Vegetable Chow Mein',
    description: 'Stir-fried noodles packed with crunchy vegetables in savory soy sauce.',
    cuisine: 'Chinese',
    subCuisine: 'Stir-Fry',
    category: 'Vegan',
    ingredients: ['noodles', 'cabbage', 'carrot', 'capsicum', 'onion', 'soy sauce', 'vinegar', 'garlic', 'chili sauce'],
    instructions: [
      'Boil noodles according to package directions.',
      'High-heat stir fry garlic, onions, cabbage, carrots, and capsicum.',
      'Add noodles, soy sauce, vinegar, and chili sauce. Toss thoroughly.'
    ],
    calories: 380,
    preparationTime: 15,
    cookingTime: 10,
    image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?q=80&w=800&auto=format&fit=crop',
    externalLink: '',
    nutrition: { protein: '10g', carbs: '65g', fat: '8g', fiber: '6g' }
  },
  {
    name: 'Kung Pao Chicken',
    description: 'Szechuan classic stir-fry dish of diced chicken, crunchy peanuts, and dried red chillies.',
    cuisine: 'Chinese',
    subCuisine: 'Szechuan',
    category: 'Non-Vegetarian',
    ingredients: ['chicken breast', 'peanuts', 'szechuan peppercorns', 'dried red chillies', 'soy sauce', 'garlic', 'ginger', 'cornstarch'],
    instructions: [
      'Marinate diced chicken with soy sauce and cornstarch.',
      'Stir fry dried red chillies and Szechuan peppercorns in a hot wok.',
      'Add chicken pieces, garlic, ginger, and toss in roasted peanuts with sweet soy glaze.'
    ],
    calories: 470,
    preparationTime: 20,
    cookingTime: 15,
    image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?q=80&w=800&auto=format&fit=crop',
    externalLink: '',
    nutrition: { protein: '32g', carbs: '20g', fat: '22g', fiber: '3g' }
  },
  {
    name: 'Yangchow Fried Rice',
    description: 'Wok-fried Jasmine rice tossed with scrambled eggs, diced carrots, green peas, and scallions.',
    cuisine: 'Chinese',
    subCuisine: 'Cantonese',
    category: 'Non-Vegetarian',
    ingredients: ['jasmine rice', 'eggs', 'green peas', 'carrot', 'spring onion', 'soy sauce', 'sesame oil', 'white pepper'],
    instructions: [
      'Scramble beaten eggs in a hot wok.',
      'Add diced carrots, green peas, and leftover cold jasmine rice.',
      'Stir fry on high heat with light soy sauce, white pepper, and sesame oil.'
    ],
    calories: 430,
    preparationTime: 15,
    cookingTime: 15,
    image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?q=80&w=800&auto=format&fit=crop',
    externalLink: '',
    nutrition: { protein: '14g', carbs: '62g', fat: '12g', fiber: '4g' }
  },
  {
    name: 'Chicken Manchurian',
    description: 'Crispy fried chicken balls tossed in a savory, tangy Indo-Chinese garlic soy sauce.',
    cuisine: 'Chinese',
    subCuisine: 'Indo-Chinese',
    category: 'Non-Vegetarian',
    ingredients: ['minced chicken', 'cornflour', 'soy sauce', 'chili sauce', 'garlic', 'ginger', 'spring onions', 'vinegar'],
    instructions: [
      'Mix minced chicken with cornflour, garlic, and pepper; form balls and deep fry.',
      'Sauté minced garlic, ginger, and chillies in high heat wok.',
      'Pour soy sauce, chili sauce, and thickening slurry; toss fried chicken balls until coated.'
    ],
    calories: 440,
    preparationTime: 20,
    cookingTime: 20,
    image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?q=80&w=800&auto=format&fit=crop',
    externalLink: '',
    nutrition: { protein: '28g', carbs: '24g', fat: '18g', fiber: '2g' }
  },
  {
    name: 'Sweet and Sour Chicken',
    description: 'Crispy battered chicken nuggets tossed with bell peppers, pineapple chunks, and glossy sweet & sour glaze.',
    cuisine: 'Chinese',
    subCuisine: 'Cantonese',
    category: 'Non-Vegetarian',
    ingredients: ['chicken thigh', 'pineapple', 'bell peppers', 'tomato ketchup', 'rice vinegar', 'sugar', 'cornstarch'],
    instructions: [
      'Coat chicken pieces in egg and cornstarch batter, deep fry until crisp.',
      'In a saucepan, mix ketchup, vinegar, sugar, and water to make sweet & sour glaze.',
      'Combine sauce, fried chicken, pineapple, and bell peppers in the wok and toss.'
    ],
    calories: 510,
    preparationTime: 20,
    cookingTime: 20,
    image: 'https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?q=80&w=800&auto=format&fit=crop',
    externalLink: '',
    nutrition: { protein: '26g', carbs: '55g', fat: '20g', fiber: '3g' }
  },

  // --- JAPANESE (5 dishes) ---
  {
    name: 'Nigiri Salmon Sushi',
    description: 'Hand-pressed seasoned sushi rice topped with a slice of fresh raw salmon.',
    cuisine: 'Japanese',
    subCuisine: 'Traditional',
    category: 'Non-Vegetarian',
    ingredients: ['sushi rice', 'rice vinegar', 'raw salmon', 'wasabi', 'soy sauce', 'pickled ginger'],
    instructions: [
      'Season warm cooked sushi rice with rice vinegar and sugar.',
      'Slice fresh sushi-grade salmon into thin rectangles.',
      'Form small oval rice mounds by hand, place salmon over rice, and serve with soy sauce.'
    ],
    calories: 310,
    preparationTime: 25,
    cookingTime: 15,
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=800&auto=format&fit=crop',
    externalLink: '',
    nutrition: { protein: '20g', carbs: '42g', fat: '6g', fiber: '1g' }
  },
  {
    name: 'Tonkotsu Ramen',
    description: 'Rich pork bone broth served with tender chashu pork, soft-boiled egg, and ramen wheat noodles.',
    cuisine: 'Japanese',
    subCuisine: 'Traditional',
    category: 'Non-Vegetarian',
    ingredients: ['ramen noodles', 'pork broth', 'pork belly', 'soft boiled egg', 'nori', 'scallions', 'bamboo shoots'],
    instructions: [
      'Simmer rich bone broth for hours until milky.',
      'Boil ramen noodles until al dente.',
      'Place hot broth in bowl, add noodles, and top with sliced chashu pork and halved soft egg.'
    ],
    calories: 640,
    preparationTime: 30,
    cookingTime: 60,
    image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?q=80&w=800&auto=format&fit=crop',
    externalLink: '',
    nutrition: { protein: '28g', carbs: '70g', fat: '26g', fiber: '3g' }
  },
  {
    name: 'Teriyaki Chicken Bowl',
    description: 'Juicy pan-seared chicken thighs glazed with a sweet and savory soy-mirin teriyaki glaze over steamed rice.',
    cuisine: 'Japanese',
    subCuisine: 'Traditional',
    category: 'Non-Vegetarian',
    ingredients: ['chicken thighs', 'soy sauce', 'mirin', 'sake', 'sugar', 'ginger', 'sesame seeds', 'steamed rice'],
    instructions: [
      'Mix soy sauce, mirin, sake, sugar, and ginger for teriyaki glaze.',
      'Sear chicken thighs until golden brown.',
      'Pour teriyaki sauce into pan and simmer until shiny glaze coats chicken. Serve over rice.'
    ],
    calories: 490,
    preparationTime: 15,
    cookingTime: 20,
    image: 'https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?q=80&w=800&auto=format&fit=crop',
    externalLink: '',
    nutrition: { protein: '34g', carbs: '52g', fat: '14g', fiber: '2g' }
  },
  {
    name: 'Vegetable Tempura',
    description: 'Assorted crisp fried fresh vegetables coated in a light ice-cold Japanese batter.',
    cuisine: 'Japanese',
    subCuisine: 'Traditional',
    category: 'Vegetarian',
    ingredients: ['sweet potato', 'zucchini', 'eggplant', 'tempura flour', 'ice water', 'soy sauce', 'dashi', 'daikon radish'],
    instructions: [
      'Slice vegetables into uniform pieces.',
      'Whisk tempura flour with ice water into a light batter.',
      'Dip veggies in batter and deep fry until crispy and light golden. Serve with tentsuyu dip.'
    ],
    calories: 320,
    preparationTime: 15,
    cookingTime: 15,
    image: 'https://images.unsplash.com/photo-1541544741938-0af808871cc0?q=80&w=800&auto=format&fit=crop',
    externalLink: '',
    nutrition: { protein: '6g', carbs: '45g', fat: '12g', fiber: '5g' }
  },
  {
    name: 'Chicken Katsu Curry',
    description: 'Crispy panko-breaded chicken cutlet served over Japanese curry gravy and white rice.',
    cuisine: 'Japanese',
    subCuisine: 'Traditional',
    category: 'Non-Vegetarian',
    ingredients: ['chicken cutlet', 'panko breadcrumbs', 'flour', 'egg', 'japanese curry roux', 'onion', 'potato', 'carrot', 'rice'],
    instructions: [
      'Bread chicken in flour, beaten egg, and panko; fry until golden crisp.',
      'Simmer onions, carrots, and potatoes, then stir in curry roux until thick.',
      'Slice katsu cutlet, lay over rice, and pour hot Japanese curry sauce.'
    ],
    calories: 680,
    preparationTime: 25,
    cookingTime: 30,
    image: 'https://images.unsplash.com/photo-1591814468924-caf88d1232e1?q=80&w=800&auto=format&fit=crop',
    externalLink: '',
    nutrition: { protein: '36g', carbs: '78g', fat: '24g', fiber: '4g' }
  },

  // --- KOREAN (5 dishes) ---
  {
    name: 'Bibimbap',
    description: 'Classic Korean mixed rice bowl with sautéed vegetables, fried egg, and spicy gochujang sauce.',
    cuisine: 'Korean',
    subCuisine: 'Traditional',
    category: 'Vegetarian',
    ingredients: ['steamed rice', 'spinach', 'bean sprouts', 'carrot', 'shiitake mushroom', 'egg', 'gochujang paste', 'sesame oil'],
    instructions: [
      'Sauté each vegetable individually with garlic and sesame oil.',
      'Place hot steamed rice in a bowl, arrange vegetables neatly around the perimeter.',
      'Top with a fried egg and a scoop of gochujang chili paste. Mix well before eating.'
    ],
    calories: 460,
    preparationTime: 25,
    cookingTime: 15,
    image: 'https://images.unsplash.com/photo-1553163147-622ab57be1c7?q=80&w=800&auto=format&fit=crop',
    externalLink: '',
    nutrition: { protein: '16g', carbs: '68g', fat: '14g', fiber: '7g' }
  },
  {
    name: 'Kimchi Fried Rice',
    description: 'Spicy and tangy fried rice cooked with aged Napa cabbage kimchi and topped with a sunny-side egg.',
    cuisine: 'Korean',
    subCuisine: 'Stir-Fry',
    category: 'Vegetarian',
    ingredients: ['rice', 'kimchi', 'kimchi juice', 'gochujang', 'garlic', 'sesame oil', 'egg', 'nori flakes', 'scallions'],
    instructions: [
      'Chop kimchi and fry in sesame oil with garlic.',
      'Add cooked rice, kimchi juice, and gochujang; stir fry over high heat.',
      'Top with fried egg, green onions, and toasted seaweed flakes.'
    ],
    calories: 390,
    preparationTime: 10,
    cookingTime: 15,
    image: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?q=80&w=800&auto=format&fit=crop',
    externalLink: '',
    nutrition: { protein: '12g', carbs: '60g', fat: '10g', fiber: '5g' }
  },
  {
    name: 'Korean Fried Chicken',
    description: 'Ultra-crispy double-fried chicken wings glazed in a sweet and sticky spicy gochujang sauce.',
    cuisine: 'Korean',
    subCuisine: 'Street Food',
    category: 'Non-Vegetarian',
    ingredients: ['chicken wings', 'potato starch', 'gochujang', 'honey', 'soy sauce', 'garlic', 'ginger', 'sesame seeds'],
    instructions: [
      'Coat wings in potato starch and double fry for maximum crunch.',
      'Simmer gochujang, honey, soy sauce, garlic, and ginger until thick.',
      'Toss fried chicken wings in sticky glaze and sprinkle with sesame seeds.'
    ],
    calories: 580,
    preparationTime: 20,
    cookingTime: 25,
    image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=800&auto=format&fit=crop',
    externalLink: '',
    nutrition: { protein: '34g', carbs: '38g', fat: '28g', fiber: '2g' }
  },
  {
    name: 'Japchae Glass Noodles',
    description: 'Stir-fried Korean sweet potato starch noodles tossed with crisp colorful vegetables and sesame oil.',
    cuisine: 'Korean',
    subCuisine: 'Traditional',
    category: 'Vegan',
    ingredients: ['dangmyeon glass noodles', 'spinach', 'carrot', 'onion', 'wood ear mushroom', 'soy sauce', 'sugar', 'sesame oil'],
    instructions: [
      'Boil glass noodles and drain.',
      'Stir fry sliced onions, carrots, spinach, and mushrooms.',
      'Combine noodles and vegetables with soy sauce, sugar, and sesame oil. Toss thoroughly.'
    ],
    calories: 340,
    preparationTime: 20,
    cookingTime: 15,
    image: 'https://images.unsplash.com/photo-1543339308-43e59d6b73a6?q=80&w=800&auto=format&fit=crop',
    externalLink: '',
    nutrition: { protein: '6g', carbs: '64g', fat: '8g', fiber: '4g' }
  },
  {
    name: 'Beef Bulgogi',
    description: 'Thinly sliced tender beef marinated in a sweet garlic soy Asian pear marinade, grilled over high heat.',
    cuisine: 'Korean',
    subCuisine: 'Traditional',
    category: 'Non-Vegetarian',
    ingredients: ['ribeye beef', 'asian pear', 'soy sauce', 'brown sugar', 'garlic', 'sesame oil', 'green onions', 'sesame seeds'],
    instructions: [
      'Purée Asian pear, soy sauce, garlic, sugar, and sesame oil.',
      'Marinate thinly sliced beef for at least 1 hour.',
      'Sear beef in a hot pan or grill until caramelized and tender.'
    ],
    calories: 490,
    preparationTime: 30,
    cookingTime: 10,
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800&auto=format&fit=crop',
    externalLink: '',
    nutrition: { protein: '38g', carbs: '18g', fat: '26g', fiber: '1g' }
  },

  // --- ASIAN (5 dishes) ---
  {
    name: 'Thai Green Curry',
    description: 'Aromatic coconut milk green curry infused with Thai basil, bamboo shoots, and tender chicken.',
    cuisine: 'Asian',
    subCuisine: 'Thai',
    category: 'Non-Vegetarian',
    ingredients: ['chicken breast', 'green curry paste', 'coconut milk', 'bamboo shoots', 'thai basil', 'fish sauce', 'kaffir lime leaves'],
    instructions: [
      'Fry green curry paste in coconut cream until fragrant.',
      'Add chicken, bamboo shoots, remaining coconut milk, and lime leaves.',
      'Simmer until chicken is tender, season with fish sauce, and stir in fresh Thai basil.'
    ],
    calories: 480,
    preparationTime: 15,
    cookingTime: 20,
    image: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?q=80&w=800&auto=format&fit=crop',
    externalLink: '',
    nutrition: { protein: '30g', carbs: '14g', fat: '32g', fiber: '3g' }
  },
  {
    name: 'Pad Thai Noodles',
    description: 'Iconic Thai stir-fried rice noodles tossed with tofu, bean sprouts, crushed peanuts, and tangy tamarind glaze.',
    cuisine: 'Asian',
    subCuisine: 'Thai',
    category: 'Vegetarian',
    ingredients: ['flat rice noodles', 'firm tofu', 'tamarind paste', 'palm sugar', 'bean sprouts', 'peanuts', 'garlic chives', 'lime'],
    instructions: [
      'Soak rice noodles until pliable.',
      'Stir fry garlic, cubed tofu, and tamarind sauce mix.',
      'Add noodles, bean sprouts, chives, and toss on high heat. Garnish with crushed peanuts and lime.'
    ],
    calories: 420,
    preparationTime: 20,
    cookingTime: 15,
    image: 'https://images.unsplash.com/photo-1559847844-5315695dadae?q=80&w=800&auto=format&fit=crop',
    externalLink: '',
    nutrition: { protein: '14g', carbs: '66g', fat: '12g', fiber: '5g' }
  },
  {
    name: 'Vietnamese Beef Pho',
    description: 'Aromatic Vietnamese rice noodle soup in a slow-simmered star anise beef bone broth with thin beef slices.',
    cuisine: 'Asian',
    subCuisine: 'Vietnamese',
    category: 'Non-Vegetarian',
    ingredients: ['pho rice noodles', 'beef bone broth', 'thin sirloin beef', 'star anise', 'cinnamon', 'ginger', 'thai basil', 'bean sprouts'],
    instructions: [
      'Simmer beef bone broth with charred onions, ginger, star anise, and cinnamon.',
      'Place cooked rice noodles into bowls and arrange raw thin beef slices on top.',
      'Ladle boiling broth over beef to cook instantly. Serve with fresh basil and bean sprouts.'
    ],
    calories: 410,
    preparationTime: 30,
    cookingTime: 45,
    image: 'https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?q=80&w=800&auto=format&fit=crop',
    externalLink: '',
    nutrition: { protein: '30g', carbs: '52g', fat: '8g', fiber: '3g' }
  },
  {
    name: 'Indonesian Nasi Goreng',
    description: 'Indonesian fried rice cooked with sweet kecap manis soy sauce, topped with a fried egg and prawn crackers.',
    cuisine: 'Asian',
    subCuisine: 'Indonesian',
    category: 'Non-Vegetarian',
    ingredients: ['cooked rice', 'kecap manis (sweet soy)', 'shrimp paste', 'garlic', 'shallots', 'chicken bits', 'egg', 'cucumber'],
    instructions: [
      'Sauté minced garlic, shallots, and shrimp paste in oil.',
      'Add chicken bits and cooked rice with kecap manis sauce; toss over roaring wok heat.',
      'Serve topped with fried sunny-side egg and sliced cucumber.'
    ],
    calories: 460,
    preparationTime: 15,
    cookingTime: 15,
    image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?q=80&w=800&auto=format&fit=crop',
    externalLink: '',
    nutrition: { protein: '22g', carbs: '60g', fat: '14g', fiber: '3g' }
  },
  {
    name: 'Tom Yum Soup',
    description: 'Hot, sour, and tangy Thai soup packed with juicy prawns, lemongrass, galangal, and kaffir lime leaves.',
    cuisine: 'Asian',
    subCuisine: 'Thai',
    category: 'Non-Vegetarian',
    ingredients: ['prawns', 'lemongrass', 'galangal', 'kaffir lime leaves', 'thai chili paste', 'mushrooms', 'lime juice', 'fish sauce'],
    instructions: [
      'Boil broth with bruised lemongrass, galangal, and lime leaves.',
      'Add mushrooms, chili paste, and fresh prawns; simmer for 4 minutes.',
      'Stir in lime juice and fish sauce before serving steaming hot.'
    ],
    calories: 220,
    preparationTime: 15,
    cookingTime: 15,
    image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?q=80&w=800&auto=format&fit=crop',
    externalLink: '',
    nutrition: { protein: '24g', carbs: '12g', fat: '6g', fiber: '2g' }
  },

  // --- AMERICAN (5 dishes) ---
  {
    name: 'Classic Smash Cheeseburger',
    description: 'Double seared beef patties with melted cheddar cheese, pickles, and secret sauce on a toasted brioche bun.',
    cuisine: 'American',
    subCuisine: 'Burger',
    category: 'Non-Vegetarian',
    ingredients: ['ground beef', 'cheddar cheese', 'brioche bun', 'pickles', 'onion', 'burger sauce', 'butter'],
    instructions: [
      'Form beef into balls and smash flat onto a smoking hot griddle.',
      'Sear until crispy edges form, flip, and melt cheddar cheese on top.',
      'Toast brioche buns with butter, apply burger sauce, and assemble with pickles and smashed patties.'
    ],
    calories: 670,
    preparationTime: 15,
    cookingTime: 10,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800&auto=format&fit=crop',
    externalLink: '',
    nutrition: { protein: '38g', carbs: '44g', fat: '36g', fiber: '2g' }
  },
  {
    name: 'Smokey BBQ Ribs',
    description: 'Tender slow-cooked pork ribs glazed with hickory smoked barbecue sauce.',
    cuisine: 'American',
    subCuisine: 'BBQ',
    category: 'Non-Vegetarian',
    ingredients: ['pork ribs', 'bbq rub', 'bbq sauce', 'apple cider vinegar', 'brown sugar', 'garlic powder'],
    instructions: [
      'Rub ribs with spice rub and wrap in foil.',
      'Bake low and slow at 150°C for 2.5 hours until tender.',
      'Brush generously with hickory BBQ sauce and broil for 5 minutes until caramelized.'
    ],
    calories: 780,
    preparationTime: 20,
    cookingTime: 160,
    image: 'https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?q=80&w=800&auto=format&fit=crop',
    externalLink: '',
    nutrition: { protein: '45g', carbs: '32g', fat: '48g', fiber: '1g' }
  },
  {
    name: 'Creamy Mac and Cheese',
    description: 'Elbow macaroni baked in a rich three-cheese sauce with a golden crunchy breadcrumb topping.',
    cuisine: 'American',
    subCuisine: 'Comfort',
    category: 'Vegetarian',
    ingredients: ['elbow macaroni', 'sharp cheddar', 'gruyere cheese', 'butter', 'flour', 'milk', 'breadcrumbs'],
    instructions: [
      'Boil macaroni until al dente.',
      'Make a roux with butter and flour, whisk in milk, then melt shredded cheddar and gruyere cheese.',
      'Combine pasta and cheese sauce, top with breadcrumbs, and bake until bubbly.'
    ],
    calories: 590,
    preparationTime: 20,
    cookingTime: 25,
    image: 'https://images.unsplash.com/photo-1543339308-43e59d6b73a6?q=80&w=800&auto=format&fit=crop',
    externalLink: '',
    nutrition: { protein: '22g', carbs: '58g', fat: '28g', fiber: '3g' }
  },
  {
    name: 'Buffalo Chicken Wings',
    description: 'Crispy fried chicken wings tossed in tangy cayenne butter buffalo sauce with blue cheese dip.',
    cuisine: 'American',
    subCuisine: 'Comfort',
    category: 'Non-Vegetarian',
    ingredients: ['chicken wings', 'hot sauce', 'butter', 'garlic powder', 'blue cheese dip', 'celery sticks'],
    instructions: [
      'Fry chicken wings until crispy and cooked through.',
      'Melt butter with hot sauce and garlic powder.',
      'Toss wings in hot buffalo sauce and serve with blue cheese dip and celery.'
    ],
    calories: 520,
    preparationTime: 15,
    cookingTime: 20,
    image: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?q=80&w=800&auto=format&fit=crop',
    externalLink: '',
    nutrition: { protein: '32g', carbs: '6g', fat: '38g', fiber: '1g' }
  },
  {
    name: 'Buttermilk Pancakes',
    description: 'Stack of light and fluffy golden buttermilk pancakes topped with butter and maple syrup.',
    cuisine: 'American',
    subCuisine: 'Breakfast',
    category: 'Vegetarian',
    ingredients: ['flour', 'buttermilk', 'eggs', 'melted butter', 'baking powder', 'sugar', 'maple syrup'],
    instructions: [
      'Whisk flour, sugar, baking powder, buttermilk, eggs, and butter into a smooth batter.',
      'Pour batter onto a warm buttered griddle and cook until bubbles pop.',
      'Flip and cook until golden brown. Serve stacked with maple syrup and butter.'
    ],
    calories: 410,
    preparationTime: 10,
    cookingTime: 15,
    image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?q=80&w=800&auto=format&fit=crop',
    externalLink: '',
    nutrition: { protein: '10g', carbs: '68g', fat: '12g', fiber: '2g' }
  },

  // --- ITALIAN (5 dishes) ---
  {
    name: 'Margherita Pizza',
    description: 'Classic Neapolitan pizza with sweet tomato sauce, fresh mozzarella, and aromatic basil.',
    cuisine: 'Italian',
    subCuisine: 'Neapolitan',
    category: 'Vegetarian',
    ingredients: ['flour', 'yeast', 'san marzano tomato sauce', 'fresh mozzarella', 'basil', 'olive oil'],
    instructions: [
      'Stretch pizza dough into round shape.',
      'Spread tomato sauce, add fresh mozzarella slices and olive oil.',
      'Bake at maximum temperature until crust is charred and cheese is bubbly. Top with fresh basil.'
    ],
    calories: 620,
    preparationTime: 30,
    cookingTime: 12,
    image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?q=80&w=800&auto=format&fit=crop',
    externalLink: '',
    nutrition: { protein: '24g', carbs: '75g', fat: '22g', fiber: '4g' }
  },
  {
    name: 'Spaghetti Carbonara',
    description: 'Roman pasta with crispy guanciale, egg yolks, freshly grated pecorino cheese, and cracked black pepper.',
    cuisine: 'Italian',
    subCuisine: 'Roman',
    category: 'Non-Vegetarian',
    ingredients: ['spaghetti', 'guanciale or bacon', 'egg yolks', 'pecorino romano cheese', 'black pepper'],
    instructions: [
      'Fry diced guanciale until crisp.',
      'Whisk egg yolks with grated pecorino and black pepper.',
      'Toss hot cooked spaghetti with fried guanciale, then remove from heat and mix in egg mixture to create creamy emulsion.'
    ],
    calories: 580,
    preparationTime: 15,
    cookingTime: 15,
    image: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?q=80&w=800&auto=format&fit=crop',
    externalLink: '',
    nutrition: { protein: '26g', carbs: '64g', fat: '24g', fiber: '3g' }
  },
  {
    name: 'Lasagna Bolognese',
    description: 'Layered pasta sheets with rich slow-cooked beef ragu, creamy bechamel, and melted parmesan.',
    cuisine: 'Italian',
    subCuisine: 'Baked',
    category: 'Non-Vegetarian',
    ingredients: ['lasagna sheets', 'ground beef', 'tomato paste', 'milk', 'flour', 'butter', 'parmesan', 'mozzarella'],
    instructions: [
      'Slow cook minced beef ragu with tomato purée.',
      'Make bechamel sauce with butter, flour, and milk.',
      'Layer pasta sheets, beef ragu, bechamel, and cheese in baking dish. Bake at 180°C for 35 minutes.'
    ],
    calories: 690,
    preparationTime: 35,
    cookingTime: 40,
    image: 'https://images.unsplash.com/photo-1574894709920-11b28e7367e3?q=80&w=800&auto=format&fit=crop',
    externalLink: '',
    nutrition: { protein: '34g', carbs: '55g', fat: '32g', fiber: '4g' }
  },
  {
    name: 'Penne Alfredo',
    description: 'Penne pasta tossed in a velvety butter parmesan heavy cream sauce with garlic.',
    cuisine: 'Italian',
    subCuisine: 'Creamy',
    category: 'Vegetarian',
    ingredients: ['penne pasta', 'heavy cream', 'butter', 'parmesan cheese', 'garlic', 'parsley', 'black pepper'],
    instructions: [
      'Boil penne until al dente.',
      'Melt butter with minced garlic, add heavy cream and simmer.',
      'Stir in grated parmesan until sauce turns silky. Toss penne pasta in sauce.'
    ],
    calories: 540,
    preparationTime: 10,
    cookingTime: 15,
    image: 'https://images.unsplash.com/photo-1621996346565-e3d5d6281270?q=80&w=800&auto=format&fit=crop',
    externalLink: '',
    nutrition: { protein: '16g', carbs: '58g', fat: '28g', fiber: '3g' }
  },
  {
    name: 'Wild Mushroom Risotto',
    description: 'Creamy arborio rice slow-cooked with earthy porcini mushrooms, white wine, and parmesan.',
    cuisine: 'Italian',
    subCuisine: 'Northern',
    category: 'Vegetarian',
    ingredients: ['arborio rice', 'porcini mushrooms', 'vegetable stock', 'white wine', 'shallots', 'butter', 'parmesan'],
    instructions: [
      'Sauté shallots and sliced mushrooms in butter.',
      'Add arborio rice, toast lightly, then deglaze with white wine.',
      'Ladle warm stock gradually into rice while stirring continuously until creamy and al dente.'
    ],
    calories: 450,
    preparationTime: 15,
    cookingTime: 25,
    image: 'https://images.unsplash.com/photo-1633964913295-ceb43826e7c9?q=80&w=800&auto=format&fit=crop',
    externalLink: '',
    nutrition: { protein: '12g', carbs: '64g', fat: '14g', fiber: '4g' }
  },

  // --- MEXICAN (5 dishes) ---
  {
    name: 'Street Style Chicken Tacos',
    description: 'Warm corn tortillas filled with charred spiced chicken, diced onions, fresh cilantro, and lime.',
    cuisine: 'Mexican',
    subCuisine: 'Tacos',
    category: 'Non-Vegetarian',
    ingredients: ['corn tortillas', 'chicken thighs', 'cumin', 'chili powder', 'onion', 'cilantro', 'lime', 'salsa'],
    instructions: [
      'Marinate chicken in chili, cumin, garlic, and lime juice.',
      'Sear chicken on high heat until charred, then dice finely.',
      'Warm corn tortillas, fill with chicken, fresh cilantro, chopped onions, and salsa.'
    ],
    calories: 390,
    preparationTime: 20,
    cookingTime: 15,
    image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?q=80&w=800&auto=format&fit=crop',
    externalLink: '',
    nutrition: { protein: '28g', carbs: '36g', fat: '14g', fiber: '5g' }
  },
  {
    name: 'Cheesy Beef Burrito',
    description: 'Large flour tortilla packed with seasoned ground beef, Mexican rice, black beans, and melted cheese.',
    cuisine: 'Mexican',
    subCuisine: 'Burrito',
    category: 'Non-Vegetarian',
    ingredients: ['flour tortilla', 'ground beef', 'mexican rice', 'black beans', 'cheddar cheese', 'sour cream', 'taco seasoning'],
    instructions: [
      'Cook ground beef with taco seasoning.',
      'Warm flour tortilla, layer with rice, beans, beef, cheddar cheese, and sour cream.',
      'Fold sides and roll tightly. Toast wrapped burrito on griddle.'
    ],
    calories: 640,
    preparationTime: 20,
    cookingTime: 15,
    image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?q=80&w=800&auto=format&fit=crop',
    externalLink: '',
    nutrition: { protein: '34g', carbs: '68g', fat: '26g', fiber: '7g' }
  },
  {
    name: 'Loaded Veggie Nachos',
    description: 'Crispy tortilla chips smothered in melted cheese, jalapeños, pico de gallo, black beans, and guacamole.',
    cuisine: 'Mexican',
    subCuisine: 'Snacks',
    category: 'Vegetarian',
    ingredients: ['tortilla chips', 'cheddar cheese', 'black beans', 'jalapeños', 'pico de gallo', 'guacamole', 'sour cream'],
    instructions: [
      'Arrange tortilla chips on baking sheet, top with black beans and shredded cheese.',
      'Bake at 200°C until cheese is fully melted.',
      'Top with jalapeños, pico de gallo, fresh guacamole, and sour cream.'
    ],
    calories: 520,
    preparationTime: 15,
    cookingTime: 10,
    image: 'https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?q=80&w=800&auto=format&fit=crop',
    externalLink: '',
    nutrition: { protein: '16g', carbs: '54g', fat: '28g', fiber: '8g' }
  },
  {
    name: 'Cheese Quesadilla',
    description: 'Toasted flour tortilla stuffed with melted Monterey Jack cheese and fresh green salsa.',
    cuisine: 'Mexican',
    subCuisine: 'Snacks',
    category: 'Vegetarian',
    ingredients: ['flour tortilla', 'monterey jack cheese', 'butter', 'green salsa', 'cilantro'],
    instructions: [
      'Place cheese on one half of flour tortilla and fold over.',
      'Cook on a buttered pan over medium heat until tortilla is crispy golden and cheese is melted.',
      'Slice into triangles and serve with green salsa.'
    ],
    calories: 380,
    preparationTime: 10,
    cookingTime: 10,
    image: 'https://images.unsplash.com/photo-1618040996337-56904b7850b9?q=80&w=800&auto=format&fit=crop',
    externalLink: '',
    nutrition: { protein: '15g', carbs: '32g', fat: '22g', fiber: '2g' }
  },
  {
    name: 'Guacamole and Homemade Chips',
    description: 'Creamy ripe avocados mashed with lime, fresh cilantro, tomatoes, jalapeños, and warm corn chips.',
    cuisine: 'Mexican',
    subCuisine: 'Dip',
    category: 'Vegan',
    ingredients: ['ripe avocados', 'lime juice', 'cilantro', 'tomato', 'jalapeño', 'onion', 'corn tortilla chips'],
    instructions: [
      'Mash ripe avocados with lime juice and salt in a bowl.',
      'Fold in finely diced tomatoes, onions, jalapeños, and fresh cilantro.',
      'Serve fresh with warm crispy corn tortilla chips.'
    ],
    calories: 310,
    preparationTime: 15,
    cookingTime: 0,
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?q=80&w=800&auto=format&fit=crop',
    externalLink: '',
    nutrition: { protein: '4g', carbs: '30g', fat: '20g', fiber: '9g' }
  },

  // --- MEDITERRANEAN (5 dishes) ---
  {
    name: 'Crispy Falafel Wrap',
    description: 'Crispy chickpea falafels wrapped in warm pita with creamy tahini sauce, cucumber, and pickled turnip.',
    cuisine: 'Mediterranean',
    subCuisine: 'Street Food',
    category: 'Vegan',
    ingredients: ['chickpeas', 'parsley', 'garlic', 'cumin', 'pita bread', 'tahini sauce', 'cucumber', 'tomato'],
    instructions: [
      'Blend soaked chickpeas with herbs, spices, and garlic; form balls and deep fry until crispy.',
      'Warm pita bread, spread creamy tahini sauce.',
      'Add falafels, sliced cucumber, tomatoes, and wrap tightly.'
    ],
    calories: 430,
    preparationTime: 25,
    cookingTime: 15,
    image: 'https://images.unsplash.com/photo-1593001874117-c99c800e3eb7?q=80&w=800&auto=format&fit=crop',
    externalLink: '',
    nutrition: { protein: '14g', carbs: '56g', fat: '16g', fiber: '9g' }
  },
  {
    name: 'Greek Salad with Feta',
    description: 'Crisp cucumbers, ripe tomatoes, kalamata olives, red onion, and a thick block of sheep milk feta cheese.',
    cuisine: 'Mediterranean',
    subCuisine: 'Salad',
    category: 'Vegetarian',
    ingredients: ['cucumber', 'tomatoes', 'kalamata olives', 'red onion', 'feta cheese', 'extra virgin olive oil', 'oregano'],
    instructions: [
      'Chop cucumbers, tomatoes, and red onion into thick chunks.',
      'Combine in a bowl with kalamata olives.',
      'Top with a slab of feta cheese, drizzle extra virgin olive oil, and sprinkle dried oregano.'
    ],
    calories: 320,
    preparationTime: 15,
    cookingTime: 0,
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?q=80&w=800&auto=format&fit=crop',
    externalLink: '',
    nutrition: { protein: '10g', carbs: '12g', fat: '26g', fiber: '4g' }
  },
  {
    name: 'Hummus with Warm Pita',
    description: 'Smooth and silky chickpea tahini dip drizzled with olive oil and paprika, served with fresh pita bread.',
    cuisine: 'Mediterranean',
    subCuisine: 'Dip',
    category: 'Vegan',
    ingredients: ['chickpeas', 'tahini', 'lemon juice', 'garlic', 'olive oil', 'paprika', 'pita bread'],
    instructions: [
      'Blend cooked chickpeas, tahini, garlic, lemon juice, and ice water until silky smooth.',
      'Spread in a shallow bowl, create a well, and pour olive oil.',
      'Garnish with paprika and parsley. Serve with warm pita triangles.'
    ],
    calories: 360,
    preparationTime: 15,
    cookingTime: 0,
    image: 'https://images.unsplash.com/photo-1577805947697-89e18249d767?q=80&w=800&auto=format&fit=crop',
    externalLink: '',
    nutrition: { protein: '12g', carbs: '44g', fat: '16g', fiber: '8g' }
  },
  {
    name: 'Chicken Gyros Plate',
    description: 'Marinated herb-seasoned grilled chicken slices served with tzatziki, Greek salad, and warm pita bread.',
    cuisine: 'Mediterranean',
    subCuisine: 'Grill',
    category: 'Non-Vegetarian',
    ingredients: ['chicken thighs', 'oregano', 'garlic', 'yogurt', 'tzatziki sauce', 'pita bread', 'tomatoes', 'cucumber'],
    instructions: [
      'Marinate chicken in yogurt, lemon, garlic, and oregano.',
      'Sear chicken on grill or pan until charred, then slice.',
      'Serve with warm pita, garlic tzatziki sauce, and Greek cucumber tomato salad.'
    ],
    calories: 540,
    preparationTime: 25,
    cookingTime: 20,
    image: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?q=80&w=800&auto=format&fit=crop',
    externalLink: '',
    nutrition: { protein: '38g', carbs: '42g', fat: '22g', fiber: '4g' }
  },
  {
    name: 'Shakshuka',
    description: 'Poached eggs simmered in a vibrant spiced tomato, red bell pepper, and cumin sauce.',
    cuisine: 'Mediterranean',
    subCuisine: 'Breakfast',
    category: 'Vegetarian',
    ingredients: ['eggs', 'tomatoes', 'red bell pepper', 'onion', 'garlic', 'cumin', 'paprika', 'feta cheese', 'crusty bread'],
    instructions: [
      'Sauté onions, red bell pepper, and garlic in olive oil.',
      'Add crushed tomatoes, cumin, and paprika; simmer until sauce thickens.',
      'Make small wells in sauce, crack in eggs, cover, and cook until whites set. Garnish with feta.'
    ],
    calories: 380,
    preparationTime: 15,
    cookingTime: 20,
    image: 'https://images.unsplash.com/photo-1590412200988-a436970781fa?q=80&w=800&auto=format&fit=crop',
    externalLink: '',
    nutrition: { protein: '18g', carbs: '24g', fat: '22g', fiber: '5g' }
  },

  // --- CONTINENTAL (5 dishes) ---
  {
    name: 'Herb Grilled Chicken Breast',
    description: 'Tender grilled chicken breast served with creamy garlic butter herb sauce and steamed vegetables.',
    cuisine: 'Continental',
    subCuisine: 'Main',
    category: 'Non-Vegetarian',
    ingredients: ['chicken breast', 'rosemary', 'thyme', 'garlic', 'butter', 'olive oil', 'broccoli', 'carrots'],
    instructions: [
      'Marinate chicken breast with olive oil, garlic, rosemary, and thyme.',
      'Sear on grill pan until golden and fully cooked.',
      'Make a quick butter herb sauce and drizzle over chicken. Serve with steamed broccoli and carrots.'
    ],
    calories: 420,
    preparationTime: 15,
    cookingTime: 20,
    image: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?q=80&w=800&auto=format&fit=crop',
    externalLink: '',
    nutrition: { protein: '42g', carbs: '10g', fat: '22g', fiber: '3g' }
  },
  {
    name: 'French Onion Soup',
    description: 'Slow-caramelized onion soup topped with toasted baguette slice and melted Gruyère cheese.',
    cuisine: 'Continental',
    subCuisine: 'Soup',
    category: 'Vegetarian',
    ingredients: ['yellow onions', 'butter', 'vegetable stock', 'thyme', 'baguette', 'gruyere cheese', 'garlic'],
    instructions: [
      'Slow cook sliced onions in butter for 45 minutes until deep mahogany brown.',
      'Add stock and fresh thyme; simmer for 20 minutes.',
      'Ladle into oven-safe bowls, top with toasted garlic baguette and gruyere cheese, then broil until bubbly.'
    ],
    calories: 340,
    preparationTime: 15,
    cookingTime: 65,
    image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?q=80&w=800&auto=format&fit=crop',
    externalLink: '',
    nutrition: { protein: '14g', carbs: '32g', fat: '18g', fiber: '3g' }
  },
  {
    name: 'Creamy Mushroom Stroganoff',
    description: 'Sautéed mushrooms in a rich sour cream garlic sauce served over tender egg noodles.',
    cuisine: 'Continental',
    subCuisine: 'Pasta',
    category: 'Vegetarian',
    ingredients: ['button mushrooms', 'cremini mushrooms', 'sour cream', 'onion', 'garlic', 'dill', 'egg noodles', 'butter'],
    instructions: [
      'Sauté mushrooms and onions in butter until golden brown.',
      'Add garlic, vegetable broth, and simmer.',
      'Stir in sour cream off the heat and serve rich sauce over cooked egg noodles.'
    ],
    calories: 460,
    preparationTime: 15,
    cookingTime: 20,
    image: 'https://images.unsplash.com/photo-1543339308-43e59d6b73a6?q=80&w=800&auto=format&fit=crop',
    externalLink: '',
    nutrition: { protein: '14g', carbs: '56g', fat: '20g', fiber: '4g' }
  },
  {
    name: 'Classic Fish and Chips',
    description: 'Golden beer-battered cod fish fillet served with thick cut French fries and tartar sauce.',
    cuisine: 'Continental',
    subCuisine: 'Main',
    category: 'Non-Vegetarian',
    ingredients: ['cod fish fillets', 'flour', 'sparkling water', 'baking powder', 'potatoes', 'tartar sauce', 'lemon'],
    instructions: [
      'Whisk flour, baking powder, and cold sparkling water into a smooth batter.',
      'Dip cod fillets in batter and deep fry until crispy golden brown.',
      'Deep fry hand-cut potato chips and serve with tartar sauce and lemon wedges.'
    ],
    calories: 650,
    preparationTime: 20,
    cookingTime: 20,
    image: 'https://images.unsplash.com/photo-1520072959219-c595dc870360?q=80&w=800&auto=format&fit=crop',
    externalLink: '',
    nutrition: { protein: '32g', carbs: '64g', fat: '28g', fiber: '4g' }
  },
  {
    name: 'Vegetable Ratatouille',
    description: 'Classic French stew of sliced zucchini, eggplant, tomatoes, and bell peppers baked in herb sauce.',
    cuisine: 'Continental',
    subCuisine: 'Baked',
    category: 'Vegan',
    ingredients: ['zucchini', 'eggplant', 'yellow squash', 'tomatoes', 'bell pepper puree', 'garlic', 'thyme', 'olive oil'],
    instructions: [
      'Make a crushed tomato and bell pepper sauce base in a baking dish.',
      'Arrange thin slices of zucchini, eggplant, squash, and tomatoes in alternating spirals.',
      'Drizzle with olive oil, garlic, and fresh thyme. Cover and bake at 190°C for 45 minutes.'
    ],
    calories: 260,
    preparationTime: 25,
    cookingTime: 45,
    image: 'https://images.unsplash.com/photo-1572453800999-e8d2d1589b7c?q=80&w=800&auto=format&fit=crop',
    externalLink: '',
    nutrition: { protein: '5g', carbs: '32g', fat: '14g', fiber: '8g' }
  }
];

// Seed initial recipes if DB is empty
const seedDatabaseIfNeeded = async () => {
  try {
    const count = await Recipe.countDocuments();
    if (count === 0) {
      await Recipe.insertMany(initialRecipes);
      console.log('🌱 Seeded default recipes into database');
    }
  } catch (err) {
    console.error('Database seed check fallback active:', err.message);
  }
};

// @desc    Get all recipes or filter with query params
// @route   GET /api/recipes
// @access  Public
const getRecipes = async (req, res) => {
  try {
    await seedDatabaseIfNeeded();

    const { search, cuisine, subCuisine, category, maxPrepTime, maxCalories } = req.query;
    let query = {};

    if (search && search.trim() !== '') {
      const safeSearch = search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(safeSearch, 'i');

      query.$or = [
        { name: regex },
        { description: regex },
        { cuisine: regex },
        { subCuisine: regex },
        { category: regex },
        { ingredients: regex }
      ];
    }

    if (cuisine && cuisine !== 'All') {
      query.cuisine = cuisine;
    }

    if (subCuisine) {
      query.subCuisine = subCuisine;
    }

    if (category && category !== 'All') {
      query.category = category;
    }

    if (maxPrepTime) {
      query.preparationTime = { $lte: Number(maxPrepTime) };
    }

    if (maxCalories) {
      query.calories = { $lte: Number(maxCalories) };
    }

    const recipes = await Recipe.find(query).sort({ createdAt: -1 });
    res.json(recipes);
  } catch (error) {
    // Fallback to static sample if database is disconnected
    let filtered = [...initialRecipes];
    if (req.query.search && req.query.search.trim() !== '') {
      const q = req.query.search.trim().toLowerCase();
      filtered = filtered.filter(
        r => r.name.toLowerCase().includes(q) ||
             r.description.toLowerCase().includes(q) ||
             r.cuisine.toLowerCase().includes(q) ||
             r.category.toLowerCase().includes(q) ||
             r.ingredients.some(ing => ing.toLowerCase().includes(q))
      );
    }
    res.json(filtered);
  }
};

// @desc    Get single recipe by ID
// @route   GET /api/recipes/:id
// @access  Public
const getRecipeById = async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    if (recipe) {
      res.json(recipe);
    } else {
      res.status(404).json({ message: 'Recipe not found' });
    }
  } catch (error) {
    // Fallback search by sample list index or name
    const found = initialRecipes.find(r => r.name.toLowerCase() === req.params.id.toLowerCase());
    if (found) return res.json(found);
    res.status(404).json({ message: 'Recipe not found' });
  }
};

// @desc    Create new recipe
// @route   POST /api/recipes
// @access  Private/Public
const createRecipe = async (req, res) => {
  try {
    const {
      name,
      description,
      cuisine,
      subCuisine,
      category,
      ingredients,
      instructions,
      calories,
      preparationTime,
      cookingTime,
      image,
      externalLink,
      nutrition,
    } = req.body;

    if (!name || !description || !cuisine || !category || !ingredients || !instructions) {
      return res.status(400).json({ message: 'Please provide all required recipe fields' });
    }

    const recipe = new Recipe({
      name,
      description,
      cuisine,
      subCuisine: subCuisine || '',
      category,
      ingredients: Array.isArray(ingredients) ? ingredients : ingredients.split(',').map(i => i.trim()),
      instructions: Array.isArray(instructions) ? instructions : instructions.split('\n').filter(Boolean),
      calories: Number(calories) || 0,
      preparationTime: Number(preparationTime) || 0,
      cookingTime: Number(cookingTime) || 0,
      image: image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c',
      externalLink: externalLink || '',
      nutrition: nutrition || { protein: 'N/A', carbs: 'N/A', fat: 'N/A', fiber: 'N/A' },
      createdBy: req.user ? req.user._id : null,
    });

    const createdRecipe = await recipe.save();
    res.status(201).json(createdRecipe);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update recipe
// @route   PUT /api/recipes/:id
// @access  Private
const updateRecipe = async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);

    if (!recipe) {
      return res.status(404).json({ message: 'Recipe not found' });
    }

    // Update fields
    Object.assign(recipe, req.body);
    const updatedRecipe = await recipe.save();
    res.json(updatedRecipe);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete recipe
// @route   DELETE /api/recipes/:id
// @access  Private
const deleteRecipe = async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);

    if (!recipe) {
      return res.status(404).json({ message: 'Recipe not found' });
    }

    await recipe.deleteOne();
    res.json({ message: 'Recipe deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Search recipes by ingredients user currently has & calculate missing ingredients
// @route   POST /api/recipes/match-ingredients
// @access  Public
const matchIngredients = async (req, res) => {
  try {
    await seedDatabaseIfNeeded();

    const { userIngredients = [] } = req.body;
    const lowerUserIngs = userIngredients.map(i => i.trim().toLowerCase());

    const allRecipes = await Recipe.find({});
    const recipePool = allRecipes.length > 0 ? allRecipes : initialRecipes;

    const matchedResults = recipePool.map(recipe => {
      const recipeIngs = recipe.ingredients || [];
      const available = [];
      const missing = [];

      recipeIngs.forEach(ing => {
        const cleanIng = ing.toLowerCase();
        const isAvailable = lowerUserIngs.some(u => cleanIng.includes(u) || u.includes(cleanIng));
        if (isAvailable) {
          available.push(ing);
        } else {
          missing.push(ing);
        }
      });

      const matchPercentage = recipeIngs.length > 0
        ? Math.round((available.length / recipeIngs.length) * 100)
        : 0;

      return {
        recipe,
        matchPercentage,
        availableIngredients: available,
        missingIngredients: missing,
      };
    });

    // Sort by highest match percentage first
    matchedResults.sort((a, b) => b.matchPercentage - a.matchPercentage);

    res.json(matchedResults);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get similar recipe recommendations when ingredients are missing
// @route   GET /api/recipes/:id/similar
// @access  Public
const getSimilarRecipes = async (req, res) => {
  try {
    const targetRecipe = await Recipe.findById(req.params.id);
    if (!targetRecipe) {
      return res.status(404).json({ message: 'Target recipe not found' });
    }

    // Find recipes with matching cuisine or category but different ID
    const similar = await Recipe.find({
      _id: { $ne: targetRecipe._id },
      $or: [
        { cuisine: targetRecipe.cuisine },
        { category: targetRecipe.category }
      ]
    }).limit(4);

    res.json(similar);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getRecipes,
  getRecipeById,
  createRecipe,
  updateRecipe,
  deleteRecipe,
  matchIngredients,
  getSimilarRecipes,
};
