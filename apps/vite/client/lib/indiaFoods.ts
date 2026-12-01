/**
 * CarbonSight Indian food & market database.
 * Values are rough per-serving estimates (kg CO₂e) built from published lifecycle averages
 * for the main ingredients. They are for awareness, not certification.
 */

export type IndiaCategory =
  | "Staples & grains"
  | "Dals & curries"
  | "Breads"
  | "Rice dishes"
  | "Breakfast"
  | "Street food"
  | "Non-veg"
  | "Dairy"
  | "Sweets"
  | "Packaged snacks"
  | "Drinks"
  | "Fruits & veg"

export const INDIA_CATEGORIES: IndiaCategory[] = [
  "Staples & grains",
  "Dals & curries",
  "Breads",
  "Rice dishes",
  "Breakfast",
  "Street food",
  "Non-veg",
  "Dairy",
  "Sweets",
  "Packaged snacks",
  "Drinks",
  "Fruits & veg",
]

export type IndiaFood = {
  id: string
  name: string
  hindi?: string
  category: IndiaCategory
  serving: string
  kg: number
}

// [name, hindi/alias, category, serving, kg CO₂e per serving]
const RAW: [string, string, IndiaCategory, string, number][] = [
  // Staples & grains
  ["Basmati rice (cooked)", "chawal", "Staples & grains", "1 bowl · 200 g", 0.55],
  ["Sona masoori rice (cooked)", "chawal", "Staples & grains", "1 bowl · 200 g", 0.5],
  ["Brown rice (cooked)", "", "Staples & grains", "1 bowl · 200 g", 0.5],
  ["Atta (whole wheat flour)", "gehun", "Staples & grains", "1 kg pack", 1.4],
  ["Maida (refined flour)", "", "Staples & grains", "1 kg pack", 1.5],
  ["Besan (gram flour)", "", "Staples & grains", "500 g pack", 0.7],
  ["Poha (flattened rice)", "chivda", "Staples & grains", "500 g pack", 1.2],
  ["Sooji / rava", "semolina", "Staples & grains", "500 g pack", 0.75],
  ["Ragi flour", "nachni", "Staples & grains", "500 g pack", 0.5],
  ["Jowar / bajra flour", "millet", "Staples & grains", "500 g pack", 0.45],
  ["Toor dal (raw)", "arhar", "Staples & grains", "1 kg pack", 1.6],
  ["Moong dal (raw)", "", "Staples & grains", "1 kg pack", 1.5],
  ["Chana dal (raw)", "", "Staples & grains", "1 kg pack", 1.3],
  ["Masoor dal (raw)", "red lentil", "Staples & grains", "1 kg pack", 1.4],
  ["Rajma (raw)", "kidney beans", "Staples & grains", "1 kg pack", 1.6],
  ["Kabuli chana (raw)", "chickpeas", "Staples & grains", "1 kg pack", 1.4],
  ["Mustard oil", "sarson tel", "Staples & grains", "1 litre", 3.1],
  ["Sunflower oil", "", "Staples & grains", "1 litre", 3.2],
  ["Palm oil", "", "Staples & grains", "1 litre", 7.3],
  ["Groundnut oil", "moongphali tel", "Staples & grains", "1 litre", 3.5],
  ["Desi ghee", "", "Staples & grains", "500 ml jar", 10.5],
  ["Sugar", "cheeni", "Staples & grains", "1 kg pack", 1.8],
  ["Jaggery", "gur", "Staples & grains", "1 kg pack", 1.4],
  ["Iodised salt", "namak", "Staples & grains", "1 kg pack", 0.2],
  ["Tea leaves (CTC)", "chai patti", "Staples & grains", "250 g pack", 1.9],
  ["Instant coffee", "", "Staples & grains", "100 g jar", 1.7],
  // Dals & curries
  ["Dal tadka", "", "Dals & curries", "1 bowl · 200 g", 0.35],
  ["Dal makhani", "", "Dals & curries", "1 bowl · 200 g", 1.1],
  ["Sambar", "", "Dals & curries", "1 bowl · 200 g", 0.3],
  ["Rasam", "", "Dals & curries", "1 bowl · 200 g", 0.15],
  ["Rajma masala", "", "Dals & curries", "1 bowl · 200 g", 0.4],
  ["Chole / chana masala", "", "Dals & curries", "1 bowl · 200 g", 0.4],
  ["Palak paneer", "", "Dals & curries", "1 bowl · 200 g", 1.5],
  ["Paneer butter masala", "", "Dals & curries", "1 bowl · 200 g", 2.1],
  ["Shahi paneer", "", "Dals & curries", "1 bowl · 200 g", 2.0],
  ["Aloo gobi", "", "Dals & curries", "1 bowl · 200 g", 0.25],
  ["Bhindi masala", "okra", "Dals & curries", "1 bowl · 200 g", 0.3],
  ["Baingan bharta", "", "Dals & curries", "1 bowl · 200 g", 0.3],
  ["Mixed veg curry", "sabzi", "Dals & curries", "1 bowl · 200 g", 0.3],
  ["Kadhi pakora", "", "Dals & curries", "1 bowl · 200 g", 0.7],
  ["Malai kofta", "", "Dals & curries", "1 bowl · 200 g", 1.6],
  ["Avial", "", "Dals & curries", "1 bowl · 200 g", 0.35],
  ["Sarson ka saag", "", "Dals & curries", "1 bowl · 200 g", 0.6],
  // Breads
  ["Roti / chapati", "phulka", "Breads", "2 pieces", 0.1],
  ["Ghee roti", "", "Breads", "2 pieces", 0.35],
  ["Paratha (plain)", "", "Breads", "1 piece", 0.2],
  ["Aloo paratha", "", "Breads", "1 piece", 0.3],
  ["Butter naan", "", "Breads", "1 piece", 0.45],
  ["Puri", "", "Breads", "3 pieces", 0.25],
  ["Bhatura", "", "Breads", "1 piece", 0.3],
  ["Bajra / jowar roti", "bhakri", "Breads", "2 pieces", 0.08],
  // Rice dishes
  ["Veg biryani", "", "Rice dishes", "1 plate · 300 g", 0.8],
  ["Chicken biryani", "", "Rice dishes", "1 plate · 300 g", 1.9],
  ["Mutton biryani", "", "Rice dishes", "1 plate · 300 g", 6.8],
  ["Egg biryani", "", "Rice dishes", "1 plate · 300 g", 1.2],
  ["Jeera rice", "", "Rice dishes", "1 bowl · 200 g", 0.6],
  ["Khichdi", "", "Rice dishes", "1 bowl · 250 g", 0.45],
  ["Curd rice", "thayir sadam", "Rice dishes", "1 bowl · 250 g", 0.8],
  ["Lemon rice", "", "Rice dishes", "1 bowl · 200 g", 0.55],
  ["Pulao", "", "Rice dishes", "1 bowl · 250 g", 0.7],
  ["Bisi bele bath", "", "Rice dishes", "1 bowl · 250 g", 0.6],
  // Breakfast
  ["Idli with chutney", "", "Breakfast", "3 pieces", 0.3],
  ["Masala dosa", "", "Breakfast", "1 dosa", 0.45],
  ["Plain dosa", "", "Breakfast", "1 dosa", 0.3],
  ["Medu vada", "", "Breakfast", "2 pieces", 0.3],
  ["Upma", "", "Breakfast", "1 plate · 200 g", 0.3],
  ["Poha (cooked)", "", "Breakfast", "1 plate · 200 g", 0.3],
  ["Uttapam", "", "Breakfast", "1 piece", 0.35],
  ["Besan chilla", "", "Breakfast", "2 pieces", 0.25],
  ["Thepla", "", "Breakfast", "2 pieces", 0.2],
  ["Appam with stew", "", "Breakfast", "2 appams", 0.6],
  ["Puttu with kadala", "", "Breakfast", "1 plate", 0.45],
  ["Egg bhurji", "anda", "Breakfast", "2 eggs", 0.55],
  ["Bread omelette", "", "Breakfast", "1 plate", 0.65],
  // Street food
  ["Samosa", "", "Street food", "1 piece", 0.18],
  ["Vada pav", "", "Street food", "1 piece", 0.2],
  ["Pav bhaji", "", "Street food", "1 plate", 0.75],
  ["Pani puri / golgappa", "puchka", "Street food", "6 pieces", 0.15],
  ["Bhel puri", "", "Street food", "1 plate", 0.15],
  ["Sev puri", "", "Street food", "1 plate", 0.2],
  ["Dahi puri", "", "Street food", "1 plate", 0.4],
  ["Aloo tikki chaat", "", "Street food", "1 plate", 0.35],
  ["Kachori", "", "Street food", "1 piece", 0.2],
  ["Pakora / bhaji", "", "Street food", "1 plate · 6 pcs", 0.25],
  ["Dabeli", "", "Street food", "1 piece", 0.2],
  ["Chole bhature", "", "Street food", "1 plate", 0.75],
  ["Veg momos", "", "Street food", "6 pieces", 0.3],
  ["Chicken momos", "", "Street food", "6 pieces", 0.7],
  ["Veg hakka noodles", "", "Street food", "1 plate", 0.5],
  ["Chicken kathi roll", "", "Street food", "1 roll", 1.1],
  ["Paneer kathi roll", "", "Street food", "1 roll", 0.95],
  ["Masala corn / bhutta", "", "Street food", "1 cup", 0.15],
  // Non-veg
  ["Butter chicken", "murgh makhani", "Non-veg", "1 bowl · 200 g", 2.3],
  ["Chicken curry", "", "Non-veg", "1 bowl · 200 g", 1.6],
  ["Tandoori chicken", "", "Non-veg", "2 pieces · 250 g", 2.2],
  ["Chicken tikka", "", "Non-veg", "6 pieces · 150 g", 1.4],
  ["Mutton rogan josh", "", "Non-veg", "1 bowl · 200 g", 7.5],
  ["Mutton keema", "", "Non-veg", "1 bowl · 200 g", 7.0],
  ["Seekh kebab (mutton)", "", "Non-veg", "2 pieces", 4.2],
  ["Fish curry", "macher jhol", "Non-veg", "1 bowl · 200 g", 1.2],
  ["Fish fry", "", "Non-veg", "1 piece · 150 g", 1.0],
  ["Prawn curry", "jhinga", "Non-veg", "1 bowl · 200 g", 3.0],
  ["Egg curry", "anda curry", "Non-veg", "1 bowl · 2 eggs", 0.65],
  ["Chicken (raw)", "", "Non-veg", "1 kg", 6.9],
  ["Mutton / goat (raw)", "", "Non-veg", "1 kg", 30],
  ["Eggs", "anda", "Non-veg", "6 eggs", 1.4],
  // Dairy
  ["Toned milk", "doodh", "Dairy", "500 ml pouch", 1.4],
  ["Full cream milk", "doodh", "Dairy", "500 ml pouch", 1.6],
  ["Buffalo milk", "", "Dairy", "500 ml", 2.0],
  ["Curd / dahi", "yogurt", "Dairy", "400 g cup", 1.1],
  ["Paneer", "", "Dairy", "200 g pack", 2.6],
  ["Butter", "makhan", "Dairy", "100 g pack", 1.2],
  ["Processed cheese slices", "", "Dairy", "200 g pack", 2.0],
  ["Chaas / buttermilk", "", "Dairy", "1 glass · 250 ml", 0.25],
  ["Sweet lassi", "", "Dairy", "1 glass · 300 ml", 0.85],
  ["Ice cream (frozen dessert)", "", "Dairy", "1 cup · 100 ml", 0.4],
  ["Kulfi", "", "Dairy", "1 stick", 0.45],
  // Sweets
  ["Gulab jamun", "", "Sweets", "2 pieces", 0.4],
  ["Rasgulla", "", "Sweets", "2 pieces", 0.35],
  ["Jalebi", "", "Sweets", "100 g", 0.35],
  ["Kaju katli", "", "Sweets", "4 pieces · 50 g", 0.25],
  ["Besan ladoo", "", "Sweets", "2 pieces", 0.35],
  ["Motichoor ladoo", "", "Sweets", "2 pieces", 0.4],
  ["Gajar ka halwa", "", "Sweets", "1 bowl · 150 g", 0.7],
  ["Kheer", "payasam", "Sweets", "1 bowl · 150 g", 0.65],
  ["Rasmalai", "", "Sweets", "2 pieces", 0.7],
  ["Mysore pak", "", "Sweets", "2 pieces", 0.55],
  ["Sandesh", "", "Sweets", "2 pieces", 0.4],
  ["Peda", "", "Sweets", "2 pieces", 0.4],
  // Packaged snacks
  ["Glucose biscuits", "Parle-G style", "Packaged snacks", "1 pack · 80 g", 0.2],
  ["Cream biscuits", "", "Packaged snacks", "1 pack · 100 g", 0.35],
  ["Marie biscuits", "", "Packaged snacks", "1 pack · 100 g", 0.25],
  ["Instant noodles", "Maggi style", "Packaged snacks", "1 pack · 70 g", 0.3],
  ["Potato chips", "wafers", "Packaged snacks", "1 pack · 50 g", 0.13],
  ["Masala corn puffs", "Kurkure style", "Packaged snacks", "1 pack · 90 g", 0.22],
  ["Aloo bhujia", "namkeen", "Packaged snacks", "200 g pack", 0.55],
  ["Mixture namkeen", "", "Packaged snacks", "200 g pack", 0.6],
  ["Khakhra", "", "Packaged snacks", "200 g pack", 0.4],
  ["Chakli / murukku", "", "Packaged snacks", "200 g pack", 0.6],
  ["Roasted chana", "", "Packaged snacks", "200 g pack", 0.3],
  ["Peanut chikki", "", "Packaged snacks", "100 g bar", 0.3],
  ["Milk chocolate bar", "", "Packaged snacks", "1 bar · 50 g", 0.45],
  ["White bread", "double roti", "Packaged snacks", "400 g loaf", 0.55],
  ["Rusk / toast", "", "Packaged snacks", "300 g pack", 0.5],
  ["Ready-to-eat dal makhani", "", "Packaged snacks", "300 g pouch", 1.4],
  ["Frozen paratha", "", "Packaged snacks", "5 pieces", 0.8],
  ["Pickle / achaar", "", "Packaged snacks", "300 g jar", 0.5],
  ["Papad", "", "Packaged snacks", "200 g pack", 0.35],
  // Drinks
  ["Masala chai with milk", "", "Drinks", "1 cup · 150 ml", 0.15],
  ["Filter coffee", "kaapi", "Drinks", "1 cup · 150 ml", 0.2],
  ["Cold coffee", "", "Drinks", "1 glass · 300 ml", 0.6],
  ["Nimbu pani", "shikanji", "Drinks", "1 glass", 0.05],
  ["Coconut water (tender)", "nariyal pani", "Drinks", "1 coconut", 0.1],
  ["Sugarcane juice", "ganne ka ras", "Drinks", "1 glass", 0.1],
  ["Packaged fruit drink", "mango drink", "Drinks", "600 ml bottle", 0.45],
  ["Cola soft drink", "", "Drinks", "750 ml bottle", 0.4],
  ["Packaged drinking water", "", "Drinks", "1 litre bottle", 0.16],
  ["Badam milk", "", "Drinks", "1 glass · 200 ml", 0.6],
  ["Energy drink", "", "Drinks", "250 ml can", 0.3],
  // Fruits & veg
  ["Banana", "kela", "Fruits & veg", "2 pieces", 0.1],
  ["Alphonso mango", "aam", "Fruits & veg", "1 piece", 0.15],
  ["Apple (Kashmir / Himachal)", "seb", "Fruits & veg", "1 piece", 0.08],
  ["Imported apple", "", "Fruits & veg", "1 piece", 0.25],
  ["Papaya", "", "Fruits & veg", "1 bowl", 0.08],
  ["Guava", "amrood", "Fruits & veg", "1 piece", 0.05],
  ["Grapes", "angoor", "Fruits & veg", "250 g", 0.2],
  ["Onion", "pyaz", "Fruits & veg", "1 kg", 0.35],
  ["Potato", "aloo", "Fruits & veg", "1 kg", 0.3],
  ["Tomato", "tamatar", "Fruits & veg", "1 kg", 0.6],
  ["Leafy greens", "palak, methi", "Fruits & veg", "250 g bunch", 0.1],
  ["Cauliflower", "gobi", "Fruits & veg", "1 head", 0.35],
  ["Avocado (imported)", "", "Fruits & veg", "1 piece", 0.5],
]

export const INDIA_FOODS: IndiaFood[] = RAW.map(([name, hindi, category, serving, kg]) => ({
  id: `in-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}`,
  name,
  hindi: hindi || undefined,
  category,
  serving,
  kg,
}))

const GENERIC = new Set(["masala", "curry", "cooked", "plain", "packaged", "drink", "pieces", "style", "mixed", "water", "flour", "refined", "whole", "cream", "sweet", "frozen", "ready"])

/** Find the closest Indian food for a product name, used when Open Food Facts has no footprint. */
export function matchIndiaFood(text: string): IndiaFood | undefined {
  const t = text.toLowerCase()
  return INDIA_FOODS.find((f) => {
    const tokens = `${f.name} ${f.hindi ?? ""}`
      .toLowerCase()
      .split(/[^a-z]+/)
      .filter((w) => w.length >= 5 && !GENERIC.has(w))
    return tokens.some((w) => t.includes(w))
  })
}

export function searchIndiaFoods(query: string, category: IndiaCategory | "All") {
  const q = query.trim().toLowerCase()
  return INDIA_FOODS.filter(
    (f) =>
      (category === "All" || f.category === category) &&
      (!q || f.name.toLowerCase().includes(q) || (f.hindi ?? "").toLowerCase().includes(q) || f.category.toLowerCase().includes(q)),
  )
}
