
"use client";

import Link from "next/link";

const foundations = [
  { icon: "💧", name: "Detoxification" },
  { icon: "🥗", name: "Right Diet" },
  { icon: "🍎", name: "Nutrition" },
  { icon: "🌿", name: "Improved Digestion" },
  { icon: "🧘", name: "Stress Reduction" },
  { icon: "🌙", name: "Sleep Improvement" },
  { icon: "🏃", name: "Exercise / Yoga" },
  { icon: "🌱", name: "Herbal Formulations & Supplements" },
];

const conditions = [
  {
    number: "01",
    icon: "⌁",
    name: "Metabolic Conditions",
    description:
      "Explore focused support for metabolic and lifestyle-related health concerns.",
    tags: ["Diabetes", "Liver Issues", "Thyroid Issues"],
  },
  {
    number: "02",
    icon: "⚒",
    name: "Bone & Joint Issues",
    description:
      "Explore bone, joint and mobility-related health concerns.",
    tags: [],
  },
  {
    number: "03",
    icon: "🌿",
    name: "Gut Issues",
    description:
      "Explore common digestive concerns and approaches to gut well-being.",
    tags: ["Bloating", "Constipation", "SIBO", "Leaky Gut", "GERD"],
  },
  {
    number: "04",
    icon: "♡",
    name: "Infertility",
    description:
      "Explore reproductive health and well-being with appropriate professional guidance.",
    tags: [],
  },
  {
    number: "05",
    icon: "✧",
    name: "General Wellness",
    description:
      "Explore everyday support for energy, immunity and balance.",
    tags: [],
  },
  {
    number: "06",
    icon: "✿",
    name: "Skin & Hair Care",
    description:
      "Explore skin, hair and scalp-related health concerns.",
    tags: ["Skin Care", "Hair Care", "Scalp Issues"],
  },
];

export default function TreatmentsPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-gradient-to-br from-[#EAF7FF] via-[#DDF1FF] to-[#C5E5F7] text-[#102B46]">

      {/* Header */}
      <header className="border-b border-white/60 bg-white/70 px-5 py-5 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <Link href="/" className="text-xl font-bold tracking-tight">
            🌿 Prakritify
          </Link>

          <nav className="hidden items-center gap-7 text-sm font-medium text-[#526B80] md:flex">
            <Link href="/about" className="hover:text-[#397FB5]">
              Our Approach
            </Link>
            <Link href="/treatments" className="hover:text-[#397FB5]">
              Conditions
            </Link>
            <Link href="/products" className="hover:text-[#397FB5]">
              Products
            </Link>
            <Link href="/contact" className="hover:text-[#397FB5]">
              Contact
            </Link>
          </nav>

          
<div className="flex items-center gap-3">

  <Link
    href="/contact"
    className="rounded-full bg-[#102B46] px-5 py-3 text-xs font-semibold text-white transition hover:bg-[#397FB5]"
  >
    Get in Touch
  </Link>
  <Link
    href="/"
    className="rounded-full border border-[#C8DCE9] bg-white px-4 py-3 text-xs font-semibold text-[#102B46] transition hover:bg-[#EAF7FF]"
  >
    ← Back to Home
  </Link>

  
</div>

        </div>
      </header>

      {/* Hero */}
      <section className="px-5 pb-16 pt-16 text-center md:pt-20">
        <div className="mx-auto max-w-5xl">

          <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#397FB5]">
            Holistic Wellness
          </span>

          <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight md:text-6xl">
            Begin your journey
            <span className="block text-[#397FB5]">
              to better health.
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#526B80] md:text-base">
            A natural, whole-body approach built on thoughtful foundations
            of lasting wellness.
          </p>

          {/* Wellness Foundations */}
          <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {foundations.map((item) => (
              <div
                key={item.name}
                className="flex min-h-[105px] flex-col items-center justify-center gap-3 rounded-2xl border border-white/80 bg-white/90 p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF7FF] text-xl">
                  {item.icon}
                </div>
                <p className="text-center text-xs font-semibold text-[#102B46]">
                  {item.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Conditions */}
      <section className="px-5 pb-20">
        <div className="mx-auto max-w-6xl">

          <div className="mb-10 text-center">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#397FB5]">
              Conditions We Support
            </span>

            <h2 className="mt-4 text-3xl font-bold md:text-4xl">
              Care for your specific needs
            </h2>
          </div>

          <div className="space-y-4">
            {conditions.map((item) => (
              <article
                key={item.number}
                className="grid gap-6 rounded-3xl border border-white bg-white p-6 shadow-sm transition duration-300 hover:shadow-lg md:grid-cols-[1fr_1fr] md:items-center md:p-8"
              >

                {/* Category Information */}
                <div>
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#397FB5] text-xl text-white shadow-sm">
                      {item.icon}
                    </div>

                    <div>
                      <p className="text-[10px] font-bold tracking-widest text-[#397FB5]">
                        {item.number}
                      </p>

                      <h3 className="mt-1 text-xl font-bold text-[#102B46]">
                        {item.name}
                      </h3>

                      <p className="mt-2 max-w-md text-sm leading-6 text-[#718397]">
                        {item.description}
                      </p>

                      <Link
                        href="/contact"
                        className="mt-4 inline-block text-xs font-bold text-[#397FB5] transition hover:text-[#102B46]"
                      >
                        Explore care options →
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Condition Tags */}
                {item.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 md:justify-start">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[#DCEBF5] bg-[#F0F8FD] px-4 py-2 text-xs font-medium text-[#526B80]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

              </article>
            ))}
          </div>

        </div>
      </section>

      {/* Bottom CTA */}
      <section className="px-5 pb-16">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 rounded-3xl bg-[#102B46] p-8 text-white md:flex-row md:items-center md:p-10">

          <div>
            <h2 className="text-2xl font-bold">
              Your first step starts today.
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-6 text-blue-100">
              Speak with a doctor or explore our products to build a
              path that suits your needs.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="rounded-full bg-white px-5 py-3 text-xs font-semibold text-[#102B46] transition hover:bg-[#DDF1FF]"
            >
              Book a Consultation
            </Link>

            <Link
              href="/products"
              className="rounded-full border border-blue-300 px-5 py-3 text-xs font-semibold text-white transition hover:bg-white/10"
            >
              Explore Products
            </Link>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/60 px-5 py-8">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 text-xs text-[#526B80] sm:flex-row">
          <p className="font-bold text-[#102B46]">Prakritify</p>
          <p>Wellness through thoughtful approaches.</p>
          <p>© 2026 Prakritify. All rights reserved.</p>
        </div>
      </footer>

    </main>
  );
}
