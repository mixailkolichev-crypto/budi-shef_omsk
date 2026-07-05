/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MenuItem, Review, Feature, GalleryItem } from "./types";

// Import our beautifully generated premium assets
import restaurantHallImg from "./assets/images/restaurant_hall_dark_1783262458928.jpg";
import luxuryDishImg from "./assets/images/luxury_dish_1783262479421.jpg";
import chefLiveShowImg from "./assets/images/chef_live_show_1783262493752.jpg";

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "catering-1",
    name: "Elite Seafood Catering Set",
    russianName: "Элитный фуршетный сет «Морской бриз»",
    price: 4500,
    description: "Chilled premium oysters, wild tiger prawns, sea scallop carpaccio with citrus caviar dressing.",
    russianDescription: "Охлажденные устрицы, дикие тигровые креветки, карпаччо из морского гребешка под соусом из цитрусовой икры.",
    category: "catering",
    categoryLabel: "Catering Set",
    weight: "500g / guest",
    tags: ["Elite", "Raw Bar", "Seafood"]
  },
  {
    id: "catering-2",
    name: "Royal Meat Banquet Set",
    russianName: "Премиальный банкетный сет «Мясной пир»",
    price: 4200,
    description: "Slow-cooked Wagyu short ribs, rack of young Altai lamb with herbs, and fire-roasted root vegetables.",
    russianDescription: "Томленые ребра Вагю, каре молодого алтайского ягненка с травами и запеченные на огне корнеплоды.",
    category: "catering",
    categoryLabel: "Catering Set",
    weight: "600g / guest",
    tags: ["Banquet", "Flambe", "Premium Meat"]
  },
  {
    id: "signature-1",
    name: "Flame-Seared Beef Tenderloin Filet",
    russianName: "Филе-миньон премиум с огненным шоу-подачей",
    price: 3200,
    description: "Superb beef tenderloin prepared live in front of you, served with fresh black truffle demi-glace.",
    russianDescription: "Нежнейшая вырезка филе-миньон, приготовленная шефом прямо перед вами с фламбированием коньяком.",
    category: "signature_hot",
    categoryLabel: "Signature Hot",
    weight: "320g",
    tags: ["Live Show", "Chef Signature"],
    image: luxuryDishImg
  },
  {
    id: "appetizer-1",
    name: "Smoked Duck Breast & Wine Pear",
    russianName: "Утиное филе подкопченное с пьяной грушей",
    price: 1800,
    description: "Cold-smoked duck breast with microgreens, wine-infused pear, and premium raspberry-balsamic reduction.",
    russianDescription: "Филе утки холодного копчения, подается со слайсами томленой в вине груши и малиновым бальзамиком.",
    category: "appetizer",
    categoryLabel: "Exquisite Appetizer",
    weight: "240g",
    tags: ["Smoked", "Gourmet Pairing"]
  },
  {
    id: "appetizer-2",
    name: "Seared Scallops in Cauliflower Espuma",
    russianName: "Гребешки с воздушной эспумой из цветной капусты",
    price: 2100,
    description: "Delicate sea scallops seared with butter, served on warm silky cauliflower espuma with truffle oil.",
    russianDescription: "Крупные морские гребешки, обжаренные на сливочном масле, на нежной эспуме из цветной капусты с трюфельным маслом.",
    category: "appetizer",
    categoryLabel: "Exquisite Appetizer",
    weight: "200g",
    tags: ["Seafood", "Molecular"]
  },
  {
    id: "dessert-1",
    name: "Golden Badi Flambe Pear Dessert",
    russianName: "Карамельный десерт «Золото Бади»",
    price: 950,
    description: "Flambeed organic pear with dark chocolate sphere, vanilla bean ice cream, and 24k edible gold leaf.",
    russianDescription: "Фламбированная груша в карамели под шоколадным куполом, тающим от горячего соуса, с сусальным золотом 24k.",
    category: "dessert",
    categoryLabel: "Premium Dessert",
    weight: "180g",
    tags: ["Live Show", "Edible Gold"]
  }
];

export const REVIEWS: Review[] = [
  {
    id: "review-1",
    author: "Анна Л. (Anna L.)",
    rating: 5,
    role: "Private Anniversary Organizer",
    text: "Невероятно уютная и по-настоящему душевная атмосфера, потрясающая подача каждого блюда. Огромное спасибо шеф-повару Сергею за кулинарные шедевры, официанту Екатерине за заботливый и синхронный сервис, а также администратору Дмитрию за идеальную координацию нашего праздника!",
    date: "June 2026",
    tags: ["Excellent Plating", "Sergey Chef", "Perfect Staff"]
  },
  {
    id: "review-2",
    author: "Богдан (Bogdan)",
    rating: 5,
    role: "VIP Couples Evening",
    text: "Невероятная уединенная и романтическая атмосфера. Весь зал зарезервирован только под нас двоих. Все продумано до мелочей: мягкий приглушенный свет, любимая музыка, шикарные закуски. Однозначно лучшее место в Омске для влюбленных пар.",
    date: "May 2026",
    tags: ["Absolute Privacy", "Romantic Setting"]
  },
  {
    id: "review-3",
    author: "Раиль М. (Rail M.)",
    rating: 5,
    role: "Corporate Executive Event",
    text: "Опыт в VIP-зале превзошел все ожидания — все заведение полностью принадлежит твоей компании! Живое кулинарное шоу на открытой кухне от шеф-повара — это отдельный захватывающий вид искусства. Гости были в полном восторге от стейков и морепродуктов.",
    date: "April 2026",
    tags: ["Entire Venue Booking", "Chef Theater", "Business VIP"]
  },
  {
    id: "review-4",
    author: "Георгий Ч. (Georgy C.)",
    rating: 5,
    role: "Closed Family Banquet",
    text: "Профессиональная команда (отдельный респект Антону, Дмитрию и Кириллу). Полная конфиденциальность, идеальный закрытый формат. Сама планировка идеальна: два просторных элегантных зала и открытая интерактивная профессиональная кухня.",
    date: "March 2026",
    tags: ["Confidential", "Two-Room Layout", "Omsk Elite"]
  }
];

export const FEATURES: Feature[] = [
  {
    id: "feature-1",
    title: "Whole venue for 1 company",
    russianTitle: "Весь зал только для вашей компании",
    description: "No strangers or extra tables. The entire restaurant closes completely to host only your party, ensuring absolute exclusivity and luxury comfort.",
    russianDescription: "Никаких посторонних людей или соседних столиков. Все заведение закрывается целиком под ваше мероприятие, обеспечивая стопроцентное уединение.",
    iconName: "Users",
    badge: "100% Exclusivity"
  },
  {
    id: "feature-2",
    title: "Live Chef Theater Show",
    russianTitle: "Живое шоу от шеф-повара",
    description: "An open stage kitchen experience where our premium chef Sergey prepares dishes right in front of your eyes with live fire and molecular staging.",
    russianDescription: "Уникальное кулинарное представление на открытой VIP-кухне. Шеф-повар Сергей творит шедевры прямо перед вами, вовлекая гостей в процесс.",
    iconName: "Flame",
    badge: "Gastronomic Show",
  },
  {
    id: "feature-3",
    title: "Strict Confidentiality",
    russianTitle: "Строгая конфиденциальность",
    description: "Premium class privacy. We guarantee zero photo-leakage, offline status, and secured entrance, making Badi-chef perfect for executive board meetings.",
    russianDescription: "Высочайший уровень безопасности и приватности. Никаких камер, случайных свидетелей или утечек информации. Идеально для закрытых переговоров.",
    iconName: "ShieldAlert",
    badge: "VIP Secure"
  },
  {
    id: "feature-4",
    title: "Custom Event Tailoring",
    russianTitle: "Индивидуальный сценарий и меню",
    description: "No standard templates. We build custom menus based on your food preferences, adjust lighting, select wine pairings, and program a tailored timeline.",
    russianDescription: "Полная свобода кастомизации. Мы разрабатываем меню под ваши предпочтения, подбираем винную карту, звуковые сценарии и световые акценты.",
    iconName: "Sliders",
    badge: "100% Bespoke"
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gallery-1",
    title: "Private Restaurant Hall",
    category: "hall",
    categoryLabel: "Restaurant Hall",
    url: restaurantHallImg,
    description: "The main dark-slate VIP dining room at Badi-chef Omsk, featuring bespoke furniture, warm accents, and custom illumination."
  },
  {
    id: "gallery-2",
    title: "Chef Sergey's Live Cooking Show",
    category: "show",
    categoryLabel: "Live Chef Show",
    url: chefLiveShowImg,
    description: "Spectacular flambe cooking demonstration seared directly on the custom black marble presentation counter."
  },
  {
    id: "gallery-3",
    title: "Signature Plated Delicacy",
    category: "food",
    categoryLabel: "Exquisite Plating",
    url: luxuryDishImg,
    description: "Artfully crafted culinary masterpieces served on custom-molded black slate dishes with gold garnish."
  },
  {
    id: "gallery-4",
    title: "Elite Wine & Champagne Selection",
    category: "food",
    categoryLabel: "Sommelier Pairing",
    url: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=600&auto=format&fit=crop",
    description: "Curated vintage collections paired with custom degustation menus for a flawless multi-course experience."
  },
  {
    id: "gallery-5",
    title: "Aromatic Fire-Seared Prime Cuts",
    category: "food",
    categoryLabel: "Live Flame Cooking",
    url: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=600&auto=format&fit=crop",
    description: "Sizzling high-grade steaks prepared with rosemary infusion over custom-crafted open fire counters."
  },
  {
    id: "gallery-6",
    title: "Cozy Lounge & Cocktail Station",
    category: "hall",
    categoryLabel: "Lounge Area",
    url: "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?q=80&w=600&auto=format&fit=crop",
    description: "The secondary relaxation lounge room, optimized for coffee, digestive drinks, cigars, and intimate chats."
  }
];
