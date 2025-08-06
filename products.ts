// Чтобы добавить/изменить товары, редактируйте этот файл.
// Для фотографий используйте прямые ссылки (например, с хостинга imgur.com).

export const categories = [
  'Чашки', 'Пиалы', 'Вазы', 'Серебро', 'Сумки', 'Блокноты', 'Кольца', 'Носки'
];

export const products = [
  // --- Чашки ---
  {
    id: 1,
    name: 'Чашка 1',
    description: '',
    price: 1500,
    category: 'Чашки',
    images: [
      'https://i.ibb.co/1fmgZQs5/DSCF7161.jpg$0',
      'https://i.ibb.co/LXDBrSrs/DSCF7158.jpg$0',
      'https://i.ibb.co/CppjsDvk/DSCF7154.jpg$0',
    ]
  },
  {
    id: 2,
    name: 'Чашка 2',
    description: '',
    price: 1500,
    category: 'Чашки',
    images: [
      'https://i.ibb.co/B2T4nh4p/DSCF7162.jpg$0',
      'https://i.ibb.co/LXDBrSrs/DSCF7158.jpg$0',
      'https://i.imgur.com/eB49H1S.jpg',
    ]
  },
  {
    id: 3,
    name: 'Чашка 3',
    description: '',
    price: 1500,
    category: 'Чашки',
    images: [
      'https://i.ibb.co/HpxMhkHQ/DSCF7163.jpg$0',
      'https://i.ibb.co/sdmWzpPQ/DSCF7156.jpg$0',
    ]
  },
  {
    id: 4,
    name: 'Чашка 4',
    description: '',
    price: 1500,
    category: 'Чашки',
    images: [
      'https://i.ibb.co/1fMs6xJr/DSCF7164.jpg$0',
      'https://i.ibb.co/sdmWzpPQ/DSCF7156.jpg$0',
    ]
  },
  // --- Пиалы ---
  {
    id: 5,
    name: 'Пиала 1',
    description: '',
    price: 1800,
    category: 'Пиалы',
    images: [
      ''
    ]
  },
  {
    id: 6,
    name: 'Пиала 2',
    description: '',
    price: 1800,
    category: 'Пиалы',
    images: [
      'https://i.imgur.com/fJq3hC3.jpg'
    ]
  },
  {
    id: 7,
    name: 'Пиала 3',
    description: '',
    price: 1800,
    category: 'Пиалы',
    images: [
      'https://i.imgur.com/fJq3hC3.jpg'
    ]
  },
  // --- Вазы ---
  {
    id: 8,
    name: 'Ваза 1',
    description: '',
    price: 3500,
    category: 'Вазы',
    images: [
      'https://i.ibb.co/LLynkwK/DSCF7168.jpg$0',
      'https://i.ibb.co/HLcZxh1Q/DSCF7171.jpg$0',
    ]
  },
  {
    id: 9,
    name: 'Ваза 2',
    description: '',
    price: 3500,
    category: 'Вазы',
    images: [
      'https://i.ibb.co/9HbQgCCG/DSCF7167.jpg$0',
      'https://i.ibb.co/67fKMVvV/DSCF7169.jpg$0',
    ]
  },
  {
    id: 10,
    name: 'Ваза 3',
    description: '',
    price: 3500,
    category: 'Вазы',
    images: [
      'https://i.ibb.co/3YfyCm0J/DSCF7176.jpg$0',
      'https://i.ibb.co/HLcZxh1Q/DSCF7171.jpg$0',
    ]
  },
  {
    id: 11,
    name: 'Ваза 4',
    description: '',
    price: 3500,
    category: 'Вазы',
    images: [
      'https://i.ibb.co/LLynkwK/DSCF7168.jpg$0',
      'https://i.ibb.co/HLcZxh1Q/DSCF7171.jpg$0',
    ]
  },
  // --- Серебро ---
  {
    id: 5,
    name: 'Серебряный браслет',
    description: 'Массивный браслет из черненого серебра с филигранной работой кубачинских мастеров.',
    price: 12000,
    category: 'Серебро',
    images: [
      'https://i.imgur.com/eCg3d3i.jpg'
    ]
  },
   // --- Сумки ---
  {
    id: 6,
    name: 'Войлочная сумка',
    description: 'Сумка из натурального войлока с кожаными ручками и вышивкой. Легкая и вместительная.',
    price: 3800,
    category: 'Сумки',
    images: [
      'https://i.imgur.com/h9D7mFv.jpg'
    ]
  },
  // --- Блокноты ---
  {
    id: 7,
    name: 'Блокнот "Кавказ"',
    description: 'Блокнот в кожаной обложке с тиснением. Нелинованные страницы цвета слоновой кости.',
    price: 2200,
    category: 'Блокноты',
    images: [
      'https://i.imgur.com/PklmGqG.jpg',
      'https://i.imgur.com/R3r3S3V.jpg',
    ]
  },
  // --- Кольца ---
  {
    id: 8,
    name: 'Кольцо с бирюзой',
    description: 'Изящное серебряное кольцо с натуральной бирюзой. Ручная работа.',
    price: 5500,
    category: 'Кольца',
    images: [
      'https://i.imgur.com/aA2FfJd.jpg'
    ]
  },
   // --- Носки ---
  {
    id: 9,
    name: 'Теплые джурабы',
    description: 'Традиционные вязаные носки из овечьей шерсти с ярким орнаментом. Очень теплые.',
    price: 1600,
    category: 'Носки',
    images: [
      'https://i.imgur.com/yO8p9X8.jpg'
    ]
  },
];
