import { useContext, useState } from "react";
import { SettingsContext } from "../context/SettingsContext";
import { useProducts } from "../hooks/useProducts";

import ProductCard from "./ProductCard";
import Skeleton from "./Skeleton";

function ProductList() {
  const { data, isLoading, isError } = useProducts();
  const { state } = useContext(SettingsContext);

  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("");

  if (isLoading)
    return (
      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "20px",
          padding: "30px",
        }}
      >
        {[...Array(6)].map((_, i) => (
          <Skeleton key={i} />
        ))}
      </div>
    );

  if (isError) return <h2>Error loading products</h2>;

  let products = data;

  // CATEGORY FILTER
  if (state.selectedCategory !== "all") {
    products = products.filter(
      (p) => p.category === state.selectedCategory
    );
  }

  // SEARCH FILTER
  products = products.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  // SORT
  if (sort === "low") {
    products = [...products].sort((a, b) => a.price - b.price);
  }
  if (sort === "high") {
    products = [...products].sort((a, b) => b.price - a.price);
  }

  return (
    <div>
      {/* SEARCH + SORT */}
      <div style={{ padding: "20px" }}>
        <input
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ padding: "10px", marginRight: "10px" }}
        />

        <select
          onChange={(e) => setSort(e.target.value)}
          style={{ padding: "10px" }}
        >
          <option value="">Default</option>
          <option value="low">Price Low → High</option>
          <option value="high">Price High → Low</option>
        </select>
      </div>

      {/* PRODUCTS GRID */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: state.gridView
            ? "repeat(auto-fit, minmax(250px, 1fr))"
            : "1fr",
          gap: "20px",
          padding: "30px",
          background: state.darkMode ? "#000" : "#f5f5f5",
          minHeight: "100vh",
        }}
      >
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default ProductList;