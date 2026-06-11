function Categories({
  selectedCategory,
  setSelectedCategory,
}) {
 const categories = [
  "All",
  "Vegetables",
  "Fruits",
  "Dairy",
  "Bakery",
  "Snacks",
  "Beverages",
  "Grocery",
  "Instant Food",
  "Cold Drinks",
  "Ice Cream",
  "Personal Care",
  "Kerala Special"
];

  return (
    <div className="categories">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() =>
            setSelectedCategory(category)
          }
        >
          {category}
        </button>
      ))}
    </div>
  );
}

export default Categories;