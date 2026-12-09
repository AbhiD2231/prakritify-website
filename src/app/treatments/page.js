
"use client";

import { useState } from "react";

const treatments = [
  {
    name: "General Healthcare",
    category: "Primary Care",
    description:
      "Explore general health consultations and routine healthcare services.",
    icon: "🩺",
    speciality: "General Physician",
    details:
      "General healthcare focuses on routine consultations, preventive care and support for common health concerns.",
    services: [
      "Routine health consultations",
      "General health checkups",
      "Preventive healthcare guidance",
      "Common health concerns",
    ],
  },
  {
    name: "Heart Care",
    category: "Cardiology",
    description:
      "Explore healthcare services related to heart health.",
    icon: "❤️",
    speciality: "Cardiologist",
    details:
      "Heart care focuses on cardiovascular health, heart-related concerns and maintaining a healthy lifestyle.",
    services: [
      "Heart health consultations",
      "Cardiovascular risk assessment",
      "Blood pressure management",
      "Heart health guidance",
    ],
  },
  {
    name: "Skin & Hair Care",
    category: "Dermatology",
    description:
      "Discover treatment options for common skin and hair concerns.",
    icon: "✨",
    speciality: "Dermatologist",
    details:
      "Dermatology focuses on skin, hair and nail health, including consultations for common skin and hair concerns.",
    services: [
      "Skin health consultations",
      "Hair and scalp concerns",
      "Acne and skincare guidance",
      "General dermatology support",
    ],
  },
  {
    name: "Bone & Joint Care",
    category: "Orthopedics",
    description:
      "Explore care options for bones, joints and mobility.",
    icon: "🦴",
    speciality: "Orthopedic",
    details:
      "Orthopedic care focuses on bones, joints, muscles and mobility-related concerns.",
    services: [
      "Joint health consultations",
      "Bone health guidance",
      "Mobility-related concerns",
      "Musculoskeletal care",
    ],
  },
  {
    name: "Diabetes Care",
    category: "Endocrinology",
    description:
      "Find healthcare support for diabetes management.",
    icon: "🩸",
    speciality: "Endocrinologist",
    details:
      "Diabetes care focuses on blood sugar management, metabolic health and ongoing professional guidance.",
    services: [
      "Diabetes consultations",
      "Blood sugar monitoring guidance",
      "Metabolic health support",
      "Lifestyle management guidance",
    ],
  },
  {
    name: "Digestive Health",
    category: "Gastroenterology",
    description:
      "Explore care options for digestive and gut health.",
    icon: "🌿",
    speciality: "Gastroenterologist",
    details:
      "Digestive healthcare focuses on the digestive system and common concerns related to gut health.",
    services: [
      "Digestive health consultations",
      "Gut health guidance",
      "Common digestive concerns",
      "Nutrition and lifestyle guidance",
    ],
  },
];

export default function TreatmentsPage() {
  const [search, setSearch] = useState("");
  const [selectedTreatment, setSelectedTreatment] = useState(null);

  const filteredTreatments = treatments.filter((treatment) =>
    `${treatment.name} ${treatment.category} ${treatment.speciality}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-[#F7FBFF] text-[#102B46]">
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

      <section className="bg-gradient-to-br from-[#EAF7FF] to-[#BBDFF5] px-6 py-20">
        <div className="mx-auto max-w-7xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#397FB5]">
            Healthcare solutions
          </span>

          <h1 className="mt-5 text-4xl font-semibold md:text-6xl">
            Explore treatments
            <br />
            <span className="text-[#397FB5]">for better health.</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-[#526B80]">
            Discover healthcare categories and explore care options
            for different health needs.
          </p>

          <div className="mx-auto mt-9 max-w-2xl rounded-2xl bg-white p-3 shadow-lg">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search treatments or specialities..."
              className="w-full rounded-xl px-4 py-4 text-sm outline-none placeholder:text-gray-400"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-10">
          <h2 className="text-3xl font-semibold">
            Browse healthcare categories
          </h2>
          <p className="mt-3 text-[#718397]">
            Explore different areas of healthcare.
          </p>
        </div>

        <p className="mb-5 text-sm text-[#718397]">
          {filteredTreatments.length} categories found
        </p>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTreatments.map((treatment) => (
            <article
              key={treatment.name}
              className="group flex flex-col rounded-3xl border border-blue-100 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-[#BBDFF5] hover:shadow-xl"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EAF7FF] text-3xl transition duration-300 group-hover:scale-110">
                {treatment.icon}
              </div>

              <p className="mt-6 text-xs font-bold uppercase tracking-wider text-[#397FB5]">
                {treatment.category}
              </p>

              <h3 className="mt-2 text-xl font-semibold">
                {treatment.name}
              </h3>

              <p className="mt-3 min-h-14 text-sm leading-7 text-[#718397]">
                {treatment.description}
              </p>

              <button
                onClick={() => setSelectedTreatment(treatment)}
                className="mt-6 self-start font-semibold text-[#397FB5] transition hover:text-[#102B46]"
              >
                Explore Details →
              </button>
            </article>
          ))}
        </div>

        {filteredTreatments.length === 0 && (
          <div className="rounded-2xl border border-blue-100 bg-white py-14 text-center">
            <h3 className="text-xl font-semibold">
              No categories found
            </h3>
            <p className="mt-2 text-sm text-[#718397]">
              Try searching for another treatment.
            </p>
          </div>
        )}
      </section>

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
              aria-label="Close treatment details"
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
                  className="mt-1 text-xl font-bold"
                >
                  {selectedTreatment.name}
                </h2>
              </div>
            </div>

            <div className="mt-8">
              <h3 className="font-semibold">About this healthcare category</h3>

              <p className="mt-3 text-sm leading-7 text-[#718397]">
                {selectedTreatment.details}
              </p>
            </div>

            <div className="mt-7">
              <h3 className="font-semibold">Areas of care</h3>

              <div className="mt-4 space-y-3">
                {selectedTreatment.services.map((service) => (
                  <div key={service} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EAF7FF] text-xs font-bold text-[#397FB5]">
                      ✓
                    </span>
                    <p className="text-sm text-[#526B80]">{service}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-7 rounded-2xl bg-[#EAF7FF] p-5">
              <p className="text-xs text-[#718397]">
                Related medical speciality
              </p>

              <p className="mt-2 font-semibold">
                {selectedTreatment.speciality}
              </p>

              <a
                href="/doctors"
                className="mt-5 inline-flex rounded-full bg-[#102B46] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#397FB5]"
              >
                Explore Doctors →
              </a>
            </div>

            <p className="mt-5 text-xs leading-5 text-[#718397]">
              Information is provided for general awareness. Consult a
              qualified healthcare professional for individual medical advice.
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
