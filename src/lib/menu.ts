export const MENU_CATEGORIES = [
  { id: "cookies", label: "Cookies", note: "Chunky, loaded and dangerously easy to love." },
  { id: "brownies", label: "Brownies", note: "Fudgy little squares of happiness." },
  { id: "savoury", label: "Savoury", note: "Cheesy, buttery and fresh from the oven." },
  { id: "sips", label: "Sips", note: "Coffee, frappes and something sparkling." },
  { id: "cakes", label: "Cakes", note: "For slices, celebrations and just because." },
  { id: "boxes", label: "Gift boxes", note: "Concept assortments, tied up with a bow." },
] as const;

export type CategoryId = (typeof MENU_CATEGORIES)[number]["id"];

/** Window event that asks the menu to switch tabs; `detail` is a CategoryId. */
export const MENU_CATEGORY_EVENT = "cookiora:menu-category";

export type MenuItem = {
  id: string;
  name: string;
  price: number;
  category: CategoryId;
  group?: string;
  description?: string;
  concept?: boolean;
};

export const MENU_ITEMS: MenuItem[] = [
  { id: "og-cookie", name: "OG Cookie", price: 250, category: "cookies" },
  { id: "double-chocolate-chip", name: "Double Chocolate Chip", price: 280, category: "cookies" },
  { id: "red-velvet-cookies", name: "Red Velvet Cookies", price: 280, category: "cookies" },
  { id: "brookies", name: "Brookies", price: 320, category: "cookies" },
  { id: "duo", name: "Duo", price: 320, category: "cookies" },
  { id: "hazelnut-lava", name: "Hazelnut Lava", price: 490, category: "cookies" },
  { id: "pistachio-royale", name: "Pistachio Royale", price: 490, category: "cookies" },
  { id: "lotus-luxe", name: "Lotus Luxe", price: 490, category: "cookies" },
  { id: "velvet-blanc", name: "Velvet Blanc", price: 490, category: "cookies" },
  { id: "mini-cookie-dipper", name: "Mini Cookie Dipper", price: 990, category: "cookies", description: "20 mini cookies with a dip" },

  { id: "classic-brownie", name: "Classic Brownie", price: 200, category: "brownies" },
  { id: "ganache-brownie", name: "Ganache Brownie", price: 250, category: "brownies" },
  { id: "pistachio-brownie", name: "Pistachio Brownie", price: 290, category: "brownies" },
  { id: "nutella-brownie", name: "Nutella Brownie", price: 290, category: "brownies" },
  { id: "nutty-brownie", name: "Nutty Brownie", price: 290, category: "brownies" },
  { id: "almond-brownie", name: "Almond Brownie", price: 290, category: "brownies" },
  { id: "strawberry-brownie", name: "Strawberry Brownie", price: 290, category: "brownies" },

  { id: "garlic-cheese-bomb", name: "Garlic Cheese Bomb", price: 350, category: "savoury" },
  { id: "cheesy-chicken-pizza", name: "Cheesy Chicken Pizza", price: 350, category: "savoury" },
  { id: "korean-cheese-rolls", name: "Korean Cheese Rolls", price: 350, category: "savoury" },
  { id: "cheesy-chicken-pull", name: "Cheesy Chicken Pull", price: 350, category: "savoury" },
  { id: "butter-sausage-roll", name: "Butter Sausage Roll", price: 350, category: "savoury" },
  { id: "bread-boat", name: "Bread Boat", price: 300, category: "savoury" },

  { id: "iced-coffee", name: "Iced Coffee", price: 450, category: "sips", group: "Cold" },
  { id: "iced-americano", name: "Iced Americano", price: 550, category: "sips", group: "Cold" },
  { id: "iced-latte", name: "Iced Latte", price: 600, category: "sips", group: "Cold" },
  { id: "cold-chocolate", name: "Cold Chocolate", price: 650, category: "sips", group: "Cold" },
  { id: "espresso", name: "Espresso", price: 490, category: "sips", group: "Hot" },
  { id: "americano", name: "Americano", price: 550, category: "sips", group: "Hot" },
  { id: "hot-chocolate", name: "Hot Chocolate", price: 590, category: "sips", group: "Hot" },
  { id: "cappuccino", name: "Cappuccino", price: 590, category: "sips", group: "Hot" },
  { id: "brownie-frappe", name: "Brownie Frappe", price: 890, category: "sips", group: "Frappe" },
  { id: "og-cookie-frappe", name: "OG Cookie Frappe", price: 890, category: "sips", group: "Frappe" },
  { id: "double-chocolate-frappe", name: "Double Chocolate Frappe", price: 890, category: "sips", group: "Frappe" },
  { id: "red-velvet-frappe", name: "Red Velvet Frappe", price: 890, category: "sips", group: "Frappe" },
  { id: "nutella-frappe", name: "Nutella Frappe", price: 1190, category: "sips", group: "Frappe" },
  { id: "passion-mojito", name: "Passion Mojito", price: 500, category: "sips", group: "Mojito" },
  { id: "strawberry-mojito", name: "Strawberry Mojito", price: 500, category: "sips", group: "Mojito" },
  { id: "blue-curacao-mojito", name: "Blue Curaçao Mojito", price: 500, category: "sips", group: "Mojito" },
  { id: "cloudy-lemonade", name: "Cloudy Lemonade", price: 500, category: "sips", group: "Mojito" },

  { id: "og-chocolate-ganache-cake", name: "OG Chocolate Ganache Cake", price: 790, category: "cakes" },
  { id: "tres-leches", name: "Tres Leches", price: 690, category: "cakes" },

  { id: "little-bow-box", name: "The Little Bow Box", price: 1450, category: "boxes", description: "6 assorted classic and ganache brownies", concept: true },
  { id: "brownie-celebration-box", name: "Brownie Celebration Box", price: 4400, category: "boxes", description: "16 assorted brownies with all the favourites", concept: true },
  { id: "savoury-social-box", name: "Savoury Social Box", price: 3900, category: "boxes", description: "12 mixed savoury pastries for sharing", concept: true },
];

export function formatPrice(value: number) {
  return `Rs. ${value.toLocaleString("en-US")}`;
}
