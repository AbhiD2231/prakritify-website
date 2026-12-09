
"use client";

import { useState } from "react";

const conditions = [
  {
    name: "General Wellness",
    category: "Overall Health",
    icon: "🌿",
    description:
      "Explore wellness support and learn about maintaining a healthy lifestyle.",
    details:
      "General wellness focuses on everyday health, balanced nutrition, physical activity and preventive healthcare.",
    topics: [
      "Healthy lifestyle habits",
      "Nutrition and balanced diet",
      "Preventive health checkups",
      "Everyday wellness",
    ],
  },
  {
    name: "Metabolic Issues",
    category: "Metabolic Health",
    icon: "💙",
    description:
      "Learn about metabolic health and conditions that affect the body's metabolism.",
    details:
      "Metabolic health relates to how the body processes and uses energy. Professional guidance can help with understanding metabolic concerns.",
    topics: [
      "Blood sugar health",
      "Metabolic wellness",
      "Healthy weight management",
      "Lifestyle guidance",
    ],
  },
  {
    name: "Gut Health",
    category: "Digestive Wellness",
    icon: "🌱",
    description:
      "Discover information about digestion, gut health and digestive wellness.",
    details:
      "Gut health focuses on the digestive system and its role in overall wellbeing, nutrition and daily comfort.",
    topics: [
      "Digestive wellness",
      "Healthy eating habits",
      "Gut-friendly nutrition",
      "Digestive health guidance",
    ],
  },
  {
    name: "Osteoarthritis",
    category: "Bone & Joint Health",
    icon: "🦴",
    description:
      "Understand joint health, mobility and common concerns related to osteoarthritis.",
    details:
      "Osteoarthritis is a joint condition involving changes to joint tissues. A qualified healthcare professional can help assess symptoms and discuss care options.",
    topics: [
      "Joint health awareness",
      "Mobility and movement",
      "Bone and joint wellness",
      "Professional care options",
    ],
  },
  {
    name: "Infertility",
    category: "Reproductive Health",
    icon: "💗",
    description:
      "Explore reproductive health information and available professional care options.",
    details:
      "Infertility relates to difficulties in achieving pregnancy. Evaluation by a qualified healthcare professional can help identify possible causes and care options.",
    topics: [
      "Reproductive health",
      "Fertility awareness",
      "Professional consultations",
      "Available care options",
    ],
  },
];

export default function ConditionsPage() {
  const [search, setSearch] = useState("");
  const [selectedCondition, setSelectedCondition] = useState(null);

  const filteredConditions = conditions.filter((condition) =>
    `${condition.name} ${condition.category} ${condition.description}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-[#F7FBFF] text-[#102B46]">
      <header className="border-b border-blue-100 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a href="/" className="text-2xl font-bold tracking-tight">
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

      <section className="bg-gradient-to-br from-[#EAF7FF] to-[#BBDFF5] px-6 py-20">
        <div className="mx-auto max-w-7xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#397FB5]">
            Understand your health
          </span>

          <h1 className="mt-5 text-4xl font-semibold tracking-tight md:text-6xl">
            Explore health conditions
            <br />
            <span className="text-[#397FB5]">with better awareness.</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-[#526B80]">
            Learn about common health concerns, explore wellness information
            and discover healthcare options.
          </p>

          <div className="mx-auto mt-9 max-w-2xl rounded-2xl bg-white p-3 shadow-lg">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search health conditions..."
              className="w-full rounded-xl px-4 py-4 text-sm outline-none placeholder:text-gray-400"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-[#397FB5]">
            Health library
          </span>

          <h2 className="mt-3 text-3xl font-semibold">
            Browse health conditions
          </h2>

          <p className="mt-3 text-[#718397]">
            Explore health topics and understand available care options.
          </p>
        </div>

        <p className="mb-5 text-sm text-[#718397]">
          {filteredConditions.length} conditions found
        </p>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredConditions.map((condition) => (
            <article
              key={condition.name}
              className="group flex flex-col rounded-3xl border border-blue-100 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-[#BBDFF5] hover:shadow-xl"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EAF7FF] text-3xl transition duration-300 group-hover:scale-110">
                {condition.icon}
              </div>

              <p className="mt-6 text-xs font-bold uppercase tracking-wider text-[#397FB5]">
                {condition.category}
              </p>

              <h3 className="mt-2 text-xl font-semibold">
                {condition.name}
              </h3>

              <p className="mt-3 min-h-14 text-sm leading-7 text-[#718397]">
                {condition.description}
              </p>

              <button
                onClick={() => setSelectedCondition(condition)}
                className="mt-6 self-start font-semibold text-[#397FB5] transition hover:text-[#102B46]"
              >
                Learn More →
              </button>
            </article>
          ))}
        </div>

        {filteredConditions.length === 0 && (
          <div className="rounded-2xl border border-blue-100 bg-white py-14 text-center">
            <h3 className="text-xl font-semibold">
              No conditions found
            </h3>
            <p className="mt-2 text-sm text-[#718397]">
              Try searching for another health condition.
            </p>
          </div>
        )}
      </section>

      {selectedCondition && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#102B46]/60 px-4 py-6 backdrop-blur-sm"
          onClick={() => setSelectedCondition(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="condition-title"
            className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl bg-white p-7 shadow-2xl md:p-9"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedCondition(null)}
              aria-label="Close condition details"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-[#EAF7FF] text-xl hover:bg-[#DDF2FF]"
            >
              ×
            </button>

            <div className="flex items-center gap-5 pr-8">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#EAF7FF] text-3xl">
                {selectedCondition.icon}
              </div>

              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#397FB5]">
                  {selectedCondition.category}
                </span>

                <h2
                  id="condition-title"
                  className="mt-1 text-xl font-bold"
                >
                  {selectedCondition.name}
                </h2>
              </div>
            </div>

            <div className="mt-8">
              <h3 className="font-semibold">About this health topic</h3>

              <p className="mt-3 text-sm leading-7 text-[#718397]">
                {selectedCondition.details}
              </p>
            </div>

            <div className="mt-7">
              <h3 className="font-semibold">Explore related topics</h3>

              <div className="mt-4 space-y-3">
                {selectedCondition.topics.map((topic) => (
                  <div key={topic} className="flex items-start gap-3">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EAF7FF] text-xs font-bold text-[#397FB5]">
                      ✓
                    </span>

                    <p className="text-sm text-[#526B80]">{topic}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-7 rounded-2xl bg-[#EAF7FF] p-5">
              <h3 className="font-semibold">Explore healthcare options</h3>

              <p className="mt-2 text-sm leading-6 text-[#718397]">
                Find healthcare professionals and explore available
                consultation options.
              </p>

              <a
                href="/doctors"
                className="mt-5 inline-flex rounded-full bg-[#102B46] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#397FB5]"
              >
                Find a Doctor →
              </a>
            </div>

            <p className="mt-5 text-xs leading-5 text-[#718397]">
              This information is for general awareness only and is not a
              substitute for professional medical advice or diagnosis.
            </p>
          </div>
        </div>
      )}

      <footer className="bg-[#102B46] px-6 py-8 text-center text-sm text-blue-100">
        © 2026 Prakritify. All rights reserved.
      </footer>
    </main>
  );
}
