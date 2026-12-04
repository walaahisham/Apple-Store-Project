
// ================= PRODUCT DATABASE =================
// Store all product information in one global array.

window.PRODUCTS = [

  // ================= iPHONE 18 PRO =================
  {
    // Basic product information
    id: "iphone-18-pro",
    category: "iphone",
    priceEGP: 107599,
    priceUSD: 1199,
    inStock: true,
    defaultImage: "images/iphone-18-pro-black.jpg",

    // Product names in Arabic and English
    name: {
      ar: "آيفون 18 برو",
      en: "iPhone 18 Pro"
    },

    // Short product description
    tagline: {
      ar: "شريحة A20 Pro وكاميرا احترافية بفتحة عدسة متغيرة",
      en: "A20 Pro chip and pro camera with variable aperture"
    },

    // Available storage options
    storageOptions: ["256GB", "512GB", "1TB", "2TB"],

    // Available product colors
    colors: [
      {
        name: { ar: "أسود", en: "Black" },
        hex: "#1d1d1f",
        image: "images/iphone-18-pro-black.jpg",
        available: true
      },
      {
        name: { ar: "فضي", en: "Silver" },
        hex: "#e3e4e6",
        image: "images/iphone-18-pro-silver.jpg",
        available: true
      },
      {
        name: { ar: "جليدي", en: "Glacier" },
        hex: "#8faec9",
        image: "images/iphone-18-pro-glacial.jpg",
        available: true
      },
      {
        name: { ar: "عنابي", en: "Burgundy" },
        hex: "#5e1c29",
        image: "images/iphone-18-pro-max-burgundy.jpg",
        available: true
      }
    ],

    // Technical specifications
    specs: {
      chip: {
        ar: "Apple A20 Pro (معمارية 2 نانومتر)",
        en: "Apple A20 Pro (2nm architecture)"
      },
      display: {
        ar: "6.3 بوصة Super Retina XDR 120Hz",
        en: "6.3-inch Super Retina XDR 120Hz"
      },
      camera: {
        ar: "ثلاثية 48MP بفتحة عدسة متغيرة + أمامية 18MP",
        en: "Triple 48MP variable aperture + 18MP front"
      },
      battery: {
        ar: "حتى 36 ساعة فيديو (شحن 50% في 15 دقيقة)",
        en: "Up to 36h video (50% charge in 15 min)"
      },
      ram: {
        ar: "12 جيجابايت",
        en: "12GB"
      }
    }
  },


  // ================= iPHONE 18 PRO MAX =================
  {
    id: "iphone-18-pro-max",
    category: "iphone",
    priceEGP: 124900,
    priceUSD: 1399,
    inStock: true,
    defaultImage: "images/iphone-18-pro-max-burgundy.jpg",

    name: {
      ar: "آيفون 18 برو ماكس",
      en: "iPhone 18 Pro Max"
    },

    tagline: {
      ar: "شاشة 6.9 بوصة عملاقة وأطول عمر بطارية في تاريخ آيفون",
      en: "Expansive 6.9-inch display and longest battery life ever"
    },

    storageOptions: ["256GB", "512GB", "1TB", "2TB"],

    colors: [
      {
        name: { ar: "عنابي", en: "Burgundy" },
        hex: "#5e1c29",
        image: "images/iphone-18-pro-max-burgundy.jpg",
        available: true
      },
      {
        name: { ar: "جليدي", en: "Glacier" },
        hex: "#8faec9",
        image: "images/iphone-18-pro-glacial.jpg",
        available: true
      },
      {
        name: { ar: "أسود", en: "Black" },
        hex: "#1d1d1f",
        image: "images/iphone-18-pro-black.jpg",
        available: true
      },
      {
        name: { ar: "فضي", en: "Silver" },
        hex: "#e3e4e6",
        image: "images/iphone-18-pro-silver.jpg",
        available: true
      }
    ],

    specs: {
      chip: {
        ar: "Apple A20 Pro (6CPU / 7GPU)",
        en: "Apple A20 Pro (6CPU / 7GPU)"
      },
      display: {
        ar: "6.9 بوصة Super Retina XDR 120Hz (3000 nits)",
        en: "6.9-inch Super Retina XDR 120Hz (3000 nits)"
      },
      camera: {
        ar: "منظومة 48MP تقريب 8x + أمامية 18MP Center Stage",
        en: "48MP system 8x zoom + 18MP Center Stage"
      },
      battery: {
        ar: "حتى 45 ساعة تشغيل فيديو",
        en: "Up to 45 hours video playback"
      },
      ram: {
        ar: "12 جيجابايت",
        en: "12GB"
      }
    }
  },


  // ================= MACBOOK NEO =================
  {
    id: "macbook-neo",
    category: "mac",
    priceEGP: 49900,
    priceUSD: 599,
    inStock: true,
    defaultImage: "images/macbook-neo-indigo.jpg",

    name: {
      ar: "ماك بوك نيو 13 بوصة",
      en: "MacBook Neo 13-inch"
    },

    tagline: {
      ar: "شريحة A18 Pro بأربعة ألوان مبهجة وبطارية 16 ساعة",
      en: "A18 Pro chip, four vibrant finishes, and 16h battery"
    },

    storageOptions: ["256GB", "512GB (Touch ID)"],

    colors: [
      {
        name: { ar: "أزرق نيلي", en: "Indigo" },
        hex: "#4a5d82",
        image: "images/macbook-neo-indigo.jpg",
        available: true
      },
      {
        name: { ar: "فضي", en: "Silver" },
        hex: "#dcdde0",
        image: "images/macbook-neo-silver.jpg",
        available: true
      },
      {
        name: { ar: "وردي هادئ", en: "Blush" },
        hex: "#e8c2c5",
        image: "images/macbook-neo-blush.jpg",
        available: true
      },
      {
        name: { ar: "حمضي", en: "Citrus" },
        hex: "#e4e38c",
        image: "images/macbook-neo-citrus.jpg",
        available: true
      }
    ],

    specs: {
      chip: {
        ar: "Apple A18 Pro (6CPU / 5GPU)",
        en: "Apple A18 Pro (6CPU / 5GPU)"
      },
      display: {
        ar: "13 بوصة Liquid Retina (500 nits)",
        en: "13-inch Liquid Retina (500 nits)"
      },
      camera: {
        ar: "1080p FaceTime HD + Spatial Audio",
        en: "1080p FaceTime HD + Spatial Audio"
      },
      battery: {
        ar: "حتى 16 ساعة بث فيديو",
        en: "Up to 16 hours video streaming"
      },
      ram: {
        ar: "8 جيجابايت موحدة",
        en: "8GB Unified Memory"
      }
    }
  },


  // ================= MACBOOK AIR M5 =================
  {
    id: "macbook-air-m5",
    category: "mac",
    priceEGP: 79900,
    priceUSD: 1099,
    inStock: true,
    defaultImage: "images/macbook-air-m5-silver.jpg",

    name: {
      ar: "ماك بوك إير 15 بوصة M5",
      en: "MacBook Air 15-inch M5"
    },

    tagline: {
      ar: "مصمم للذكاء الاصطناعي والأداء الفائق بتصميم فائق النحافة",
      en: "Built for AI and extreme performance in an ultra-thin design"
    },

    storageOptions: ["512GB", "1TB", "2TB"],

    colors: [
      {
        name: { ar: "فضي", en: "Silver" },
        hex: "#e3e4e6",
        image: "images/macbook-air-m5-silver.jpg",
        available: true
      },
      {
        name: { ar: "سماء الليل", en: "Midnight" },
        hex: "#232933",
        image: "images/macbook-air-midnight.jpg",
        available: true
      },
      {
        name: { ar: "أسود فلكي", en: "Space Black" },
        hex: "#2e2e30",
        image: "images/macbook-pro-spaceblack.jpg",
        available: true
      }
    ],

    specs: {
      chip: {
        ar: "Apple M5 (10CPU / 10GPU + Neural Engine)",
        en: "Apple M5 (10CPU / 10GPU + Neural Engine)"
      },
      display: {
        ar: "15.3 بوصة Liquid Retina (مليار لون)",
        en: "15.3-inch Liquid Retina (1B colors)"
      },
      camera: {
        ar: "12MP Center Stage + 6 سماعات Spatial Audio",
        en: "12MP Center Stage + 6-speaker Spatial Audio"
      },
      battery: {
        ar: "حتى 18 ساعة + MagSafe 3",
        en: "Up to 18 hours + MagSafe 3"
      },
      ram: {
        ar: "16 جيجابايت موحدة",
        en: "16GB Unified Memory"
      }
    }
  },


  // ================= iPAD PRO M5 =================
  {
    id: "ipad-pro-m5",
    category: "ipad",
    priceEGP: 89500,
    priceUSD: 1199,
    inStock: true,
    defaultImage: "images/ipad-pro-m5-silver.jpg",

    name: {
      ar: "آيباد برو 11 بوصة (M5)",
      en: "iPad Pro 11-inch (M5)"
    },

    tagline: {
      ar: "شاشة Ultra Retina XDR Tandem OLED وأداء M5 الخارق",
      en: "Ultra Retina XDR Tandem OLED display and M5 powerhouse"
    },

    storageOptions: ["256GB", "512GB", "1TB", "2TB"],

    colors: [
      {
        name: { ar: "فضي", en: "Silver" },
        hex: "#e3e4e6",
        image: "images/ipad-pro-m5-silver.jpg",
        available: true
      },
      {
        name: { ar: "أسود فلكي", en: "Space Black" },
        hex: "#2c2c2e",
        image: "images/ipad-pro-m5.jpg",
        available: true
      }
    ],

    specs: {
      chip: {
        ar: "Apple M5 (10CPU / 10GPU)",
        en: "Apple M5 (10CPU / 10GPU)"
      },
      display: {
        ar: "11 بوصة Tandem OLED 120Hz (1600 nits)",
        en: "11-inch Tandem OLED 120Hz (1600 nits)"
      },
      camera: {
        ar: "12MP + ماسح LiDAR + Face ID",
        en: "12MP + LiDAR Scanner + Face ID"
      },
      battery: {
        ar: "حتى 10 ساعات + منفذ Thunderbolt / USB 4",
        en: "Up to 10 hours + Thunderbolt / USB 4"
      },
      ram: {
        ar: "16 جيجابايت",
        en: "16GB"
      }
    }
  },


  // ================= iPAD 11-INCH =================
  {
    id: "ipad-11",
    category: "ipad",
    priceEGP: 28900,
    priceUSD: 449,
    inStock: true,
    defaultImage: "images/ipad-11-pink.jpg",

    name: {
      ar: "آيباد 11 بوصة",
      en: "iPad 11-inch"
    },

    tagline: {
      ar: "تصميم ملون عصري وشاشة Liquid Retina مثالية للدراسة والإبداع",
      en: "Vibrant all-screen design with Liquid Retina for study and creativity"
    },

    storageOptions: ["128GB", "256GB", "512GB"],

    colors: [
      {
        name: { ar: "وردي", en: "Pink" },
        hex: "#e56b8c",
        image: "images/ipad-11-pink.jpg",
        available: true
      },
      {
        name: { ar: "فضي", en: "Silver" },
        hex: "#d8dadd",
        image: "images/ipad-11-silver.jpg",
        available: true
      },
      {
        name: { ar: "أخضر حكيم", en: "Sage Green" },
        hex: "#8ea885",
        image: "images/ipad-11-green.jpg",
        available: true
      }
    ],

    specs: {
      chip: {
        ar: "Apple A16 Bionic",
        en: "Apple A16 Bionic"
      },
      display: {
        ar: "11 بوصة Liquid Retina True Tone",
        en: "11-inch Liquid Retina True Tone"
      },
      camera: {
        ar: "12MP Wide + أمامية 12MP أفقية",
        en: "12MP Wide + Landscape 12MP front"
      },
      battery: {
        ar: "حتى 10 ساعات تصفح وفيديو",
        en: "Up to 10 hours web and video"
      },
      ram: {
        ar: "6 جيجابايت",
        en: "6GB"
      }
    }
  },


  // ================= iPAD MINI A17 PRO =================
  {
    id: "ipad-mini-a17",
    category: "ipad",
    priceEGP: 35500,
    priceUSD: 499,
    inStock: false,
    defaultImage: "images/ipad-mini-a17-pro.jpg",

    name: {
      ar: "آيباد ميني (A17 Pro)",
      en: "iPad mini (A17 Pro)"
    },

    tagline: {
      ar: "حجم مدمج 8.3 بوصة مع دعم Apple Intelligence وقلم Pro",
      en: "Ultra-portable 8.3-inch design with Apple Intelligence"
    },

    storageOptions: ["128GB", "256GB", "512GB"],

    colors: [
      {
        name: { ar: "رمادي فلكي", en: "Space Gray" },
        hex: "#535456",
        image: "images/ipad-mini-a17-pro.jpg",
        available: false
      }
    ],

    specs: {
      chip: {
        ar: "Apple A17 Pro (6CPU / 5GPU)",
        en: "Apple A17 Pro (6CPU / 5GPU)"
      },
      display: {
        ar: "8.3 بوصة Liquid Retina (326 ppi)",
        en: "8.3-inch Liquid Retina (326 ppi)"
      },
      camera: {
        ar: "خلفية 12MP 4K + أمامية 12MP Center Stage",
        en: "12MP 4K rear + 12MP Center Stage front"
      },
      battery: {
        ar: "حتى 10 ساعات + USB-C 10Gb/s",
        en: "Up to 10 hours + USB-C 10Gb/s"
      },
      ram: {
        ar: "8 جيجابايت",
        en: "8GB"
      }
    }
  },


  // ================= iPHONE 17 PRO =================
  {
    id: "iphone-17-pro",
    category: "iphone",
    priceEGP: 87900,
    priceUSD: 1099,
    inStock: true,
    defaultImage: "images/iphone-17-pro-orange.jpg",

    name: {
      ar: "آيفون 17 برو",
      en: "iPhone 17 Pro"
    },

    tagline: {
      ar: "نظام تبريد بخاري متطور وشريحة A19 Pro باللون البرتقالي الكوني",
      en: "Vapor chamber cooling and A19 Pro in Cosmic Orange"
    },

    storageOptions: ["256GB", "512GB", "1TB"],

    colors: [
      {
        name: { ar: "برتقالي كوني", en: "Cosmic Orange" },
        hex: "#d46528",
        image: "images/iphone-17-pro-orange.jpg",
        available: true
      },
      {
        name: { ar: "أزرق عميق", en: "Deep Blue" },
        hex: "#21314d",
        image: "images/iphone-17-pro-blue.jpg",
        available: true
      },
      {
        name: { ar: "فضي", en: "Silver" },
        hex: "#d8dadd",
        image: "images/iphone-17-pro-silver.jpg",
        available: true
      }
    ],

    specs: {
      chip: {
        ar: "Apple A19 Pro (3 نانومتر)",
        en: "Apple A19 Pro (3nm)"
      },
      display: {
        ar: "6.3 بوصة LTPO OLED 120Hz (Ceramic Shield 2)",
        en: "6.3-inch LTPO OLED 120Hz (Ceramic Shield 2)"
      },
      camera: {
        ar: "ثلاثية 48MP Pro Fusion + أمامية 18MP",
        en: "Triple 48MP Pro Fusion + 18MP front"
      },
      battery: {
        ar: "حتى 33 ساعة تشغيل فيديو",
        en: "Up to 33 hours video playback"
      },
      ram: {
        ar: "12 جيجابايت",
        en: "12GB"
      }
    }
  },


  // ================= iPHONE 16 PRO =================
  {
    id: "iphone-16-pro",
    category: "iphone",
    priceEGP: 69500,
    priceUSD: 999,
    inStock: true,
    defaultImage: "images/iphone-16-pro-desert.jpg",

    name: {
      ar: "آيفون 16 برو",
      en: "iPhone 16 Pro"
    },

    tagline: {
      ar: "هيكل تيتانيوم فائق الصلابة مع زر التحكم بالكاميرا",
      en: "Grade 5 Titanium design with dedicated Camera Control"
    },

    storageOptions: ["128GB", "256GB", "512GB", "1TB"],

    colors: [
      {
        name: { ar: "تيتانيوم صحراوي", en: "Desert Titanium" },
        hex: "#c5a992",
        image: "images/iphone-16-pro-desert.jpg",
        available: true
      },
      {
        name: { ar: "تيتانيوم طبيعي", en: "Natural Titanium" },
        hex: "#a8a39d",
        image: "images/iphone-16-pro-natural.jpg",
        available: true
      },
      {
        name: { ar: "تيتانيوم أسود", en: "Black Titanium" },
        hex: "#2c2c2e",
        image: "images/iphone-16-pro-black.jpg",
        available: true
      }
    ],

    specs: {
      chip: {
        ar: "Apple A18 Pro (6CPU / 6GPU)",
        en: "Apple A18 Pro (6CPU / 6GPU)"
      },
      display: {
        ar: "6.3 بوصة Super Retina XDR 120Hz",
        en: "6.3-inch Super Retina XDR 120Hz"
      },
      camera: {
        ar: "48MP رئيسية + 48MP واسعة + 12MP تقريب 5x",
        en: "48MP Main + 48MP Ultra Wide + 12MP 5x Telephoto"
      },
      battery: {
        ar: "حتى 27 ساعة فيديو + MagSafe 25W",
        en: "Up to 27h video + MagSafe 25W"
      },
      ram: {
        ar: "8 جيجابايت",
        en: "8GB"
      }
    }
  },


  // ================= iPHONE 16 =================
  {
    id: "iphone-16",
    category: "iphone",
    priceEGP: 56900,
    priceUSD: 799,
    inStock: true,
    defaultImage: "images/iphone-16-ultramarine.jpg",

    name: {
      ar: "آيفون 16",
      en: "iPhone 16"
    },

    tagline: {
      ar: "أداء شريحة A18 مع تصميم الكاميرا العمودية وألوان حيوية",
      en: "A18 performance, vertical camera system, and vibrant colors"
    },

    storageOptions: ["128GB", "256GB", "512GB"],

    colors: [
      {
        name: { ar: "أزرق فائق", en: "Ultramarine" },
        hex: "#5c73d6",
        image: "images/iphone-16-ultramarine.jpg",
        available: true
      },
      {
        name: { ar: "وردي", en: "Pink" },
        hex: "#e884b8",
        image: "images/iphone-16-pink.jpg",
        available: true
      },
      {
        name: { ar: "أسود", en: "Black" },
        hex: "#262729",
        image: "images/iphone-16-black.jpg",
        available: true
      },
      {
        name: { ar: "أبيض", en: "White" },
        hex: "#f5f5f7",
        image: "images/iphone-16-white.jpg",
        available: true
      }
    ],

    specs: {
      chip: {
        ar: "Apple A18 (6CPU / 5GPU)",
        en: "Apple A18 (6CPU / 5GPU)"
      },
      display: {
        ar: "6.1 بوصة Super Retina XDR OLED",
        en: "6.1-inch Super Retina XDR OLED"
      },
      camera: {
        ar: "48MP Fusion + 12MP واسعة جداً + زر Camera Control",
        en: "48MP Fusion + 12MP Ultra Wide + Camera Control"
      },
      battery: {
        ar: "حتى 22 ساعة تشغيل فيديو",
        en: "Up to 22 hours video playback"
      },
      ram: {
        ar: "8 جيجابايت",
        en: "8GB"
      }
    }
  }

];
