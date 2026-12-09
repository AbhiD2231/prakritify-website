
"use client";

import { useState } from "react";
import Image from "next/image";

const products = [
  {
    name: "Seabuckthorn Oil",
    subtitle: "Daily wellness support",
    image: "/products/seabuckthorn.png",
    tag: "POPULAR",
    price: 1300,
    category: "General Wellness",
  },
  {
    name: "Bone Health",
    subtitle: "Calcium + D3 + K2",
    image: "/products/bonehealth.png",
    tag: "WELLNESS",
    price: 525,
    category: "Bone & Joint Health",
  },
  {
    name: "Vitamin D3 + K2",
    subtitle: "Essential vitamin support",
    image: "/products/vitamin%20bcomplex.png",
    tag: "ESSENTIAL",
    price: null,
    category: "General Wellness",
  },
  {
    name: "Diabetes Health",
    subtitle: "Liposomal Berberine",
    image: "/products/diabetese.png",
    tag: "WELLNESS",
    price: 700,
    category: "Metabolic Health",
  },
  {
    name: "Liver Detox",
    subtitle: "Liver Care",
    image: "/products/liver%20detox.png",
    tag: "HERBAL CARE",
    price: 600,
    category: "Gut Health",
  },
];

const categories = [
  "All",
  "General Wellness",
  "Bone & Joint Health",
  "Metabolic Health",
  "Gut Health",
];

export default function ProductsPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      `${product.name} ${product.subtitle}`
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <main className="min-h-screen bg-white text-[#102B46]">

      {/* Navigation */}
      <header className="border-b border-blue-100 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a href="/" className="text-2xl font-bold">
            Prakritify<span className="text-[#397FB5]">.</span>
          </a>

          <a
            href="/"
            className="text-sm font-semibold text-[#397FB5] hover:text-[#102B46]"
          >
            ← Back to Home
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-gradient-to-br from-[#EAF7FF] via-[#DDF1FF] to-[#BBDFF5] px-6 py-20 text-center">
        <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#397FB5]">
          Prakritify Collection
        </span>

        <h1 className="mt-5 text-5xl font-semibold md:text-7xl">
          Explore Our <span className="text-[#397FB5]">Products.</span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl leading-8 text-[#526B80]">
          Discover our collection of nature-inspired wellness
          products for everyday living.
        </p>

        <div className="mx-auto mt-9 max-w-2xl rounded-2xl bg-white p-3 shadow-lg">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products..."
            className="w-full rounded-xl px-4 py-4 text-sm outline-none placeholder:text-gray-400"
          />
        </div>
      </section>

      {/* Products */}
      <section className="mx-auto max-w-7xl px-6 py-16">

        <div className="mb-9">
          <h2 className="text-3xl font-semibold">
            Our Wellness Collection
          </h2>
          <p className="mt-3 text-sm text-[#718397]">
            Explore products from our collection.
          </p>
        </div>

        {/* Category Filters */}
        <div className="mb-10 flex gap-3 overflow-x-auto pb-3">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={`shrink-0 rounded-full px-5 py-3 text-sm font-medium transition ${
                category === item
                  ? "bg-[#102B46] text-white"
                  : "border border-blue-100 bg-white text-[#526B80] hover:border-[#397FB5]"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <p className="mb-6 text-sm text-[#718397]">
          {filteredProducts.length} products found
        </p>

        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">

          {filteredProducts.map((product) => (
            <article
              key={product.name}
              className="group overflow-hidden rounded-3xl border border-blue-100 bg-white transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="relative flex h-72 items-center justify-center overflow-hidden bg-[#EFF8FD] p-7">

                <span className="absolute left-5 top-5 z-10 rounded-full bg-white px-4 py-2 text-[10px] font-bold tracking-widest text-[#397FB5]">
                  {product.tag}
                </span>

                <Image
                  src={product.image}
                  alt={product.name}
                  width={400}
                  height={400}
                  className="h-full w-full object-contain transition duration-500 group-hover:scale-105"
                />
              </div>

              <div className="p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#397FB5]">
                  {product.category}
                </p>

                <h3 className="mt-3 text-xl font-semibold">
                  {product.name}
                </h3>

                <p className="mt-2 text-sm text-[#718397]">
                  {product.subtitle}
                </p>

                {product.price !== null && (
                  <p className="mt-4 text-xl font-bold text-[#102B46]">
                    ₹{product.price.toLocaleString("en-IN")}
                  </p>
                )}

                <button
                  onClick={() =>
                    alert("Product details will be added in a later step.")
                  }
                  className="mt-6 w-full rounded-full bg-[#102B46] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#397FB5]"
                >
                  View Product →
                </button>
              </div>
            </article>
          ))}

        </div>

        {filteredProducts.length === 0 && (
          <div className="rounded-2xl border border-blue-100 bg-[#F7FBFF] py-14 text-center">
            <h3 className="text-xl font-semibold">No products found</h3>
            <p className="mt-2 text-sm text-[#718397]">
              Try another product name or category.
            </p>
          </div>
        )}

      </section>

      {/* Footer */}
      <footer className="bg-[#102B46] px-6 py-8 text-center text-sm text-blue-100">
        <p>© 2026 Prakritify. All rights reserved.</p>
        <p className="mt-2">Wellness, rooted in nature.</p>
      </footer>

    </main>
  );
}
