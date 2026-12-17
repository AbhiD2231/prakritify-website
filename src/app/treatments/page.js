
"use client";

import { useState } from "react";

const articles = [
  {
    title: "Building Healthy Everyday Habits",
    category: "General Wellness",
    date: "Wellness Guide",
    icon: "🌿",
    description:
      "Explore simple lifestyle habits, balanced routines and everyday wellness practices.",
    readTime: "5 min read",
  },
  {
    title: "Understanding Metabolic Health",
    category: "Metabolic Health",
    date: "Health Education",
    icon: "💙",
    description:
      "Learn about metabolism, energy balance and factors that influence metabolic health.",
    readTime: "7 min read",
  },
  {
    title: "A Beginner's Guide to Gut Health",
    category: "Gut Health",
    date: "Wellness Guide",
    icon: "🌱",
    description:
      "Understand digestion, gut health and the role of everyday lifestyle choices.",
    readTime: "6 min read",
  },
  {
    title: "Understanding Joint Health",
    category: "Joint Health",
    date: "Health Education",
    icon: "🦴",
    description:
      "Explore general information about joint health, mobility and healthy movement.",
    readTime: "5 min read",
  },
  {
    title: "Understanding Reproductive Health",
    category: "Reproductive Health",
    date: "Health Education",
    icon: "🤍",
    description:
      "Learn about reproductive health and the importance of informed healthcare.",
    readTime: "8 min read",
  },
  {
    title: "Everyday Nutrition and Wellness",
    category: "Nutrition",
    date: "Wellness Guide",
    icon: "🥗",
    description:
      "Discover the basics of balanced nutrition and healthy food choices.",
    readTime: "6 min read",
  },
];

const categories = [
  "All",
  "General Wellness",
  "Metabolic Health",
  "Gut Health",
  "Joint Health",
  "Reproductive Health",
  "Nutrition",
];

export default function BlogPage() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredArticles = articles.filter((article) => {
    const matchesSearch =
      `${article.title} ${article.description} ${article.category}`
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      article.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <main className="min-h-screen bg-white text-[#102B46]">

      {/* Navigation */}
      <header className="border-b border-blue-100 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a href="/" className="flex items-center">
  <img
    src="/images/logo.png"
    alt="Prakritify"
    className="h-10 w-auto object-contain"
  />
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
      <section className="bg-gradient-to-br from-[#EAF7FF] via-[#DDF1FF] to-[#BBDFF5] px-6 py-20 md:py-24">
        <div className="mx-auto max-w-7xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#397FB5]">
            Knowledge & Wellness
          </span>

          <h1 className="mt-5 text-5xl font-semibold tracking-tight md:text-7xl">
            Health & Wellness
            <br />
            <span className="text-[#397FB5]">Journal.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-[#526B80]">
            Explore informative articles, healthcare insights and
            everyday wellness topics to support informed choices.
          </p>

          <div className="mx-auto mt-9 max-w-2xl rounded-2xl bg-white p-3 shadow-lg">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search health articles..."
              className="w-full rounded-xl px-4 py-4 text-sm outline-none placeholder:text-gray-400"
            />
          </div>
        </div>
      </section>

      {/* Featured Article */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid overflow-hidden rounded-3xl border border-blue-100 bg-[#F7FBFF] md:grid-cols-2">

          <div className="flex min-h-72 items-center justify-center bg-gradient-to-br from-[#DDF2FF] to-[#BBDFF5]">
            <span className="text-8xl">🌿</span>
          </div>

          <div className="flex flex-col justify-center p-8 md:p-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#397FB5]">
              Featured Article
            </span>

            <h2 className="mt-5 text-3xl font-semibold leading-tight md:text-4xl">
              Your Guide to Everyday Wellness
            </h2>

            <p className="mt-5 leading-8 text-[#718397]">
              Explore the foundations of everyday wellbeing,
              from healthy routines to informed lifestyle choices.
            </p>

            <p className="mt-5 text-sm font-medium text-[#397FB5]">
              General Wellness · 5 min read
            </p>
          </div>

        </div>
      </section>

      {/* Article Listing */}
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="mb-10">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#397FB5]">
            Explore our articles
          </span>

          <h2 className="mt-4 text-3xl font-semibold md:text-4xl">
            Latest Health Insights
          </h2>
        </div>

        {/* Categories */}
        <div className="mb-9 flex gap-3 overflow-x-auto pb-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`shrink-0 rounded-full px-5 py-3 text-sm font-medium transition ${
                selectedCategory === category
                  ? "bg-[#102B46] text-white"
                  : "border border-blue-100 bg-white text-[#526B80] hover:border-[#397FB5]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <p className="mb-6 text-sm text-[#718397]">
          {filteredArticles.length} articles found
        </p>

        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {filteredArticles.map((article) => (
            <article
              key={article.title}
              className="overflow-hidden rounded-3xl border border-blue-100 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="flex h-48 items-center justify-center bg-gradient-to-br from-[#EAF7FF] to-[#BBDFF5]">
                <span className="text-7xl">{article.icon}</span>
              </div>

              <div className="p-7">
                <span className="text-xs font-bold uppercase tracking-wider text-[#397FB5]">
                  {article.category}
                </span>

                <h3 className="mt-4 text-xl font-semibold">
                  {article.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#718397]">
                  {article.description}
                </p>

                <div className="mt-6 flex items-center justify-between border-t border-blue-50 pt-5">
                  <span className="text-xs text-[#718397]">
                    {article.readTime}
                  </span>
                  <span className="text-xs font-semibold text-[#397FB5]">
                    Coming Soon
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {filteredArticles.length === 0 && (
          <div className="rounded-2xl border border-blue-100 bg-[#F7FBFF] py-14 text-center">
            <h3 className="text-xl font-semibold">No articles found</h3>
            <p className="mt-2 text-sm text-[#718397]">
              Try another search or category.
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
