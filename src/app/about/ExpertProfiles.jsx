
"use client";

import { useState } from "react";

const experts = [
  {
    name: "Dr. Asha Devi",
    qualification: "B.A.M.S.",
    designation: "Ayurvedic Medical Professional",
    institution: "Babasaheb Bhimrao Ambedkar Bihar University",
    certificate: "/certificates/asha%20devi.jpeg",
    certificateType: "image",
  },
  {
    name: "Dr. Prajwal Mishra",
    qualification: "B.A.M.S.",
    designation: "Ayurvedic Medical Professional",
    institution: "Chaudhary Charan Singh University, Meerut",
    certificate: "/certificates/prajwalmishra.jpeg",
    certificateType: "image",
  },
  {
    name: "Dr. Himanshu Kumar",
    qualification: "B.A.M.S.",
    designation: "Ayurvedic Medical Professional",
    institution: "Chaudhary Charan Singh University, Meerut",
    certificate: "/certificates/Himanshukumar.pdf",
    certificateType: "pdf",
  },
  {
    name: "Garima Bharadwaj",
    qualification: "Diploma in Naturopathy & Yoga",
    designation: "Naturopathy & Yoga Practitioner",
    institution: "Gandhi Smarak Prakritik Chikitsa Samiti",
    certificate: "/certificates/garima.jpeg",
    certificateType: "image",
  },
  {
    name: "Mukesh Kumar Maurya",
    qualification: "Diploma in Ayurvedic Diet & Nutrition",
    designation: "Ayurvedic Diet & Nutrition",
    institution: "Arogyam Institute",
    certificate: "/certificates/mukesh%20kumar.jpeg",
    certificateType: "image",
  },
  {
    name: "Lipakshi Singhal",
    qualification: "B.A.M.S. – Provisional Certificate",
    designation: "B.A.M.S. Graduate",
    institution: "Chaudhary Charan Singh University, Meerut",
    certificate: "/certificates/Lipakshi.pdf",
    certificateType: "pdf",
  },
];

export default function ExpertProfiles() {
  const [selectedExpert, setSelectedExpert] = useState(null);
  const [showCertificate, setShowCertificate] = useState(false);

  function openProfile(expert) {
    setSelectedExpert(expert);
    setShowCertificate(false);
  }

  function closeProfile() {
    setSelectedExpert(null);
    setShowCertificate(false);
  }

  return (
    <section
      id="experts"
      className="scroll-mt-24 bg-[#F4F9FC] px-6 py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl">

        <div className="mx-auto mb-16 max-w-3xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#397FB5]">
            Our Healthcare Team
          </span>

          <h2 className="mt-5 text-4xl font-semibold text-[#102B46] md:text-5xl">
            An Integrative Team of Experts
          </h2>

          <p className="mt-5 leading-8 text-[#718397]">
            Our team brings together healthcare and wellness
            professionals from different disciplines to support
            an integrated approach to health and well-being.
          </p>
        </div>

        <div className="mb-16">
          <h3 className="mb-8 text-center text-2xl font-semibold text-[#102B46]">
            Ayurvedic Medical Professionals
          </h3>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {experts.slice(0, 3).map((expert) => (
              <ExpertCard
                key={expert.name}
                expert={expert}
                onSelect={openProfile}
              />
            ))}
          </div>
        </div>

        <div>
          

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {experts.slice(3).map((expert) => (
              <ExpertCard
                key={expert.name}
                expert={expert}
                onSelect={openProfile}
              />
            ))}
          </div>
        </div>

        <p className="mt-12 text-center text-xs leading-6 text-[#718397]">
          Professional qualifications and registration details
          should be verified before publication.
        </p>
      </div>

      {selectedExpert && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#102B46]/75 p-3 sm:p-5"
          onClick={closeProfile}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="expert-modal-title"
            className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl md:p-9"
            onClick={(event) => event.stopPropagation()}
          >

            <button
              type="button"
              onClick={closeProfile}
              aria-label="Close profile"
              className="absolute right-5 top-5 rounded-full bg-[#EAF7FF] px-4 py-2 text-lg text-[#102B46] hover:bg-[#DDF1FF]"
            >
              ✕
            </button>

            {!showCertificate ? (
              <>
                <span className="text-xs font-bold uppercase tracking-widest text-[#397FB5]">
                  Professional Profile
                </span>

                <h2
                  id="expert-modal-title"
                  className="mt-4 pr-10 text-2xl font-bold text-[#102B46] md:text-3xl"
                >
                  {selectedExpert.name}
                </h2>

                <div className="mt-8 space-y-5">
                  <div className="rounded-2xl bg-[#F4F9FC] p-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#718397]">
                      Qualification
                    </p>
                    <p className="mt-2 font-semibold text-[#102B46]">
                      {selectedExpert.qualification}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-[#F4F9FC] p-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#718397]">
                      Professional designation
                    </p>
                    <p className="mt-2 text-[#102B46]">
                      {selectedExpert.designation}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-[#F4F9FC] p-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#718397]">
                      Institution
                    </p>
                    <p className="mt-2 text-[#102B46]">
                      {selectedExpert.institution}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setShowCertificate(true)}
                  className="mt-8 w-full rounded-full bg-[#102B46] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#397FB5]"
                >
                  View Certificate →
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => setShowCertificate(false)}
                  className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-100 px-5 py-2.5 text-sm font-semibold text-[#397FB5] hover:bg-[#EAF7FF]"
                >
                  ← Back to Profile
                </button>

                <h2 className="mb-5 pr-4 text-xl font-bold text-[#102B46]">
                  {selectedExpert.name} – Certificate
                </h2>

                {selectedExpert.certificateType === "image" ? (
                  <img
                    src={selectedExpert.certificate}
                    alt={`${selectedExpert.name} certificate`}
                    className="h-auto max-h-[65vh] w-full rounded-xl border border-blue-100 object-contain"
                  />
                ) : (
                  <iframe
                    src={selectedExpert.certificate}
                    title={`${selectedExpert.name} certificate`}
                    className="h-[65vh] w-full rounded-xl border border-blue-100"
                  />
                )}
              </>
            )}

          </div>
        </div>
      )}
    </section>
  );
}

function ExpertCard({ expert, onSelect }) {
  return (
    <article className="rounded-3xl border border-blue-100 bg-white p-8 text-center shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">

      <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-full border-4 border-white bg-[#DDF1FF] shadow-md">
        <span className="text-5xl">
          {expert.qualification === "B.A.M.S." ? "👨‍⚕️" : "🌿"}
        </span>
      </div>

      <button
        type="button"
        onClick={() => onSelect(expert)}
        className="mt-6 text-xl font-bold text-[#102B46] underline-offset-4 hover:text-[#397FB5] hover:underline"
      >
        {expert.name}
      </button>

      <p className="mt-2 font-semibold text-[#397FB5]">
        {expert.qualification}
      </p>

      <p className="mt-2 text-sm text-[#718397]">
        {expert.designation}
      </p>

      <button
        type="button"
        onClick={() => onSelect(expert)}
        className="mt-4 text-sm font-semibold text-[#397FB5] hover:underline"
      >
        View Profile →
      </button>

    </article>
  );
}
