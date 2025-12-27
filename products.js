const products = [
  {
    id: 1,
    name_ar: "ماتشا",
    name_en: "Matcha",
    image: "images/matcha.jpg",
    weights: [
      { g: 50, price: 10 },
      { g: 100, price: 18 },
      { g: 250, price: 40 }
    ]
  },
  {
    id: 2,
    name_ar: "تارو",
    name_en: "Taro",
    image: "images/taro.jpg",
    weights: [
      { g: 100, price: 15 },
      { g: 250, price: 35 }
    ]
  },
  {
    id: 3,
    name_ar: "اوبي",
    name_en: "ube",
    image: "images/yuppi.jpg",
    weights: [
      { g: 100, price: 12 }
    ]
  }
];

let currentLang = "ar";
const phone = "96176370785"; // 🔴 ضع رقمك
const currency = "$";
