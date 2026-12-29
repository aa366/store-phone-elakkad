import type { Brand, Product } from "@/types/store";

const pexels = (id: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=700`;

function phone(
  brand: string,
  name: string,
  price: number,
  color: string,
  image: string,
  specs: string[],
): Product {
  return {
    id: `phone-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
    name,
    brand,
    price,
    color,
    kind: "mobile",
    image,
    specs,
  };
}

export const brands: Brand[] = [
  {
    id: "samsung",
    name: "Samsung",
    color: "#1428a0",
    image: pexels(15493878),
    models: [
      phone("Samsung", "Galaxy S26 Ultra", 76990, "#1428a0", pexels(30466731), ["شاشة Dynamic AMOLED 2X 120Hz", "5G وشريحتين", "قلم S Pen", "كاميرا متطورة"]),
      phone("Samsung", "Galaxy A57 5G", 34440, "#1428a0", pexels(15493878), ["شاشة 6.7 بوصة Super AMOLED Plus", "معالج Exynos 1680", "كاميرا خلفية 50MP", "مقاومة للماء والغبار"]),
      phone("Samsung", "Galaxy A37 5G", 29990, "#1428a0", pexels(15493878), ["شاشة 6.7 بوصة Super AMOLED", "معالج Exynos 1480", "كاميرا خلفية 50MP", "بطارية 5000mAh"]),
      phone("Samsung", "Galaxy A17", 13190, "#1428a0", pexels(15493878), ["شاشة Super AMOLED", "بطارية 5000mAh", "كاميرا خلفية 50MP"]),
      phone("Samsung", "Galaxy A07", 9990, "#1428a0", pexels(15493878), ["شاشة PLS LCD 90Hz", "معالج Helio G99", "كاميرا خلفية 50MP"]),
      phone("Samsung", "Galaxy S25 Ultra", 66990, "#1428a0", pexels(30466731), ["شاشة 6.9 بوصة 120Hz", "Snapdragon 8 Elite", "كاميرا 200MP"]),
      phone("Samsung", "Galaxy S25", 0, "#1428a0", pexels(30466731), ["شاشة Dynamic AMOLED 2X", "Snapdragon 8 Elite"]),
      phone("Samsung", "Galaxy S25 FE", 39990, "#1428a0", pexels(30466731), ["شاشة 6.7 بوصة 120Hz", "بطارية 4900mAh"]),
      phone("Samsung", "Galaxy A56", 24490, "#1428a0", pexels(15493878), ["شاشة 6.7 بوصة 120Hz", "مقاومة IP67"]),
      phone("Samsung", "Galaxy A36", 20490, "#1428a0", pexels(15493878), ["شاشة Super AMOLED", "بطارية 5000mAh"]),
      phone("Samsung", "Galaxy A26", 15990, "#1428a0", pexels(15493878), ["شاشة Super AMOLED", "مقاومة IP67"]),
      phone("Samsung", "Galaxy Z Fold7", 0, "#1428a0", pexels(15493878), ["شاشة داخلية قابلة للطي", "Snapdragon 8 Elite"]),
      phone("Samsung", "Galaxy Z Flip7", 0, "#1428a0", pexels(15493878), ["تصميم قابل للطي", "شاشة خارجية"]),
      phone("Samsung", "Galaxy S25 Edge", 0, "#1428a0", pexels(30466731), ["هيكل رفيع", "كاميرا 200MP"]),
      phone("Samsung", "Galaxy S26", 0, "#1428a0", pexels(30466731), ["شاشة AMOLED 120Hz"]),
      phone("Samsung", "Galaxy S26 Plus", 0, "#1428a0", pexels(30466731), ["شاشة 6.7 بوصة AMOLED"]),
      phone("Samsung", "Galaxy M36 5G", 0, "#1428a0", pexels(15493878), ["شاشة Super AMOLED", "اتصال 5G"]),
      phone("Samsung", "Galaxy M56 5G", 0, "#1428a0", pexels(15493878), ["شاشة 120Hz", "شحن سريع"]),
    ],
  },
  {
    id: "apple", name: "Apple", color: "#333333", image: pexels(29020349),
    models: [
      phone("Apple", "iPhone 17 Pro Max", 0, "#333333", pexels(34624327), ["شاشة 6.9 بوصة ProMotion", "Apple A19 Pro", "كاميرا ثلاثية"]),
      phone("Apple", "iPhone 17 Pro", 0, "#333333", pexels(34624327), ["شاشة 6.3 بوصة ProMotion", "Apple A19 Pro"]),
      phone("Apple", "iPhone 17", 0, "#333333", pexels(29020349), ["شاشة Super Retina XDR", "Apple A19"]),
      phone("Apple", "iPhone Air", 0, "#333333", pexels(29020349), ["هيكل فائق النحافة", "Apple A19 Pro"]),
      phone("Apple", "iPhone 16", 0, "#333333", pexels(29020349), ["Apple A18", "كاميرا Fusion"]),
      phone("Apple", "iPhone 16e", 0, "#333333", pexels(29020349), ["Apple A18", "شاشة OLED"]),
    ],
  },
  {
    id: "xiaomi", name: "Xiaomi", color: "#ff6900", image: pexels(10902946),
    models: [
      phone("Xiaomi", "Redmi Note 15 Pro", 26499, "#ff6900", pexels(10902946), ["شاشة AMOLED 120Hz", "كاميرا 200MP"]),
      phone("Xiaomi", "Redmi 17", 14399, "#ff6900", pexels(10902946), ["شاشة كبيرة", "بطارية قوية"]),
      phone("Xiaomi", "Redmi A7 Pro", 8599, "#ff6900", pexels(10902946), ["موبايل اقتصادي", "بطارية تدوم"]),
      phone("Xiaomi", "Xiaomi 15T Pro", 0, "#ff6900", pexels(10902946), ["شاشة AMOLED 144Hz", "كاميرا Leica"]),
      phone("Xiaomi", "Xiaomi 15T", 0, "#ff6900", pexels(10902946), ["Dimensity 8400 Ultra"]),
      phone("Xiaomi", "Redmi 14C", 0, "#ff6900", pexels(10902946), ["شاشة 120Hz", "بطارية 5160mAh"]),
    ],
  },
  {
    id: "oppo", name: "Oppo", color: "#1a7f5a", image: pexels(20360368),
    models: [
      phone("Oppo", "Oppo A6", 13999, "#1a7f5a", pexels(20360368), ["شاشة بتقنية LCD", "بطارية كبيرة"]),
      phone("Oppo", "Oppo Reno16 F", 29999, "#1a7f5a", pexels(20360368), ["شاشة AMOLED", "كاميرا متقدمة"]),
      phone("Oppo", "Oppo Reno14 F", 0, "#1a7f5a", pexels(20360368), ["شحن 45W", "بطارية 6000mAh"]),
      phone("Oppo", "Oppo A60", 0, "#1a7f5a", pexels(20360368), ["شاشة 90Hz", "مقاومة IP54"]),
      phone("Oppo", "Oppo Find X9 Pro", 0, "#1a7f5a", pexels(20360368), ["Dimensity 9500", "كاميرا Hasselblad"]),
      phone("Oppo", "Oppo Reno14 5G", 0, "#1a7f5a", pexels(20360368), ["شحن 80W", "مقاومة IP68"]),
    ],
  },
  {
    id: "realme", name: "Realme", color: "#d4a000", image: pexels(24181865),
    models: [
      phone("Realme", "Realme C100", 8999, "#d4a000", pexels(24181865), ["شاشة واسعة", "بطارية تدوم"]),
      phone("Realme", "Realme C100i", 10799, "#d4a000", pexels(24181865), ["تخزين مناسب", "أداء اقتصادي"]),
      phone("Realme", "Realme C85", 14920, "#d4a000", pexels(24181865), ["شحن سريع", "تصميم عصري"]),
      phone("Realme", "Realme 14T", 0, "#d4a000", pexels(24181865), ["شاشة AMOLED", "مقاومة IP69"]),
      phone("Realme", "Realme GT 7", 0, "#d4a000", pexels(24181865), ["بطارية 7000mAh", "شحن 100W"]),
      phone("Realme", "Realme 16 Pro", 0, "#d4a000", pexels(24181865), ["كاميرا 200MP", "شاشة 144Hz"]),
    ],
  },
  {
    id: "honor", name: "Honor", color: "#0067a8", image: pexels(29457222),
    models: [
      phone("Honor", "Honor X5c Plus", 8880, "#0067a8", pexels(29457222), ["استخدام اقتصادي", "بطارية قوية"]),
      phone("Honor", "Honor X9d", 20999, "#0067a8", pexels(29457222), ["مقاومة للسقوط", "بطارية كبيرة"]),
      phone("Honor", "Honor X9c", 0, "#0067a8", pexels(29457222), ["شاشة AMOLED", "بطارية 6600mAh"]),
      phone("Honor", "Honor 400", 0, "#0067a8", pexels(29457222), ["كاميرا 200MP", "شحن 66W"]),
      phone("Honor", "Honor 400 Lite", 0, "#0067a8", pexels(29457222), ["Dimensity 7025", "شاشة AMOLED"]),
      phone("Honor", "Honor Magic V5", 0, "#0067a8", pexels(29457222), ["هاتف قابل للطي", "Snapdragon 8 Elite"]),
    ],
  },
  {
    id: "vivo", name: "Vivo", color: "#3355d1", image: pexels(35621364),
    models: [
      phone("Vivo", "Vivo Y31d", 14999, "#3355d1", pexels(35621364), ["شاشة واسعة", "بطارية تدوم"]),
      phone("Vivo", "Vivo V60", 0, "#3355d1", pexels(35621364), ["كاميرا ZEISS", "شحن 90W"]),
      phone("Vivo", "Vivo V50", 0, "#3355d1", pexels(35621364), ["Snapdragon 7 Gen 3", "مقاومة IP69"]),
      phone("Vivo", "Vivo Y29", 0, "#3355d1", pexels(35621364), ["شاشة 120Hz", "بطارية 5500mAh"]),
      phone("Vivo", "Vivo Y19s", 0, "#3355d1", pexels(35621364), ["شاشة 90Hz", "كاميرا 50MP"]),
      phone("Vivo", "Vivo X200 FE", 0, "#3355d1", pexels(35621364), ["Dimensity 9300+", "بطارية 6500mAh"]),
    ],
  },
  {
    id: "infinix", name: "Infinix", color: "#2c7a1f", image: pexels(33797586),
    models: [
      phone("Infinix", "Infinix Smart 20", 7999, "#2c7a1f", pexels(33797586), ["شاشة LCD", "بطارية قوية"]),
      phone("Infinix", "Infinix Hot 70", 10599, "#2c7a1f", pexels(33797586), ["تخزين مناسب", "شاشة واسعة"]),
      phone("Infinix", "Infinix GT 50 Pro", 29999, "#2c7a1f", pexels(33797586), ["ميزات الألعاب", "شحن سريع"]),
      phone("Infinix", "Infinix Hot 60 Pro", 0, "#2c7a1f", pexels(33797586), ["تصميم نحيف", "شاشة AMOLED"]),
      phone("Infinix", "Infinix GT 30 Pro", 0, "#2c7a1f", pexels(33797586), ["144Hz", "أزرار ألعاب"]),
      phone("Infinix", "Infinix Note 60", 0, "#2c7a1f", pexels(33797586), ["بطارية أكثر من 6000mAh"]),
    ],
  },
];

export const accessories: Product[] = [
  ["شاحن سريع", 350, "النوع:شاحن جداري USB-C|القدرة:25W إلى 45W", "🔌"],
  ["كابل USB-C", 120, "الطول:1 متر|القدرة:حتى 60W", "🔗"],
  ["سماعة بلوتوث", 650, "البلوتوث:5.3|تشغيل حتى 24 ساعة", "🎧"],
  ["جراب حماية", 150, "نوع الحماية:سيليكون / TPU", "📱"],
  ["اسكرينة حماية", 100, "الصلابة:9H|مقاومة الخدوش", "🛡️"],
  ["باور بانك", 800, "السعة:10000mAh|المخارج:USB-C وUSB-A", "🔋"],
  ["شاحن لاسلكي", 450, "النوع:قاعدة Qi|القدرة:حتى 15W", "⚡"],
  ["شاحن سيارة", 250, "المخارج:USB-C وUSB-A|القدرة:36W", "🚗"],
  ["حامل موبايل", 200, "التثبيت:مرن قابل للتعديل", "📍"],
  ["كارت ميموري", 300, "السعة:128GB|السرعة:U3", "💾"],
  ["سماعة سلكية", 150, "الوصلة:USB-C أو 3.5mm", "🎵"],
  ["سمارت ووتش", 1500, "الصحة:نبض وخطوات ونوم", "⌚"],
].map(([name, price, specs, emoji], index) => ({
  id: `accessory-${index + 1}`,
  name: String(name),
  brand: "إكسسوارات",
  price: Number(price),
  color: "#12263f",
  kind: "accessory",
  emoji: String(emoji),
  specs: String(specs).split("|"),
}));

export const repairServices: Product[] = [
  "تغيير شاشة",
  "تغيير بطارية",
  "تغيير سوكت شحن",
  "سوفت وير وفرمتة",
  "إصلاح ميكروفون وسماعة",
  "فحص شامل",
].map((name, index) => ({
  id: `repair-${index + 1}`,
  name,
  brand: "الصيانة",
  price: 0,
  color: "#f2b705",
  kind: "repair",
  emoji: "🔧",
}));

export const rechargeNetworks = [
  { name: "فودافون", color: "#e60000" },
  { name: "أورنج", color: "#ff7900" },
  { name: "اتصالات e&", color: "#6aa84f" },
  { name: "WE", color: "#5b2a86" },
];

export const rechargeValues = [10, 15, 25, 50, 100];
