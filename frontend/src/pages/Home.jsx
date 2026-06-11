import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Categories from "../components/Categories";
import ProductCard from "../components/ProductCard";
import Footer from "../components/Footer";

function Home({ cart, setCart }) {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState("All");

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then((response) => response.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error(error);
        setLoading(false);
      });
  }, []);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  if (loading) {
    return (
      <h1
        style={{
          textAlign: "center",
          marginTop: "100px",
        }}
      >
        Loading Products...
      </h1>
    );
  }

  return (
    <>
      <Navbar cartCount={cart.length} />

      <Hero />

      <div
        style={{
          margin: "20px",
          background: "#dcfce7",
          padding: "20px",
          borderRadius: "15px",
          textAlign: "center",
          fontWeight: "bold",
        }}
      >
        🎉 Flat 20% OFF On Fruits
      </div>

      <Categories
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />

      <div style={{ padding: "20px" }}>
        <input
          type="text"
          placeholder="Search groceries..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "12px",
            border: "1px solid #ddd",
          }}
        />
      </div>

      <h2 className="section-title">
        Popular Products
      </h2>

      <div className="products-grid">
        {products
          .filter((product) => {
            const searchMatch =
              product.name
                .toLowerCase()
                .includes(
                  search.toLowerCase()
                );

            const categoryMatch =
              selectedCategory === "All" ||
              product.category ===
                selectedCategory;

            return (
              searchMatch &&
              categoryMatch
            );
          })
          .map((product) => (
            <ProductCard
              key={product._id || product.id}
              product={product}
              addToCart={addToCart}
            />
          ))}
      </div>

      <Footer />
    </>
  );
}

export default Home;