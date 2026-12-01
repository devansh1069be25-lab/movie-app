
import React, { useState } from "react";

const products = [
  { id: 1, name: "HP Laptop", category: "Laptop", price: 45000 },
  { id: 2, name: "Dell Laptop", category: "Laptop", price: 55000 },
  { id: 3, name: "Samsung Mobile", category: "Mobile", price: 25000 },
  { id: 4, name: "iPhone", category: "Mobile", price: 60000 },
  { id: 5, name: "Nike Shoes", category: "Shoes", price: 3000 },
  { id: 6, name: "Adidas Shoes", category: "Shoes", price: 5000 },
];

const App = () => {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [sort, setSort] = useState("default");

  const searchProduct = products
    .filter(
      (val) =>
        val.name.toLowerCase().includes(search.toLowerCase()) &&
        (filter === "All" || val.category === filter)
    )
    .sort((a, b) => {
      if (sort === "lowtohigh") {
        return a.price - b.price;
      }

      if (sort === "hightolow") {
        return b.price - a.price;
      }

      return 0;
    });
//     const searchProduct = searchProduct.sort((a,b)=>
//     if(sort == "Lowtohigh"){
// return a.price - b.price
//     }
//     if()
//   )

  return (
    <div>
      <h1>Search Product</h1>

      <input
        type="search"
        placeholder="Search product..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      >
        <option value="All">All Categories</option>
        <option value="Laptop">Laptop</option>
        <option value="Mobile">Mobile</option>
        <option value="Shoes">Shoes</option>
      </select>

      <select
        value={sort}
        onChange={(e) => setSort(e.target.value)}
      >
        <option value="default">Default Sorting</option>
        <option value="lowtohigh">Price: Low to High</option>
        <option value="hightolow">Price: High to Low</option>
      </select>

      {searchProduct.length === 0 ? (
        <p>No products found</p>
      ) : (
        searchProduct.map((val) => (
          <h3 key={val.id}>
            {val.name} -- ₹{val.price}
          </h3>
        ))
      )}
    </div>
  );
};

export default App;
