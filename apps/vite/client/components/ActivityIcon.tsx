import {
  Apple, Beef, Bike, Bus, CakeSlice, Car, Coffee, CookingPot, Croissant, Drumstick, EggFried, Flame, Leaf, Milk, Package, Plane,
  Popcorn, Recycle, Salad, ScanBarcode, Shirt, ShowerHead, Smartphone, Soup, TrainFront, Wheat, Zap, type LucideIcon,
} from "lucide-react"
import { ACTIVITY_MAP } from "../lib/carbon"

const ICONS: Record<string, LucideIcon> = {
  car: Car,
  bus: Bus,
  train: TrainFront,
  bike: Bike,
  flight: Plane,
  beef: Beef,
  chicken: Drumstick,
  veggie: Salad,
  vegan: Leaf,
  electricity: Zap,
  heating: Flame,
  shower: ShowerHead,
  clothing: Shirt,
  gadget: Smartphone,
  secondhand: Recycle,
  parcel: Package,
}

const GROUP_ICONS: Record<string, LucideIcon> = {
  "Staples & grains": Wheat,
  "Dals & curries": Soup,
  Breads: Croissant,
  "Rice dishes": CookingPot,
  Breakfast: EggFried,
  "Street food": Popcorn,
  "Non-veg": Drumstick,
  Dairy: Milk,
  Sweets: CakeSlice,
  "Packaged snacks": Package,
  Drinks: Coffee,
  "Fruits & veg": Apple,
}

export function ActivityIcon({ id, className }: { id: string; className?: string }) {
  const group = ACTIVITY_MAP[id]?.group
  const Icon = ICONS[id] ?? (group ? GROUP_ICONS[group] : undefined) ?? (id.startsWith("p-") || id.startsWith("scan") ? ScanBarcode : Leaf)
  return <Icon className={className} strokeWidth={2.4} />
}
