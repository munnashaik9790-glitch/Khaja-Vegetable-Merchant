/**
 * KHAJA VEGETABLE MERCHANT - Business Configuration
 * Centralized configuration object for easy updates by business owner.
 */
const SITE_CONFIG = {
  business: {
    name: "KHAJA VEGETABLE MERCHANT",
    tagline: "Fresh Produce. Wholesale Prices. Reliable Supply.",
    experience: "Decades of Market Excellence",
    experienceYears: "40+",
    location: "Nandyala, Andhra Pradesh, India",
    address: "Main Market Yard / Wholesale Market Area, Nandyala, Andhra Pradesh 518501",
    serviceArea: "Serving Nandyala and surrounding areas with wholesale, bulk supply & delivery services",

    // Contact Info
    phone: "9849407863",
    whatsapp: "919849407863",
    whatsappDisplay: "+91 9849407863",
    googleMapsUrl: "https://maps.google.com/?q=Wholesale+Vegetable+Market+Nandyala+Andhra+Pradesh",
    businessHours: "Daily 4:00 AM - 9:00 PM (Wholesale & Retail Market Hours)",

    trustBadges: [
      "Wholesale Rates",
      "Fresh Daily Arrivals",
      "Bulk Order Supply",
      "Timely Delivery",
      "Marriages & Events",
      "Restaurants & Hostels"
    ]
  },

  units: [
    { value: "kg", label: "Kilograms (kg)" },
    { value: "quintal", label: "Quintal (100 kg)" },
    { value: "crate", label: "Crates" },
    { value: "box", label: "Boxes" },
    { value: "bundle", label: "Bundles / Kattalu" },
    { value: "dozen", label: "Dozen" },
    { value: "piece", label: "Pieces" },
    { value: "custom", label: "Custom Bulk Requirement" }
  ],

  specialties: [
    {
      id: "coriander",
      name: "Fresh Coriander (Kothimeera)",
      description: "Directly sourced high-aroma fresh green coriander, available in small to mega bulk bundles daily.",
      tag: "Daily Essential Green",
      image: "https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?w=500&auto=format&fit=crop&q=80"
    },
    {
      id: "ginger",
      name: "Fresh Ginger (Allam)",
      description: "Premium washed & unwashed grade ginger with high punch, essential for commercial kitchens & caterers.",
      tag: "High-Demand Bulk Root",
      image: "https://m.media-amazon.com/images/I/71nDu3Ub3WL._AC_UF1000,1000_QL80_.jpg"
    },
    {
      id: "pudina",
      name: "Fresh Pudina / Mint Leaves",
      description: "Fragrant, hand-picked fresh mint leaves packed in crates & bundles for biryani caterers & hotels.",
      tag: "Catering Favorite",
      image: "https://images.unsplash.com/photo-1628556270448-4d4e4148e1b1?w=500&auto=format&fit=crop&q=80"
    },
    {
      id: "menthi",
      name: "Fresh Menthi / Fenugreek Leaves",
      description: "Freshly harvested menthi leaves supplied in large volumes for daily cooking & wholesale distribution.",
      tag: "Fresh Leafy Essential",
      image: "https://images.pexels.com/photos/5529441/pexels-photo-5529441.jpeg?auto=compress&cs=tinysrgb&w=500"
    }
  ],

  // Full product catalog
  products: [
    // VEGETABLES
    { id: "v1", name: "Onion (Ullipaya)", category: "vegetables", isSpecialty: false, availability: "Available Year-Round", imagePlaceholder: "🧅", image: "https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?w=400&auto=format&fit=crop&q=80", defaultUnit: "kg" },
    { id: "v2", name: "Potato (Bangaladumpa)", category: "vegetables", isSpecialty: false, availability: "Available Year-Round", imagePlaceholder: "🥔", image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400&auto=format&fit=crop&q=80", defaultUnit: "kg" },
    { id: "v3", name: "Tomato (Tamata)", category: "vegetables", isSpecialty: false, availability: "Fresh Daily", imagePlaceholder: "🍅", image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=400&auto=format&fit=crop&q=80", defaultUnit: "kg" },
    { id: "v4", name: "Ginger (Allam)", category: "vegetables", isSpecialty: true, availability: "Fresh Daily", imagePlaceholder: "🫚", image: "https://m.media-amazon.com/images/I/71nDu3Ub3WL._AC_UF1000,1000_QL80_.jpg", defaultUnit: "kg" },
    { id: "v5", name: "Coriander (Kothimeera)", category: "vegetables", isSpecialty: true, availability: "Fresh Daily", imagePlaceholder: "🌿", image: "https://images.unsplash.com/photo-1588879460618-9249e7d947d1?w=400&auto=format&fit=crop&q=80", defaultUnit: "bundle" },
    { id: "v6", name: "Pudina / Mint Leaves", category: "vegetables", isSpecialty: true, availability: "Fresh Daily", imagePlaceholder: "🌱", image: "https://images.unsplash.com/photo-1628556270448-4d4e4148e1b1?w=400&auto=format&fit=crop&q=80", defaultUnit: "bundle" },
    { id: "v7", name: "Menthi / Fenugreek Leaves", category: "vegetables", isSpecialty: true, availability: "Fresh Daily", imagePlaceholder: "☘️", image: "https://beejwala.com/cdn/shop/products/fenugreek-4_compressed.jpg?v=1653821518", defaultUnit: "bundle" },
    { id: "v8", name: "Garlic (Vellulli)", category: "vegetables", isSpecialty: false, availability: "Available Year-Round", imagePlaceholder: "🧄", image: "https://images.unsplash.com/photo-1540148426945-6cf22a6b2383?w=400&auto=format&fit=crop&q=80", defaultUnit: "kg" },
    { id: "v9", name: "Green Chilli (Pachi Mirapa)", category: "vegetables", isSpecialty: false, availability: "Fresh Daily", imagePlaceholder: "🌶️", image: "https://5.imimg.com/data5/SELLER/Default/2023/10/350291750/XH/VK/VH/562159/fresh-green-chilli-250x250.jpeg", defaultUnit: "kg" },
    { id: "v10", name: "Brinjal / Eggplant (Vankaya)", category: "vegetables", isSpecialty: false, availability: "Fresh Daily", imagePlaceholder: "🍆", image: "https://goodseeds.in/cdn/shop/files/400-600BrinjalR1.png?v=1760780166", defaultUnit: "kg" },
    { id: "v11", name: "Ladies Finger / Okra (Bhendakaya)", category: "vegetables", isSpecialty: false, availability: "Fresh Daily", imagePlaceholder: "🥗", image: "https://dayli.in/cdn/shop/files/lady-finger.webp?v=1755888951", defaultUnit: "kg" },
    { id: "v12", name: "Cabbage (Cabbage)", category: "vegetables", isSpecialty: false, availability: "Fresh Daily", imagePlaceholder: "🥬", image: "https://images.squarespace-cdn.com/content/v1/60d5fe5c9e25003cd4b3b2ed/1634316438635-27FNWQSMMPRHWXB0MLGJ/green-cabbage-envato.jpg", defaultUnit: "kg" },
    { id: "v13", name: "Cauliflower (Gobi)", category: "vegetables", isSpecialty: false, availability: "Fresh Daily", imagePlaceholder: "🥦", image: "https://images.unsplash.com/photo-1568584711075-3d021a7c3ca3?w=400&auto=format&fit=crop&q=80", defaultUnit: "crate" },
    { id: "v14", name: "Carrot (Carrot)", category: "vegetables", isSpecialty: false, availability: "Fresh Daily", imagePlaceholder: "🥕", image: "https://images.unsplash.com/photo-1582515073490-39981397c445?w=400&auto=format&fit=crop&q=80", defaultUnit: "kg" },
    { id: "v15", name: "Beetroot (Beetroot)", category: "vegetables", isSpecialty: false, availability: "Available Year-Round", imagePlaceholder: "🫚", image: "https://images.unsplash.com/photo-1593105544559-ecb03bf76f82?w=400&auto=format&fit=crop&q=80", defaultUnit: "kg" },
    { id: "v16", name: "Beans (Beans)", category: "vegetables", isSpecialty: false, availability: "Fresh Daily", imagePlaceholder: "🫛", image: "https://nurserylive.com/cdn/shop/products/nurserylive-seeds-france-beans-os-imported-black-french-beans-black-vegetable-seeds-16969073098892.jpg?v=1634203887&width=800", defaultUnit: "kg" },
    { id: "v17", name: "Capsicum / Bell Pepper", category: "vegetables", isSpecialty: false, availability: "Fresh Daily", imagePlaceholder: "🫑", image: "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=400&auto=format&fit=crop&q=80", defaultUnit: "kg" },
    { id: "v18", name: "Cucumber (Keera Dosakaya)", category: "vegetables", isSpecialty: false, availability: "Fresh Daily", imagePlaceholder: "🥒", image: "https://images.unsplash.com/photo-1449300079323-02e209d9d3a6?w=400&auto=format&fit=crop&q=80", defaultUnit: "kg" },
    { id: "v19", name: "Bottle Gourd (Sorakaya)", category: "vegetables", isSpecialty: false, availability: "Fresh Daily", imagePlaceholder: "🥒", image: "https://bhoolokaswargam.com/wp-content/uploads/2025/09/Untitled-design-4.webp", defaultUnit: "piece" },
    { id: "v20", name: "Ridge Gourd (Beerakaya)", category: "vegetables", isSpecialty: false, availability: "Fresh Daily", imagePlaceholder: "🥒", image: "https://quickeselling.blob.core.windows.net/qesliveimages/uploads/6753/products/1588927418_def500ridgegourd00012211.jpg", defaultUnit: "kg" },
    { id: "v21", name: "Bitter Gourd (Kakarakaya)", category: "vegetables", isSpecialty: false, availability: "Fresh Daily", imagePlaceholder: "🥒", image: "https://quickeselling.blob.core.windows.net/qesliveimages/uploads/6753/products/1588877212_bitter.jpg", defaultUnit: "kg" },
    { id: "v22", name: "Drumstick (Mulakkada)", category: "vegetables", isSpecialty: false, availability: "Fresh Daily", imagePlaceholder: "🥢", image: "https://image1.jdomni.in/product/09052022/A3/F6/CD/CD66558C9749BE374EFC1A2992_1652094248287.jpg?fit=around|500:500", defaultUnit: "bundle" },
    { id: "v23", name: "Lemon (Nimmakaya)", category: "vegetables", isSpecialty: false, availability: "Fresh Daily", imagePlaceholder: "🍋", image: "https://content.jdmagicbox.com/quickquotes/images_main/lemon-nimmakaya-nimbu-6-pc-250054973-841nxt11.jpg", defaultUnit: "bag" },
    { id: "v24", name: "Spinach (Thotakura / Palakura)", category: "vegetables", isSpecialty: false, availability: "Fresh Daily", imagePlaceholder: "🥬", image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400&auto=format&fit=crop&q=80", defaultUnit: "bundle" },
    { id: "v25", name: "Curry Leaves (Karivepaku)", category: "vegetables", isSpecialty: false, availability: "Fresh Daily", imagePlaceholder: "🌿", image: "https://i.pinimg.com/736x/e3/b3/52/e3b3525e38747a23722ab5333aa84c57.jpg", defaultUnit: "bundle" },
    { id: "v26", name: "Raw Banana (Aratikaya)", category: "vegetables", isSpecialty: false, availability: "Fresh Daily", imagePlaceholder: "🍌", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxnwvbHM27TDlr7Q3TB9RrM-3KSo2iTdwWxTxg3FaCk7-ij_2zZHV4kfvQ&s=10", defaultUnit: "dozen" },
    { id: "v27", name: "Sweet Corn", category: "vegetables", isSpecialty: false, availability: "Seasonal", imagePlaceholder: "🌽", image: "https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=400&auto=format&fit=crop&q=80", defaultUnit: "crate" },
    { id: "v28", name: "Green Peas (Bataani)", category: "vegetables", isSpecialty: false, availability: "Seasonal", imagePlaceholder: "🫛", image: "https://5.imimg.com/data5/SELLER/Default/2024/3/396545759/PY/LP/IL/215316181/green-batani.jpeg", defaultUnit: "kg" },
    { id: "v29", name: "Cluster Beans (Gokarakaya)", category: "vegetables", isSpecialty: false, availability: "Fresh Daily", imagePlaceholder: "🫛", image: "https://prabhaorganics.com/cdn/shop/files/71Z7cyed4vL._SL1000_1024x1024_eac816ec-f164-41bb-8360-e7dc1a3da3c1.jpg?v=1708598911&width=1445", defaultUnit: "kg" },
    { id: "v30", name: "Broad Beans (Chikkudukaya)", category: "vegetables", isSpecialty: false, availability: "Fresh Daily", imagePlaceholder: "🫛", image: "https://farm1.staticflickr.com/799/40268317284_cd72c89b3e_b.jpg", defaultUnit: "kg" },
    { id: "v31", name: "Radish (Mullangi)", category: "vegetables", isSpecialty: false, availability: "Fresh Daily", imagePlaceholder: "🪰", image: "https://m.media-amazon.com/images/I/51+-sfY3IvL._AC_UF1000,1000_QL80_.jpg", defaultUnit: "bundle" },
    { id: "v32", name: "Pumpkin (Gummadikaya)", category: "vegetables", isSpecialty: false, availability: "Fresh Daily", imagePlaceholder: "🎃", image: "https://images.unsplash.com/photo-1570586437263-ab629fccc818?w=400&auto=format&fit=crop&q=80", defaultUnit: "piece" },
    { id: "v33", name: "Ash Gourd (Boodida Gummadikaya)", category: "vegetables", isSpecialty: false, availability: "Fresh Daily", imagePlaceholder: "🍈", image: "https://storeassets.im-cdn.com/products/c5d790/GdLqFt75TLKer8sDBrEB_1a7675128517612a9444fdbce5663495_0x0_webp.jpg", defaultUnit: "piece" },
    { id: "v34", name: "Snake Gourd (Potlakaya)", category: "vegetables", isSpecialty: false, availability: "Fresh Daily", imagePlaceholder: "🥒", image: "https://i.etsystatic.com/28304796/r/il/b5848f/3788293249/il_570xN.3788293249_s84j.jpg", defaultUnit: "kg" },
    { id: "v35", name: "Taro / Arbi (Chama Dumpa)", category: "vegetables", isSpecialty: false, availability: "Fresh Daily", imagePlaceholder: "🥔", image: "https://media.sailusfood.com/wp-content/uploads/2011/10/taro-root-colocasia-chamadumpa.jpg", defaultUnit: "kg" },
    { id: "v36", name: "Yam (Kanda)", category: "vegetables", isSpecialty: false, availability: "Fresh Daily", imagePlaceholder: "🥔", image: "https://media.post.rvohealth.io/wp-content/uploads/2023/09/whole-and-halved-raw-african-yam-1296x728-header.jpg", defaultUnit: "kg" },

    // FRUITS
    { id: "f1", name: "Apple (Sebu)", category: "fruits", isSpecialty: false, availability: "Available Year-Round", imagePlaceholder: "🍎", image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400&auto=format&fit=crop&q=80", defaultUnit: "box" },
    { id: "f2", name: "Banana (Arati Pandu)", category: "fruits", isSpecialty: false, availability: "Fresh Daily", imagePlaceholder: "🍌", image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400&auto=format&fit=crop&q=80", defaultUnit: "crate" },
    { id: "f3", name: "Orange (Kamala)", category: "fruits", isSpecialty: false, availability: "Fresh Daily", imagePlaceholder: "🍊", image: "https://images.unsplash.com/photo-1547514701-42782101795e?w=400&auto=format&fit=crop&q=80", defaultUnit: "box" },
    { id: "f4", name: "Sweet Lime / Mosambi", category: "fruits", isSpecialty: false, availability: "Fresh Daily", imagePlaceholder: "🍈", image: "https://images.unsplash.com/photo-1557800636-894a64c1696f?w=400&auto=format&fit=crop&q=80", defaultUnit: "quintal" },
    { id: "f5", name: "Pomegranate (Danimma)", category: "fruits", isSpecialty: false, availability: "Fresh Daily", imagePlaceholder: "🍎", image: "https://organicmandya.com/cdn/shop/files/Pomegranate.jpg?v=1757083607&width=1200", defaultUnit: "box" },
    { id: "f6", name: "Watermelon (Puchakaya)", category: "fruits", isSpecialty: false, availability: "Seasonal / Daily", imagePlaceholder: "🍉", image: "https://images.unsplash.com/photo-1563114773-84221bd62daa?w=400&auto=format&fit=crop&q=80", defaultUnit: "ton / piece" },
    { id: "f7", name: "Muskmelon (Kharbhooja)", category: "fruits", isSpecialty: false, availability: "Seasonal", imagePlaceholder: "🍈", image: "https://images.unsplash.com/photo-1571575173700-afb9492e6a50?w=400&auto=format&fit=crop&q=80", defaultUnit: "box" },
    { id: "f8", name: "Papaya (Boppayi)", category: "fruits", isSpecialty: false, availability: "Fresh Daily", imagePlaceholder: "🥭", image: "https://images.unsplash.com/photo-1517282009859-f000ec3b26fe?w=400&auto=format&fit=crop&q=80", defaultUnit: "crate" },
    { id: "f9", name: "Guava (Jama Pandu)", category: "fruits", isSpecialty: false, availability: "Fresh Daily", imagePlaceholder: "🍐", image: "https://m.media-amazon.com/images/I/41RzlKICrpL._AC_UF1000,1000_QL80_.jpg", defaultUnit: "crate" },
    { id: "f10", name: "Pineapple (Anasa Pandu)", category: "fruits", isSpecialty: false, availability: "Fresh Daily", imagePlaceholder: "🍍", image: "https://images.unsplash.com/photo-1550258987-190a2d41a8ba?w=400&auto=format&fit=crop&q=80", defaultUnit: "piece" },
    { id: "f11", name: "Sapota / Chikoo", category: "fruits", isSpecialty: false, availability: "Fresh Daily", imagePlaceholder: "🥔", image: "https://static.wixstatic.com/media/1536ae_98951bff631244c58fd8971e2857a88e~mv2.jpg/v1/fit/w_628,h_620,q_90/file.jpg/v1/fit/w_500,h_500,q_90/file.jpg", defaultUnit: "box" },
    { id: "f12", name: "Mango (Mamidi Pandu)", category: "fruits", isSpecialty: false, availability: "Seasonal Specialty", imagePlaceholder: "🥭", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRll7GP3lrmXpN8qRkmcIu-oa7FN9BUPNgG1WzlJQdWdeb5g_agvl7F9pKe&s=10", defaultUnit: "crate" },
    { id: "f13", name: "Grapes (Draksha)", category: "fruits", isSpecialty: false, availability: "Seasonal", imagePlaceholder: "🍇", image: "https://images.unsplash.com/photo-1537640538966-79f369143f8f?w=400&auto=format&fit=crop&q=80", defaultUnit: "box" },
    { id: "f14", name: "Custard Apple (Seetha Phalam)", category: "fruits", isSpecialty: false, availability: "Seasonal", imagePlaceholder: "🍈", image: "https://upjau.in/wp-content/uploads/2026/07/Aplle-custrad-plant.webp", defaultUnit: "box" },
    { id: "f15", name: "Dragon Fruit", category: "fruits", isSpecialty: false, availability: "Fresh Stock", imagePlaceholder: "🐉", image: "https://images.unsplash.com/photo-1527325678964-54921661f888?w=400&auto=format&fit=crop&q=80", defaultUnit: "box" },
    { id: "f16", name: "Kiwi", category: "fruits", isSpecialty: false, availability: "Available Stock", imagePlaceholder: "🥝", image: "https://images.unsplash.com/photo-1618897996318-5a901fa6ca71?w=400&auto=format&fit=crop&q=80", defaultUnit: "box" },
    { id: "f17", name: "Pear", category: "fruits", isSpecialty: false, availability: "Seasonal", imagePlaceholder: "🍐", image: "https://cdn2.stylecraze.com/wp-content/uploads/2013/07/Benefits-Of-Pears.jpg.webp", defaultUnit: "box" },
    { id: "f18", name: "Coconut (Kobbari)", category: "fruits", isSpecialty: false, availability: "Fresh Daily", imagePlaceholder: "🥥", image: "https://dukaan.b-cdn.net/1000x1000/webp/3313545/7b0564cf-26c4-46b2-b24f-ee1ab46a786a/coconut.jpg", defaultUnit: "hundred" },
    { id: "f19", name: "Jackfruit (Panasa)", category: "fruits", isSpecialty: false, availability: "Seasonal", imagePlaceholder: "🍈", image: "https://m.media-amazon.com/images/I/61F3dnCmrvL._AC_UF1000,1000_QL80_.jpg", defaultUnit: "piece" }
  ]
};

// Helper function to build clean WhatsApp URLs with URI component encoding
function generateWhatsAppUrl(phoneNumber, messageText) {
  const cleanNumber = phoneNumber.replace(/[^0-9]/g, '');
  const encodedText = encodeURIComponent(messageText);
  // If no specific phone number is set yet (still placeholder), use standard click-to-chat format
  if (!cleanNumber || cleanNumber.includes("REPLACE")) {
    return `https://wa.me/?text=${encodedText}`;
  }
  return `https://wa.me/${cleanNumber}?text=${encodedText}`;
}
