/**
 * app/api/menu/items/route.js
 *
 * GET /api/menu/items
 *
 * Returns the full menu catalogue for the staff dashboard UI and any
 * client-side rendering. Responses are cached for 60 seconds.
 *
 * Falls back to static seed data when OrientDB is unavailable.
 *
 * Query params:
 *   ?category=<name>   filter by category (Starters, Mains, Desserts, Drinks)
 *   ?available=true    filter to in-stock items only
 */

import { NextResponse }        from "next/server";
import { getAllItems }          from "../../../../lib/menuResolver.js";

export const dynamic = "force-dynamic";

// ── Static fallback (used when OrientDB is unreachable) ───────────────────────
let _mid = 1;
const mk = (name, price, category, description, available = true) => ({
  id: _mid++, name, price, category, description, available, imageUrl: null,
});
const STATIC_ITEMS = [
  mk("Truffle Fries",          8.50,  "Starters", "Crispy fries with black truffle oil & parmesan"),
  mk("Soup of the Day",        7.00,  "Starters", "Ask your server for today's selection"),
  mk("Bruschetta",             9.00,  "Starters", "Toasted sourdough, heirloom tomato, basil"),
  mk("Calamari Fritti",       12.00,  "Starters", "Lightly battered squid, aioli dipping sauce"),
  mk("Pan-Seared Salmon",     26.00,  "Mains",    "Atlantic salmon, lemon beurre blanc, asparagus"),
  mk("8 oz Sirloin Steak",    34.00,  "Mains",    "USDA Choice, peppercorn sauce, frites"),
  mk("Mushroom Risotto",      22.00,  "Mains",    "Arborio rice, wild mushrooms, truffle, parmesan"),
  mk("Brick Chicken",         24.00,  "Mains",    "Half bird, lemon herb jus, roasted potatoes"),
  mk("Veggie Burger",         19.00,  "Mains",    "Beetroot & lentil patty, avocado, brioche bun"),
  mk("Crème Brûlée",           9.00,  "Desserts", "Classic vanilla, caramelised sugar crust"),
  mk("Chocolate Lava Cake",   11.00,  "Desserts", "Warm dark chocolate, vanilla bean ice cream"),
  mk("Tiramisu",              10.00,  "Desserts", "Espresso-soaked ladyfingers, mascarpone cream"),
  mk("Still Water 500ml",      3.00,  "Drinks",   "Still mineral water"),
  mk("Lemonade",               5.00,  "Drinks",   "Freshly squeezed, house recipe"),
  mk("House Red Wine (glass)", 9.00,  "Drinks",   "Malbec, Mendoza, Argentina"),
  mk("House White Wine (gl)",  9.00,  "Drinks",   "Sauvignon Blanc, Marlborough, NZ"),
  mk("Espresso",               3.50,  "Drinks",   "Double shot, single origin"),
];

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const category  = searchParams.get("category");
  const available = searchParams.get("available");

  let rawItems;
  let source = "db";

  try {
    rawItems = await getAllItems();
  } catch {
    // OrientDB unavailable — serve static demo data
    rawItems = STATIC_ITEMS;
    source = "static";
  }

  let items = rawItems.map(item => ({
    id:          item.id,
    name:        item.name,
    description: item.description ?? null,
    price:       parseFloat(item.price) || 0,
    category:    item.category ?? "Other",
    available:   item.available !== false,
    imageUrl:    item.imageUrl ?? null,
  }));

  if (category) {
    items = items.filter(i => i.category.toLowerCase() === category.toLowerCase());
  }

  if (available === "true") {
    items = items.filter(i => i.available);
  }

  const grouped = items.reduce((acc, item) => {
    const cat = item.category;
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(item);
    return acc;
  }, {});

  return NextResponse.json(
    { items, grouped, total: items.length, source },
    {
      status:  200,
      headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=120" },
    }
  );
}

