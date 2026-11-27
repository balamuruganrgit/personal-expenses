// One list used by the form, the item and the chart
export const categories = [
  { name: "Food", emoji: "🍔", color: "#f97316" },
  { name: "Travel", emoji: "🚌", color: "#3b82f6" },
  { name: "Shopping", emoji: "🛍️", color: "#ec4899" },
  { name: "Bills", emoji: "💡", color: "#eab308" },
  { name: "Other", emoji: "📦", color: "#8b5cf6" },
];

// Find a category by name (old expenses without a category become "Other")
export const getCategory = (name) => {
  const found = categories.find((category) => category.name === name);
  return found || categories[categories.length - 1];
};