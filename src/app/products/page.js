
"use client";

import Link from "next/link";
import Image from "next/image";

const products = [
  {
    name: "Seabuckthorn Oil",
    category: "General Wellness",
    description: "Daily wellness support",
    price: "₹1,300",
    image: "/products/seabuckthorn.png",
    slug: "seabuckthorn-oil",
  },
  {
    name: "Bone Health",
    category: "Bone & Joint Health",
    description: "Calcium + D3 + K2",
    price: "₹525",
    image: "/products/bonehealth.png",
    slug: "bone-health",
  },
  {
    name: "Vitamin D3 + K2",
    category: "General Wellness",
    description: "Essential vitamin support",
    price: "Price to be announced",
    image: "/products/vitamin%20bcomplex.png",
    slug: "vitamin-d3-k2",
  },
  {
    name: "Diabetes Health",
    category: "Metabolic Health",
    description: "Liposomal Berberine",
    price: "₹700",
    image: "/products/diabetese.png",
    slug: "diabetes-health",
  },
  {
    name: "Liver Detox",
    category: "Gut Health",
    description: "Liver Care",
    price: "₹600",
    image: "/products/liver%20detox.png",
    slug: "liver-detox",
  },
];

const commitments = [
  {
    icon: "✧",
    title: "Top Quality Ingredients",
    description:
      "Carefully sourced natural ingredients, chosen for purity and potency.",
  },
  {
    icon: "⚗",
    title: "Scientifically Formulated",
    description:
      "Formulas built on research, with ingredients in meaningful combinations.",
  },
  {
    icon: "▤",
    title: "Best Manufacturing Facilities",
    description:
      "Made in modern facilities that follow strict hygiene and quality standards.",
  },
  {
    icon: "⚙",
    title: "Latest Technology",
    description:
      "Advanced processes, such as liposomal delivery, to help your body absorb more.",
  },
  {
    icon: "♢",
    title: "Stringent Testing",
    description:
      "Each batch is checked for quality and safety before reaching you.",
  },
];

export default function ProductsPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-gradient-to-b from-[#EAF7FF] via-[#DDF1FF] to-[#C5E5F7] text-[#102B46]">

      {/* Header */}
      <header className="border-b border-white/60 bg-white/75 px-5 py-5 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">

         <Link href="/" className="flex items-center">
  <Image
    src="/images/logo.png"
    alt="Prakritify"
    width={190}
    height={70}
    priority
    className="h-10 w-auto object-contain"
  />
</Link>

          <nav className="hidden items-center gap-7 text-sm font-medium text-[#526B80] md:flex">
            <Link href="/" className="hover:text-[#397FB5]">Home</Link>
            <Link href="/treatments" className="hover:text-[#397FB5]">Conditions</Link>
            <Link href="/about" className="hover:text-[#397FB5]">Our Principles</Link>
            <Link href="/contact" className="hover:text-[#397FB5]">Contact</Link>
          </nav>

          <div className="flex items-center gap-2">

            
            <Link
              href="/"
              className="hidden rounded-full border border-[#C8DCE9] bg-white px-4 py-3 text-xs font-semibold sm:inline-block"
            >
              ← Back to Home
            </Link>

            
          </div>

        </div>
      </header>

      {/* Prakritify Promise */}
      <section className="px-6 pb-20 pt-20 text-center md:pt-28">
        <div className="mx-auto max-w-4xl">

          <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#397FB5]">
            Prakritify Promise
          </span>

          <h1 className="mt-7 text-4xl font-bold leading-tight tracking-tight md:text-6xl">
            Combining evidence,
            <span className="block">
              experience and nature <span className="text-[#397FB5]">for</span>
            </span>
            <span className="text-[#397FB5]">better health.</span>
          </h1>


        </div>
      </section>

      {/* Quality at Every Step */}
      <section className="px-6 pb-20">
        <div className="mx-auto max-w-7xl">

          

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {commitments.map((item) => (
              <article
                key={item.title}
                className="rounded-2xl border border-white bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF7FF] text-2xl text-[#397FB5]">
                  {item.icon}
                </div>

                <h3 className="mt-5 text-base font-bold leading-snug">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-[#718397]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>

        </div>
      </section>

      {/* Our Five Products */}
      <section id="our-products" className="px-6 pb-24">
        <div className="mx-auto max-w-7xl">

          <div className="mb-12 text-center">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#397FB5]">
              Explore Our Collection
            </span>

            <h2 className="mt-4 text-3xl font-bold md:text-4xl">
              Our Wellness Products
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#526B80]">
              Explore our collection of thoughtfully presented wellness products.
            </p>
          </div>

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">

            {products.map((product) => (
              <article
                key={product.slug}
                className="group overflow-hidden rounded-3xl border border-white bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="relative flex h-72 items-center justify-center bg-[#F0F8FD] p-7">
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

                  <h3 className="mt-3 text-xl font-bold">
                    {product.name}
                  </h3>

                  <p className="mt-2 text-sm text-[#718397]">
                    {product.description}
                  </p>

                  <p className="mt-4 text-lg font-bold">
                    {product.price}
                  </p>

                  <Link
                    href={`/products/${product.slug}`}
                    className="mt-6 block rounded-full bg-[#102B46] px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-[#397FB5]"
                  >
                    View Product →
                  </Link>
                </div>
              </article>
            ))}

          </div>

        </div>
      </section>

      {/* Navy Blue CTA */}
      <section className="px-6 pb-16">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 rounded-3xl bg-[#102B46] p-8 text-white md:flex-row md:items-center md:p-10">

          <div>
            <h2 className="text-2xl font-bold md:text-3xl">
              Nature you can trust, science you can rely on.
            </h2>

            <p className="mt-3 text-sm leading-7 text-blue-100">
              Explore our range of wellness products, or speak with a doctor
              to find what suits you.
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap gap-3">
            <Link
              href="#our-products"
              className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#102B46] hover:bg-[#DDF1FF]"
            >
              Shop Products
            </Link>

            <Link
              href="/doctors"
              className="rounded-full border border-blue-300 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
            >
              Find a Doctor
            </Link>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/60 px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 text-sm text-[#526B80] md:flex-row">
          <Link href="/" className="flex items-center">
  <Image
    src="/images/logo.png"
    alt="Prakritify"
    width={190}
    height={70}
    className="h-10 w-auto object-contain"
  />
</Link>
          <p>Wellness through thoughtful approaches.</p>
          <p>© 2026 Prakritify. All rights reserved.</p>
        </div>
      </footer>

    </main>
  );
}
