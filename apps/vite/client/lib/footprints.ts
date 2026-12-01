/**
 * Footprint library for any everyday product — used by AI photo detection and by
 * barcode lookups outside food. Values are rough cradle-to-shelf averages (kg CO₂e per item)
 * compiled from public lifecycle studies. Order matters: the first match wins.
 */

export type ProductKind = "Food" | "Drinks" | "Electronics" | "Clothing" | "Home" | "Beauty" | "Transport" | "Toys & leisure" | "Packaging" | "General"

export type Footprint = { name: string; kg: number; kind: ProductKind; unit: string; tip?: string }

type Row = [RegExp, string, number, ProductKind, string, string?]

const ROWS: Row[] = [
  // Electronics
  [/laptop|notebook|macbook/, "Laptop", 250, "Electronics", "per device", "A refurbished laptop cuts this by about 80%."],
  [/cellular|cell phone|smartphone|iphone|mobile phone|galaxy/, "Smartphone", 70, "Electronics", "per device", "Keeping a phone one extra year saves around 20 kg."],
  [/tablet|ipad/, "Tablet", 100, "Electronics", "per device"],
  [/television|\btv\b|monitor|\bscreen/, "TV / monitor", 350, "Electronics", "per device", "Most of a screen's footprint comes from making it."],
  [/desktop computer|desktop pc/, "Desktop computer", 400, "Electronics", "per device"],
  [/computer keyboard|keyboard|typewriter/, "Keyboard", 20, "Electronics", "per item"],
  [/mouse/, "Computer mouse", 8, "Electronics", "per item"],
  [/headphone|earphone|earbud|headset/, "Headphones", 12, "Electronics", "per item"],
  [/ipod|speaker|loudspeaker/, "Speaker", 25, "Electronics", "per item"],
  [/watch|smartwatch/, "Watch", 10, "Electronics", "per item"],
  [/remote control|joystick|game controller/, "Remote / controller", 6, "Electronics", "per item"],
  [/camera|reflex|polaroid/, "Camera", 60, "Electronics", "per device"],
  [/printer|photocopier/, "Printer", 90, "Electronics", "per device"],
  [/hard disc|hard drive|ssd|usb/, "Storage drive", 15, "Electronics", "per item"],
  [/charger|power bank|battery/, "Charger / battery", 5, "Electronics", "per item"],
  [/microwave/, "Microwave", 110, "Home", "per appliance"],
  [/refrigerator|fridge/, "Refrigerator", 350, "Home", "per appliance"],
  [/washer|washing machine|dishwasher/, "Washing machine", 280, "Home", "per appliance"],
  [/toaster|waffle iron|iron\b|hair dryer|hand blower/, "Small appliance", 20, "Home", "per appliance"],
  [/vacuum/, "Vacuum cleaner", 60, "Home", "per appliance"],
  [/fan\b|electric fan|space heater|air condition/, "Fan / heater", 45, "Home", "per appliance"],
  [/espresso maker|coffeemaker|coffee maker/, "Coffee maker", 35, "Home", "per appliance"],
  // Clothing
  [/jean|denim/, "Denim jeans", 33, "Clothing", "per item", "Secondhand jeans skip almost all of this."],
  [/jersey|t-shirt|tee shirt|\btee\b|\bshirt/, "T-shirt", 7, "Clothing", "per item"],
  [/sweatshirt|hoodie|cardigan|sweater|jumper/, "Sweater", 18, "Clothing", "per item"],
  [/jacket|trench coat|fur coat|coat|parka|kimono/, "Jacket", 30, "Clothing", "per item"],
  [/dress|gown|saree|sari|kurta|abaya/, "Dress", 20, "Clothing", "per item"],
  [/running shoe|sneaker|trainer|shoe|boot|loafer|clog|sandal|slipper/, "Shoes", 14, "Clothing", "per pair"],
  [/sock|stocking/, "Socks", 2, "Clothing", "per pair"],
  [/backpack|\bbag\b|handbag|purse|wallet|suitcase/, "Bag", 12, "Clothing", "per item"],
  [/sunglass|spectacles|glasses/, "Glasses", 5, "Clothing", "per item"],
  [/\bcap\b|\bhat\b|cowboy hat|sombrero|bonnet|helmet/, "Hat / cap", 4, "Clothing", "per item"],
  [/wool|scarf|stole|tie\b|bow tie/, "Scarf / accessory", 6, "Clothing", "per item"],
  // Beauty
  [/lipstick|lip balm|makeup|mascara|face powder/, "Makeup", 1, "Beauty", "per item"],
  [/lotion|face cream|skin cream|moisturi|sunscreen/, "Skin cream", 1.2, "Beauty", "per bottle"],
  [/shampoo|conditioner|soap|body wash|shower gel/, "Shampoo / soap", 0.8, "Beauty", "per bottle"],
  [/perfume|cologne|deodorant/, "Perfume / deo", 1.5, "Beauty", "per bottle"],
  [/toothbrush|toothpaste/, "Toothbrush / paste", 0.4, "Beauty", "per item"],
  // Home
  [/sofa|studio couch|couch/, "Sofa", 90, "Home", "per item"],
  [/chair|rocking chair|folding chair|throne/, "Chair", 40, "Home", "per item"],
  [/\btable\b|desk|dining table/, "Table / desk", 55, "Home", "per item"],
  [/bed|quilt|mattress/, "Bed / mattress", 120, "Home", "per item"],
  [/lamp|lampshade|candle/, "Lamp", 20, "Home", "per item"],
  [/pillow|cushion|blanket|towel/, "Textile", 6, "Home", "per item"],
  [/flowerpot|pot plant|houseplant|daisy|flower/, "Plant", 1, "Home", "per item"],
  [/\bpot\b|frying pan|wok|caldron|dutch oven|saucepan|pressure cooker/, "Cookware", 12, "Home", "per item"],
  [/plate|bowl|cup|mug|teapot|pitcher|vase/, "Crockery", 1, "Home", "per item"],
  [/spoon|spatula|ladle|knife|cleaver/, "Utensil", 0.5, "Home", "per item"],
  [/book|notebook paper|binder|envelope|comic/, "Book / paper", 1.5, "Toys & leisure", "per item"],
  [/pen\b|ballpoint|pencil|fountain pen|crayon/, "Pen / pencil", 0.1, "Toys & leisure", "per item"],
  [/teddy|toy|doll|puzzle|lego|balloon/, "Toy", 5, "Toys & leisure", "per item"],
  [/ball\b|racket|tennis|soccer|football|basketball|cricket|dumbbell/, "Sports gear", 4, "Toys & leisure", "per item"],
  [/guitar|violin|piano|drum|flute|harmonica/, "Instrument", 30, "Toys & leisure", "per item"],
  // Transport
  [/bicycle|mountain bike|bike/, "Bicycle", 100, "Transport", "per vehicle", "Over its life, a bike repays this in a few months of car-free trips."],
  [/scooter|moped|motor scooter|motorcycle/, "Scooter / motorbike", 1500, "Transport", "per vehicle"],
  [/sports car|convertible|cab|minivan|jeep|limousine|car\b|pickup|station wagon|racer/, "Car", 7000, "Transport", "per vehicle (manufacturing)"],
  // Packaging & bottles
  [/water bottle|water jug|plastic bottle|pop bottle|soda/, "Plastic bottle", 0.3, "Packaging", "per bottle", "A refill bottle pays back after about 20 uses."],
  [/wine bottle|beer bottle|beer glass|red wine|goblet/, "Glass bottle drink", 1.2, "Drinks", "per bottle"],
  [/can\b|tin can|beer can/, "Canned drink", 0.35, "Drinks", "per can"],
  [/plastic bag|shopping bag/, "Plastic bag", 0.05, "Packaging", "per bag"],
  [/carton|box|crate|packet/, "Cardboard box", 0.4, "Packaging", "per box"],
  // Food & drink
  [/cheeseburger|hamburger|burger/, "Burger", 3.5, "Food", "per item", "A veggie burger is about 80% lighter."],
  [/hotdog|hot dog|sausage/, "Hot dog", 1.6, "Food", "per item"],
  [/pizza/, "Pizza", 2.5, "Food", "per pizza"],
  [/steak|beef|meat loaf/, "Beef dish", 7, "Food", "per serving"],
  [/chicken|drumstick/, "Chicken dish", 1.8, "Food", "per serving"],
  [/fish|salmon|tuna|lobster|crab|shrimp|prawn/, "Seafood", 2.5, "Food", "per serving"],
  [/cheese/, "Cheese", 2.4, "Food", "per 200 g"],
  [/ice cream|ice lolly|gelato/, "Ice cream", 0.4, "Food", "per cup"],
  [/chocolate|candy|confectionery/, "Chocolate", 0.9, "Food", "per bar"],
  [/espresso|coffee|cappuccino|latte/, "Coffee", 0.3, "Drinks", "per cup"],
  [/milk|yogurt|curd/, "Dairy", 1.4, "Food", "per 500 ml"],
  [/bagel|pretzel|bread|loaf|baguette|croissant|french loaf/, "Bread", 0.6, "Food", "per loaf"],
  [/cake|trifle|cookie|biscuit|muffin|dessert/, "Baked sweet", 0.8, "Food", "per item"],
  [/egg\b|eggs/, "Eggs", 1.4, "Food", "per 6 eggs"],
  [/rice|noodle|pasta|carbonara|spaghetti|ramen/, "Rice / noodles", 0.6, "Food", "per serving"],
  [/banana|orange|lemon|apple|pineapple|strawberry|fig|pomegranate|jackfruit|custard apple|mango|grape/, "Fruit", 0.2, "Food", "per item"],
  [/broccoli|cauliflower|cabbage|zucchini|cucumber|mushroom|bell pepper|artichoke|squash|corn|potato|tomato|carrot/, "Vegetables", 0.3, "Food", "per item"],
  [/soup|consomme|hot pot|stew|curry/, "Soup / curry", 0.6, "Food", "per bowl"],
  [/salad|guacamole/, "Salad", 0.4, "Food", "per bowl"],
  [/juice|smoothie|tea\b/, "Juice / tea", 0.3, "Drinks", "per glass"],
]

const FOOTPRINTS = ROWS.map(([match, name, kg, kind, unit, tip]) => ({ match, footprint: { name, kg, kind, unit, tip } }))

export function footprintFor(text: string): Footprint | undefined {
  const t = text.toLowerCase()
  return FOOTPRINTS.find((f) => f.match.test(t))?.footprint
}

export const GENERIC_FOOTPRINT: Footprint = { name: "General product", kg: 5, kind: "General", unit: "per item" }

export function prettyLabel(label: string) {
  const first = label.split(",")[0].trim()
  return first.charAt(0).toUpperCase() + first.slice(1)
}
