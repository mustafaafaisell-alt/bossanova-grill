"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { Flame, Leaf, Wheat, MilkOff } from "lucide-react";
import type { LucideIcon } from "lucide-react";

type DietaryTag = {
  label: string;
  icon: LucideIcon;
  variant: "default" | "secondary" | "outline" | "destructive";
};

type MenuItem = {
  name: string;
  description: string;
  price: string;
  dietary?: DietaryTag[];
  signature?: boolean;
  image?: string;
};

const dietaryTags: Record<string, DietaryTag> = {
  gf: { label: "GF", icon: Wheat, variant: "outline" },
  df: { label: "DF", icon: MilkOff, variant: "outline" },
  v: { label: "V", icon: Leaf, variant: "secondary" },
  signature: { label: "Signature", icon: Flame, variant: "destructive" },
};

type MenuCategory = {
  title: string;
  subtitle: string;
  items: MenuItem[];
};

const menuData: MenuCategory[] = [
  {
    title: "Fire-Grilled Meats",
    subtitle: "Carved tableside by our passadores",
    items: [
      {
        name: "Picanha",
        description: "Prime sirloin cap, sea salt, garlic – the king of Brazilian barbecue.",
        price: "CHF 59",
        dietary: [dietaryTags.signature, dietaryTags.gf],
        signature: true,
        image: "https://images.unsplash.com/photo-1558030006-450675393462?w=400&h=300&fit=crop",
      },
      {
        name: "Fraldinha",
        description: "Brazilian beef brisket, tender and juicy with chimichurri.",
        price: "CHF 49",
        dietary: [dietaryTags.gf],
        image: "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=400&h=300&fit=crop",
      },
      {
        name: "Cordeiro",
        description: "Lamb chops marinated in herbs, grilled over open flame.",
        price: "CHF 55",
        dietary: [dietaryTags.gf],
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=300&fit=crop",
      },
      {
        name: "Costela de Boi",
        description: "Slow-roasted beef ribs, fall-off-the-bone tender.",
        price: "CHF 45",
        dietary: [dietaryTags.gf],
        image: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=400&h=300&fit=crop",
      },
      {
        name: "Linguica",
        description: "Brazilian garlic sausage, smoky and perfectly spiced.",
        price: "CHF 29",
        dietary: [dietaryTags.gf],
        image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=400&h=300&fit=crop",
      },
      {
        name: "Chicken Hearts",
        description: "Traditional Brazilian favorite, chargrilled with coarse salt.",
        price: "CHF 25",
        dietary: [dietaryTags.gf],
        image: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=400&h=300&fit=crop",
      },
    ],
  },
  {
    title: "Hot Buffet & Sides",
    subtitle: "Authentic Brazilian accompaniments",
    items: [
      {
        name: "Feijoada",
        description: "Rich black bean and pork stew, a national treasure of Brazil.",
        price: "Included",
        dietary: [dietaryTags.gf, dietaryTags.df],
        image: "https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400&h=300&fit=crop",
      },
      {
        name: "Pão de Queijo",
        description: "Warm cheese bread rolls, gluten-free and irresistible.",
        price: "Included",
        dietary: [dietaryTags.gf],
        image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400&h=300&fit=crop",
      },
      {
        name: "Grilled Pineapple",
        description: "Cinnamon-glazed caramelized pineapple, our signature dessert pairing.",
        price: "Included",
        dietary: [dietaryTags.v, dietaryTags.gf, dietaryTags.df],
        image: "https://images.unsplash.com/photo-1550258987-190a2d41a8ba?w=400&h=300&fit=crop",
      },
      {
        name: "Farofa",
        description: "Toasted cassava flour with butter, garlic and herbs.",
        price: "Included",
        dietary: [dietaryTags.v, dietaryTags.gf, dietaryTags.df],
        image: "https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?w=400&h=300&fit=crop",
      },
    ],
  },
  {
    title: "Beverages",
    subtitle: "Curated selection from South America and beyond",
    items: [
      {
        name: "Caipirinha",
        description: "Brazil's national cocktail – cachaça, lime, sugar, ice.",
        price: "CHF 18",
        dietary: [dietaryTags.v, dietaryTags.gf, dietaryTags.df],
        image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=400&h=300&fit=crop",
      },
      {
        name: "Argentinian Malbec",
        description: "Full-bodied red from Mendoza, pairs perfectly with our meats.",
        price: "CHF 14",
        dietary: [dietaryTags.v, dietaryTags.gf, dietaryTags.df],
        image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=400&h=300&fit=crop",
      },
      {
        name: "Guaraná Antarctica",
        description: "Iconic Brazilian soda, sweet and refreshing.",
        price: "CHF 7",
        dietary: [dietaryTags.v, dietaryTags.gf],
      },
      {
        name: "Espresso",
        description: "Brazilian roast, rich and aromatic.",
        price: "CHF 5",
        dietary: [dietaryTags.v, dietaryTags.gf, dietaryTags.df],
      },
    ],
  },
];

const dietaryKeyLabels: Record<string, string> = {
  gf: "Gluten Free",
  df: "Dairy Free",
  v: "Vegan/Vegetarian",
  signature: "Signature Dish",
};

export function MenuSection() {
  const [activeFilter, setActiveFilter] = useState<string | null>(null);

  const filteredCategories = menuData.map((category) => ({
    ...category,
    items: activeFilter
      ? category.items.filter(
          (item) =>
            item.dietary?.some((d) => d.label.toLowerCase() === activeFilter)
        )
      : category.items,
  }));

  const hasResults = filteredCategories.some((c) => c.items.length > 0);

  return (
    <section id="menu" className="py-20 sm:py-24 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-amber-500 text-sm font-semibold tracking-wider uppercase">
            Our Menu
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-2">
            The Rodizio <span className="text-amber-500">Experience</span>
          </h2>
          <p className="text-gray-500 dark:text-gray-400 mt-3 max-w-lg mx-auto">
            Unlimited premium cuts, hot buffet, and authentic Brazilian sides
            — all for a fixed price of CHF 79 per person.
          </p>
        </motion.div>

        {/* Dietary Filters */}
        <motion.div
          className="flex flex-wrap justify-center gap-2 mb-12"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <Badge
            className={`cursor-pointer px-3 py-1.5 text-xs font-medium transition-all ${
              activeFilter === null
                ? "bg-amber-500/20 text-amber-400 border-amber-500/30"
                : "bg-white/5 dark:bg-white/5 text-gray-400 border-white/10 dark:border-white/10 hover:bg-white/10"
            }`}
            onClick={() => setActiveFilter(null)}
          >
            All Items
          </Badge>
          {Object.entries(dietaryKeyLabels).map(([key, label]) => (
            <Badge
              key={key}
              variant="outline"
              className={`cursor-pointer px-3 py-1.5 text-xs font-medium transition-all ${
                activeFilter === key
                  ? "bg-amber-500/20 text-amber-400 border-amber-500/30"
                  : "text-gray-400 border-white/10 dark:border-white/10 hover:bg-white/10 dark:hover:bg-white/10 hover:text-gray-300"
              }`}
              onClick={() =>
                setActiveFilter(activeFilter === key ? null : key)
              }
            >
              {label}
            </Badge>
          ))}
        </motion.div>

        {/* Menu Categories */}
        {!hasResults && (
          <div className="text-center py-12 text-gray-500 dark:text-gray-400">
            No items found for this filter. Try selecting a different category.
          </div>
        )}

        <div className="space-y-16">
          {filteredCategories.map((category, catIndex) =>
            category.items.length > 0 ? (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: catIndex * 0.1 }}
              >
                <div className="mb-8">
                  <h3 className="text-2xl font-bold inline-flex items-center gap-2">
                    {category.title}
                    <span className="w-12 h-0.5 bg-amber-500 rounded-full" />
                  </h3>
                  <p className="text-gray-500 dark:text-gray-500 text-sm mt-1">{category.subtitle}</p>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {category.items.map((item, itemIndex) => (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.3,
                        delay: itemIndex * 0.05,
                      }}
                      className="group relative bg-white/[0.03] dark:bg-white/[0.03] border border-white/[0.06] dark:border-white/[0.06] rounded-xl overflow-hidden hover:border-amber-500/20 hover:bg-white/[0.05] dark:hover:bg-white/[0.05] hover:shadow-xl hover:shadow-amber-500/5 hover:-translate-y-0.5 transition-all duration-300"
                    >
                      {/* Image */}
                      {item.image && (
                        <div className="relative h-40 overflow-hidden">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                            loading="lazy"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                          {item.signature && (
                            <div className="absolute top-3 left-3">
                              <Badge className="bg-amber-600 text-white border-amber-600 text-[10px] px-2 py-0.5 shadow-md">
                                <Flame className="size-3 mr-1" />
                                Signature
                              </Badge>
                            </div>
                          )}
                          <div className="absolute bottom-3 right-3">
                            <span className="bg-black/60 backdrop-blur-sm text-white text-sm font-bold px-3 py-1 rounded-full">
                              {item.price}
                            </span>
                          </div>
                        </div>
                      )}

                      {!item.image && (
                        <div className="flex items-center justify-between px-4 pt-4">
                          <div />
                          <span className="text-amber-500 font-bold text-sm">
                            {item.price}
                          </span>
                        </div>
                      )}

                      {/* Content */}
                      <div className="p-4">
                        <div className="flex items-start justify-between gap-2 mb-1.5">
                          <h4 className="font-semibold text-sm">
                            {item.name}
                          </h4>
                          {!item.image && (
                            <span className="text-amber-500 font-bold text-sm whitespace-nowrap">
                              {item.price}
                            </span>
                          )}
                        </div>
                        <p className="text-gray-500 dark:text-gray-400 text-xs leading-relaxed mb-3">
                          {item.description}
                        </p>
                        {/* Dietary Tags */}
                        {item.dietary && (
                          <div className="flex flex-wrap gap-1.5">
                            {item.dietary
                              .filter((d) => d.label !== "Signature")
                              .map((tag) => (
                                <div
                                  key={tag.label}
                                  className="inline-flex items-center gap-1 text-[10px] text-gray-500 dark:text-gray-500 bg-white/[0.04] dark:bg-white/[0.04] border border-white/[0.06] dark:border-white/[0.06] rounded px-1.5 py-0.5"
                                >
                                  <tag.icon className="size-2.5" />
                                  {tag.label}
                                </div>
                              ))}
                          </div>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ) : null
          )}
        </div>

        {/* Footer note */}
        <div className="mt-12 text-center">
          <p className="text-gray-500 dark:text-gray-500 text-sm">
            Rodizio fixed price: <span className="text-foreground font-semibold">CHF 79</span> per person
            &bull; Children under 12: <span className="text-foreground font-semibold">CHF 39</span>
          </p>
          <p className="text-gray-400 dark:text-gray-600 text-xs mt-2">
            Allergen information available upon request. Please inform your server of any dietary requirements.
          </p>
        </div>
      </div>
    </section>
  );
}
