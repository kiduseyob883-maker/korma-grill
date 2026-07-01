import { IMG } from "./site";

export interface MenuItem {
  name: string;
  description: string;
  price: string;
  image?: string;
  tag?: "Chef's Pick" | "Signature" | "Spicy" | "New";
}

export interface MenuCategory {
  id: string;
  name: string;
  blurb: string;
  items: MenuItem[];
}

export const MENU: MenuCategory[] = [
  {
    id: "starters",
    name: "Starters",
    blurb: "Small plates to wake the appetite.",
    items: [
      { name: "Charred Bruschetta Trio", description: "Wood-fired bread, heirloom tomato, whipped feta, olive tapenade.", price: "ETB 320", image: IMG.starters },
      { name: "Smoky Chicken Wings", description: "Slow-smoked, tossed in honey-berbere glaze, cool herb dip.", price: "ETB 380", tag: "Spicy" },
      { name: "Grilled Halloumi & Peach", description: "Salt-brined halloumi, charred peach, aged balsamic, mint.", price: "ETB 340" },
      { name: "Beef Carpaccio", description: "Hand-sliced tenderloin, capers, shaved parmesan, lemon oil.", price: "ETB 420" },
    ],
  },
  {
    id: "bbq",
    name: "BBQ & Grill",
    blurb: "The heart of Korma — low, slow, and fire-kissed.",
    items: [
      { name: "Korma Signature Ribs", description: "18-hour smoked beef ribs, house BBQ, buttermilk mash, char veg.", price: "ETB 1,650", image: IMG.ribs, tag: "Signature" },
      { name: "Mixed Grill Platter (for 2)", description: "Ribs, chicken, kebab, sausage, tossed corn, chimichurri.", price: "ETB 2,400", tag: "Chef's Pick" },
      { name: "Smoked Brisket", description: "12-hour hickory smoked, pickled onions, sourdough toast.", price: "ETB 1,280" },
      { name: "Charcoal Kebab Skewers", description: "Marinated tenderloin, peppers, onions, garlic-yogurt.", price: "ETB 780" },
    ],
  },
  {
    id: "chicken",
    name: "Chicken",
    blurb: "Butter-soft, fire-roasted, always juicy.",
    items: [
      { name: "Half Roast Chicken", description: "Herb-brined, lemon and thyme, roasted potatoes.", price: "ETB 640", image: IMG.chicken },
      { name: "Peri-Peri Chicken", description: "Butterflied bird, chili-garlic marinade, rice or fries.", price: "ETB 680", tag: "Spicy" },
      { name: "Chicken Milanese", description: "Panko-crusted breast, lemon butter, arugula salad.", price: "ETB 560" },
      { name: "Chicken & Waffles", description: "Buttermilk fried thigh, cornbread waffle, maple butter.", price: "ETB 620" },
    ],
  },
  {
    id: "beef",
    name: "Beef",
    blurb: "The house craft. Aged, seared, rested with care.",
    items: [
      { name: "Ribeye 300g", description: "28-day aged, cast-iron seared, herb butter, roasted marrow.", price: "ETB 1,780", image: IMG.steak, tag: "Signature" },
      { name: "Tenderloin Medallions", description: "Peppercorn crust, red wine jus, truffle mash.", price: "ETB 1,540" },
      { name: "Slow-Braised Short Rib", description: "Six-hour braised, root vegetables, rosemary polenta.", price: "ETB 1,320" },
      { name: "Korma Steak Sandwich", description: "Shaved sirloin, caramelized onion, gruyère, ciabatta.", price: "ETB 780" },
    ],
  },
  {
    id: "lamb",
    name: "Lamb",
    blurb: "Rich and tender, dressed in smoke and herbs.",
    items: [
      { name: "Grilled Lamb Chops", description: "Rosemary and garlic marinade, minted pea puree.", price: "ETB 1,480", image: IMG.lamb, tag: "Chef's Pick" },
      { name: "Slow-Roasted Lamb Shank", description: "Braised in tomato and berbere, buttery couscous.", price: "ETB 1,180" },
      { name: "Lamb Kofta Skewers", description: "Hand-minced with cumin and coriander, tzatziki.", price: "ETB 860" },
      { name: "Lamb Rack (for 2)", description: "Herb crusted, roasted vegetables, red wine reduction.", price: "ETB 2,600" },
    ],
  },
  {
    id: "seafood",
    name: "Seafood",
    blurb: "Fresh from the coast, kissed by fire.",
    items: [
      { name: "Whole Grilled Sea Bass", description: "Lemon, capers, herb oil, roasted fennel.", price: "ETB 1,240", image: IMG.seafood, tag: "Signature" },
      { name: "Garlic Butter Prawns", description: "Jumbo prawns, chili, garlic, warm sourdough.", price: "ETB 980" },
      { name: "Blackened Salmon", description: "Cajun crust, citrus butter, wilted greens.", price: "ETB 1,080" },
      { name: "Calamari Fritti", description: "Crispy squid rings, lemon-aioli, harissa jam.", price: "ETB 620" },
    ],
  },
  {
    id: "burgers",
    name: "Burgers",
    blurb: "Hand-ground, flame-grilled, brioche-bunned.",
    items: [
      { name: "The Korma Classic", description: "Grass-fed patty, cheddar, house sauce, brioche, fries.", price: "ETB 620", image: IMG.burger, tag: "Chef's Pick" },
      { name: "Smoky BBQ Bacon", description: "Double patty, smoked bacon, crispy onions, BBQ glaze.", price: "ETB 780" },
      { name: "Truffle Mushroom", description: "Wild mushrooms, gruyère, truffle mayo, arugula.", price: "ETB 740" },
      { name: "Spicy Berbere Burger", description: "House-spiced patty, pepper jack, jalapeños.", price: "ETB 680", tag: "Spicy" },
    ],
  },
  {
    id: "rice",
    name: "Rice",
    blurb: "Warmly spiced grains to round the plate.",
    items: [
      { name: "Smoked Beef Rice Bowl", description: "Basmati, smoked beef, fried onions, house sauce.", price: "ETB 580", image: IMG.rice },
      { name: "Chicken Biryani", description: "Fragrant long-grain, saffron, spiced chicken, raita.", price: "ETB 540" },
      { name: "Vegetable Pilaf", description: "Seasonal vegetables, cumin, cashews, herbs.", price: "ETB 380" },
      { name: "Lamb Mandi", description: "Slow-cooked lamb over spiced rice, tomato relish.", price: "ETB 720" },
    ],
  },
  {
    id: "desserts",
    name: "Desserts",
    blurb: "Sweet endings, worth the wait.",
    items: [
      { name: "Molten Chocolate Lava", description: "Dark chocolate, vanilla bean ice cream, fresh berries.", price: "ETB 340", image: IMG.dessert, tag: "Chef's Pick" },
      { name: "Crème Brûlée", description: "Vanilla custard, torched sugar shell.", price: "ETB 280" },
      { name: "Baklava Trio", description: "Pistachio, walnut, honey syrup, cardamom cream.", price: "ETB 320" },
      { name: "Tiramisu", description: "Espresso-soaked ladyfingers, mascarpone, cocoa.", price: "ETB 300" },
    ],
  },
  {
    id: "juices",
    name: "Fresh Juices",
    blurb: "Cold-pressed, bright, and utterly fresh.",
    items: [
      { name: "Mango Sunrise", description: "Ripe mango, orange, ginger.", price: "ETB 160", image: IMG.juice },
      { name: "Avocado Velvet", description: "Avocado, milk, honey, cardamom.", price: "ETB 180" },
      { name: "Papaya-Pineapple", description: "Tropical blend with a squeeze of lime.", price: "ETB 160" },
      { name: "Green Detox", description: "Cucumber, apple, mint, lemon.", price: "ETB 170" },
    ],
  },
  {
    id: "soft",
    name: "Soft Drinks",
    blurb: "Chilled classics and house sodas.",
    items: [
      { name: "Sparkling Water", description: "500ml, chilled Italian sparkling.", price: "ETB 90" },
      { name: "Coca-Cola / Sprite / Fanta", description: "Classic 330ml bottle.", price: "ETB 60" },
      { name: "House Lemonade", description: "Fresh-squeezed lemon, mint, soda.", price: "ETB 140" },
      { name: "Ginger Fizz", description: "House ginger syrup, lime, sparkling water.", price: "ETB 150" },
    ],
  },
  {
    id: "hot",
    name: "Hot Beverages",
    blurb: "Ethiopian roots, freshly brewed.",
    items: [
      { name: "Ethiopian Macchiato", description: "Espresso, steamed milk foam.", price: "ETB 80" },
      { name: "Traditional Buna", description: "Roasted, ground, brewed in front of you.", price: "ETB 110", tag: "Signature" },
      { name: "Spiced Chai Latte", description: "Cardamom, clove, cinnamon, steamed milk.", price: "ETB 140" },
      { name: "Hot Chocolate", description: "Dark chocolate, cream, cocoa dust.", price: "ETB 160" },
    ],
  },
];