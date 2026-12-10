
"use client";

import { useState } from "react";


const treatments = [
  {
    name: "Metabolic Conditions",
    category: "Metabolic Health",
    icon: "◈",
    description: "Explore different areas related to metabolic health.",
    conditions: [
      "Diabetes",
      "Liver Issues",
      "Thyroid Issues",
    ],
  },
  {
    name: "Bone n Joint Issues",
    category: "Bone & Joint Health",
    icon: "🦴",
    description: "Explore bone, joint and mobility-related concerns.",
    conditions: [],
  },
  {
    name: "Gut Issues",
    category: "Gut Health",
    icon: "🌿",
    description: "Explore common digestive and gut-related concerns.",
    conditions: [
      "Bloating",
      "Constipation",
      "SIBO",
      "Leaky Gut",
      "GERD",
    ],
  },
  {
    name: "Infertility",
    category: "Reproductive Health",
    icon: "✿",
    description: "Explore reproductive health and well-being.",
    conditions: [],
  },
  {
    name: "General Wellness",
    category: "Overall Well-being",
    icon: "✧",
    description: "Explore general wellness and lifestyle-related health.",
    conditions: [],
  },

  {
  name: "Skin & Hair Care",
  category: "Skin & Hair Health",
  icon: "✨",
  description: "Explore skin, hair and scalp-related health concerns.",
  conditions: [
    "Skin Care",
    "Hair Care",
    "Scalp Issues",
  ],
},

];

const futureTreatments = [
  "Autoimmune Conditions",
  "Allergies",
];


export default function TreatmentsPage() {
  const [selectedTreatment, setSelectedTreatment] = useState(null);

  return (
    <main className="min-h-screen bg-[#F7FBFF] text-[#102B46]">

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
      <section className="bg-gradient-to-br from-[#EAF7FF] via-[#DDF1FF] to-[#BBDFF5] px-6 py-24">
        <div className="mx-auto max-w-4xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#397FB5]">
            Prakritify Healthcare
          </span>

          <h1 className="mt-5 text-4xl font-semibold leading-tight md:text-6xl">
            Begin your Journey
<br />
<span className="text-[#397FB5]">
  to Better Health.
</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[#526B80]">
            Explore different health areas and discover the integrated
            approach of Prakritify towards better health and well-being.
          </p>
        </div>
      </section>

      {/* Health Conditions */}
      <section className="mx-auto max-w-7xl px-6 py-16 md:py-20">

        <div className="mb-12">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#397FB5]">
            Our Focus Areas
          </span>

          <h2 className="mt-4 text-3xl font-semibold md:text-4xl">
            Explore Our Health Categories
          </h2>

          <p className="mt-3 text-[#718397]">
            Discover the health conditions covered across our focus areas.
          </p>
        </div>

        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">

          {treatments.map((treatment, index) => (
            <article
              key={treatment.name}
              className="group flex flex-col rounded-3xl border border-blue-100 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-[#BBDFF5] hover:shadow-xl"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EAF7FF] text-3xl text-[#397FB5] transition duration-300 group-hover:scale-110">
                {treatment.icon}
              </div>

              <p className="mt-7 text-xs font-bold uppercase tracking-wider text-[#397FB5]">
                {treatment.category}
              </p>

              <h3 className="mt-3 text-xl font-semibold leading-snug">
                {treatment.name}
              </h3>

              <p className="mt-3 min-h-14 text-sm leading-7 text-[#718397]">
                {treatment.description}
              </p>

              {treatment.conditions.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-2">
                  {treatment.conditions.map((condition) => (
                    <span
                      key={condition}
                      className="rounded-full border border-[#DCEAF4] bg-[#F7FBFF] px-3 py-2 text-xs font-medium text-[#526B80]"
                    >
                      {condition}
                    </span>
                  ))}
                </div>
              )}

              <button
                onClick={() => setSelectedTreatment(treatment)}
                className="mt-7 self-start font-semibold text-[#397FB5] transition hover:text-[#102B46]"
              >
                Explore Details →
              </button>
            </article>
          ))}

        </div>
      </section>

      {/* Details Modal */}
      {selectedTreatment && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#102B46]/60 px-4 py-6 backdrop-blur-sm"
          onClick={() => setSelectedTreatment(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="treatment-title"
            className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl bg-white p-7 shadow-2xl md:p-9"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedTreatment(null)}
              aria-label="Close details"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-[#EAF7FF] text-xl hover:bg-[#DDF2FF]"
            >
              ×
            </button>

            <div className="flex items-center gap-5 pr-8">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#EAF7FF] text-3xl">
                {selectedTreatment.icon}
              </div>

              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#397FB5]">
                  {selectedTreatment.category}
                </span>

                <h2
                  id="treatment-title"
                  className="mt-2 text-xl font-bold"
                >
                  {selectedTreatment.name}
                </h2>
              </div>
            </div>

            <p className="mt-7 leading-7 text-[#718397]">
              {selectedTreatment.description}
            </p>

            {selectedTreatment.conditions.length > 0 && (
              <div className="mt-7">
                <h3 className="font-semibold">
                  Conditions Covered
                </h3>

                <div className="mt-4 space-y-3">
                  {selectedTreatment.conditions.map((condition) => (
                    <div key={condition} className="flex items-center gap-3">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#EAF7FF] text-sm font-bold text-[#397FB5]">
                        ✓
                      </span>

                      <p className="text-sm text-[#526B80]">
                        {condition}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-8 rounded-2xl bg-[#EAF7FF] p-5">
              <p className="text-sm leading-7 text-[#526B80]">
                Prakritify brings together Functional Medicine, Ayurveda,
                Nutrition, Exercise and Yoga as part of its integrated
                approach to health and well-being.
              </p>
            </div>

            <a
              href="/contact"
              className="mt-7 inline-flex rounded-full bg-[#102B46] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#397FB5]"
            >
              Contact Prakritify →
            </a>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-[#102B46] px-6 py-8 text-center text-sm text-blue-100">
        <p>© 2026 Prakritify. All rights reserved.</p>
        <p className="mt-2">Wellness, rooted in nature.</p>
      </footer>

    </main>
  );
}
