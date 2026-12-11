
const products = [
  { name: "Luxury Collection", category: "Fashion", price: 49, icon: "⌚" },
  { name: "Premium Accessories", category: "Accessories", price: 35, icon: "✦" },
  { name: "Home Essentials", category: "Home", price: 29, icon: "⌂" },
  { name: "Global Electronics", category: "Electronics", price: 99, icon: "◈" }
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#07152e] text-white">
      <header className="flex items-center justify-between border-b border-yellow-500/30 px-6 py-5">
        <h1 className="text-xl font-bold text-[#e8c56b]">
          AI GLOBAL STORE
        </h1>
        <a href="#products" className="text-sm">
          Shop Now
        </a>
      </header>

      <section className="px-6 py-24 text-center">
        <p className="mb-4 text-sm tracking-[5px] text-[#e8c56b]">
          WELCOME TO OUR WORLDWIDE STORE
        </p>
        <h2 className="text-4xl font-bold md:text-6xl">
          Your World. Your Store.
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-gray-300">
          Discover premium products from around the world.
        </p>
        <a href="#products"
          className="mt-8 inline-block rounded-lg bg-[#e8c56b] px-8 py-3 font-bold text-[#07152e]">
          Explore Products
        </a>
      </section>

      <section id="products" className="px-6 py-12">
        <h2 className="mb-8 text-center text-3xl font-bold text-[#e8c56b]">
          All Products
        </h2>
        <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <article key={product.name}
              className="rounded-xl border border-yellow-500/30 bg-[#102647] p-6 text-center">
              <div className="py-6 text-5xl text-[#e8c56b]">
                {product.icon}
              </div>
              <h3 className="text-lg font-bold">{product.name}</h3>
              <p className="mt-2 text-sm text-gray-400">
                {product.category}
              </p>
              <p className="mt-4 text-xl font-bold text-[#e8c56b]">
                ${product.price}
              </p>
            </article>
          ))}
        </div>
      </section>

      <footer className="border-t border-yellow-500/30 px-6 py-8 text-center text-gray-400">
        © 2026 AI Global Store. All rights reserved.
      </footer>
    </main>
  );
}
