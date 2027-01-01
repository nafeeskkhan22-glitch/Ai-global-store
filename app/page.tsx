

"use client";

import { useMemo, useState } from "react";

const products = [
  { id: 1, name: "Premium Smart Watch", category: "Electronics", price: 49, emoji: "⌚" },
  { id: 2, name: "Wireless Headphones", category: "Electronics", price: 35, emoji: "🎧" },
  { id: 3, name: "Luxury Handbag", category: "Fashion", price: 79, emoji: "👜" },
  { id: 4, name: "Modern Home Lamp", category: "Home", price: 42, emoji: "💡" },
  { id: 5, name: "Sports Shoes", category: "Fashion", price: 59, emoji: "👟" },
  { id: 6, name: "Coffee Maker", category: "Home", price: 65, emoji: "☕" }
];

export default function Home() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All products");

  const filtered = useMemo(() => products.filter((p) =>
    (category === "All products" || p.category === category) &&
    p.name.toLowerCase().includes(search.toLowerCase())
  ), [search, category]);

  return (
    <main>
      <header className="topbar">
        <a className="logo" href="#">AI <span>GLOBAL</span> STORE</a>
        <nav>
          <a href="#products">Products</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="seller" href="#contact">Become a Seller</a>
      </header>

      <section className="hero">
        <p className="eyebrow">A WORLD OF PRODUCTS · ONE MARKETPLACE</p>
        <h1>Discover More.<br /><span>Shop Worldwide.</span></h1>
        <p className="heroText">
          Explore products from different categories in one global marketplace.
        </p>
        <a className="goldButton" href="#products">Explore Products →</a>
      </section>

      <section className="catalog" id="products">
        <p className="eyebrow">OUR MARKETPLACE</p>
        <h2>Explore Products</h2>
        <input
          className="search"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="categories">
          {["All products", "Electronics", "Fashion", "Home"].map((c) => (
            <button
              key={c}
              className={category === c ? "active" : ""}
              onClick={() => setCategory(c)}
            >{c}</button>
          ))}
        </div>

        <div className="productGrid">
          {filtered.map((p) => (
            <article className="product" key={p.id}>
              <div className="productArt">{p.emoji}</div>
              <p className="productCategory">{p.category}</p>
              <h3>{p.name}</h3>
              <strong>${p.price.toFixed(2)}</strong>
              <a
                className="orderButton"
                href={`https://wa.me/923223191381?text=${encodeURIComponent(
                  `Hello AI Global Store, I want to order ${p.name}. Price: $${p.price}`
                )}`}
                target="_blank"
                rel="noreferrer"
              >Order on WhatsApp</a>
            </article>
          ))}
        </div>
        {filtered.length === 0 && <p>No products found.</p>}
      </section>

      <section className="about" id="about">
        <p className="eyebrow">OUR VISION</p>
        <h2>One Store. A World of Possibilities.</h2>
        <p>AI Global Store brings products and customers together through one worldwide marketplace.</p>
      </section>

      <footer id="contact">
        <h2>AI GLOBAL STORE</h2>
        <p>Worldwide Marketplace · All Products · USD</p>
        <a href="https://wa.me/923223191381">Contact us on WhatsApp</a>
        <p>© 2027 AI Global Store. All rights reserved.</p>
      </footer>
    </main>
  );
}
