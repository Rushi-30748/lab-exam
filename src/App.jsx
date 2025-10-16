
import { useState } from "react";
import "./App.css";

function App() {
  const products = [
    { name: "book", price: 100, category: "Stationery" },
    { name: "Pencil", price: 40, category: "Stationery" },
    { name: "desktop", price: 90000, category: "Electronics" },
    { name: "Bag", price: 700, category: "Bags" },
    { name: "Headset", price: 2000, category: "Electronics" },
    { name: "Pencil Case", price: 150, category: "Stationery" },
  ];

  const categories = ["All", "Stationery", "Bags", "Electronics"];
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  return (
    <div className="container">
      <h1> Product List</h1>

      <div className="filter">
        <label>Filter by Category: </label>
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      <div className="product-list">
        {filteredProducts.map((item, index) => (
          <div key={index} className="product-card">
            <h3>{item.name}</h3>
            <p>Category: {item.category}</p>
            <p>Price: ₹{item.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;