
"use client";

import { useState } from "react";

const doctors = [
  {
    name: "Dr. Ananya Sharma",
    specialty: "General Physician",
    experience: "8 years experience",
    location: "Pune",
    fee: "₹500",
    initials: "AS",
    qualification: "MBBS, MD (General Medicine)",
    languages: "English, Hindi, Marathi",
    about:
      "Experienced general physician focused on preventive healthcare, routine consultations and overall patient wellness.",
  },
  {
    name: "Dr. Rahul Mehta",
    specialty: "Cardiologist",
    experience: "12 years experience",
    location: "Mumbai",
    fee: "₹800",
    initials: "RM",
    qualification: "MBBS, MD, DM (Cardiology)",
    languages: "English, Hindi, Gujarati",
    about:
      "Cardiology specialist focused on heart health, cardiovascular wellness and patient care.",
  },
  {
    name: "Dr. Priya Deshmukh",
    specialty: "Dermatologist",
    experience: "6 years experience",
    location: "Pune",
    fee: "₹600",
    initials: "PD",
    qualification: "MBBS, MD (Dermatology)",
    languages: "English, Hindi, Marathi",
    about:
      "Dermatology specialist with an interest in skin health, skincare and common skin conditions.",
  },
  {
    name: "Dr. Arjun Patel",
    specialty: "Orthopedic",
    experience: "10 years experience",
    location: "Nashik",
    fee: "₹700",
    initials: "AP",
    qualification: "MBBS, MS (Orthopedics)",
    languages: "English, Hindi, Gujarati",
    about:
      "Orthopedic specialist focused on bone, joint and musculoskeletal health.",
  },
];

const specialities = [
  "All",
  "General Physician",
  "Cardiologist",
  "Dermatologist",
  "Orthopedic",
];

export default function DoctorsPage() {
  const [search, setSearch] = useState("");
  const [speciality, setSpeciality] = useState("All");
  const [selectedDoctor, setSelectedDoctor] = useState(null);

  const filteredDoctors = doctors.filter((doctor) => {
    const matchesSearch =
      doctor.name.toLowerCase().includes(search.toLowerCase()) ||
      doctor.location.toLowerCase().includes(search.toLowerCase()) ||
      doctor.specialty.toLowerCase().includes(search.toLowerCase());

    const matchesSpeciality =
      speciality === "All" || doctor.specialty === speciality;

    return matchesSearch && matchesSpeciality;
  });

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

      <section className="bg-gradient-to-br from-[#EAF7FF] to-[#BBDFF5] px-6 py-16 md:py-20">
        <div className="mx-auto max-w-7xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#397FB5]">
            Doctor discovery
          </span>

          <h1 className="mt-5 text-4xl font-semibold tracking-tight md:text-6xl">
            Find the right doctor
            <br />
            <span className="text-[#397FB5]">for your health.</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-[#526B80]">
            Explore healthcare professionals and discover care options
            that match your needs.
          </p>

          <div className="mx-auto mt-9 max-w-2xl rounded-2xl bg-white p-3 shadow-lg">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search doctor, speciality or city..."
              className="w-full rounded-xl px-4 py-4 text-sm outline-none placeholder:text-gray-400"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-14">
        <div className="mb-8">
          <h2 className="text-2xl font-semibold md:text-3xl">
            Explore doctors
          </h2>
          <p className="mt-2 text-sm text-[#718397]">
            Browse doctors by their speciality.
          </p>
        </div>

        <div className="mb-10 flex flex-wrap gap-3">
          {specialities.map((item) => (
            <button
              key={item}
              onClick={() => setSpeciality(item)}
              className={`rounded-full px-5 py-3 text-sm font-medium transition ${
                speciality === item
                  ? "bg-[#102B46] text-white"
                  : "border border-blue-100 bg-white text-[#526B80] hover:border-[#397FB5]"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="mb-5 text-sm text-[#718397]">
          {filteredDoctors.length} doctors found
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {filteredDoctors.map((doctor) => (
            <article
              key={doctor.name}
              className="rounded-3xl border border-blue-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex items-start gap-5">
                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-[#DDF2FF] text-2xl font-bold text-[#397FB5]">
                  {doctor.initials}
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="text-lg font-semibold">{doctor.name}</h3>
                  <p className="mt-1 text-sm font-medium text-[#397FB5]">
                    {doctor.specialty}
                  </p>
                  <p className="mt-2 text-sm text-[#718397]">
                    {doctor.experience}
                  </p>
                  <p className="mt-1 text-sm text-[#718397]">
                    {doctor.location}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-blue-50 pt-5">
                <div>
                  <p className="text-xs text-[#718397]">Consultation fee</p>
                  <p className="mt-1 text-lg font-bold">{doctor.fee}</p>
                </div>

                <button
                  onClick={() => setSelectedDoctor(doctor)}
                  className="rounded-full bg-[#102B46] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#397FB5]"
                >
                  View Details
                </button>
              </div>
            </article>
          ))}
        </div>

        {filteredDoctors.length === 0 && (
          <div className="rounded-2xl border border-blue-100 bg-white py-14 text-center">
            <h3 className="text-xl font-semibold">No doctors found</h3>
            <p className="mt-2 text-sm text-[#718397]">
              Try another name, speciality or location.
            </p>
          </div>
        )}
      </section>

      {selectedDoctor && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#102B46]/60 px-4 py-6 backdrop-blur-sm"
          onClick={() => setSelectedDoctor(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="doctor-modal-title"
            className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl bg-white p-7 shadow-2xl md:p-9"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedDoctor(null)}
              aria-label="Close doctor details"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-[#EAF7FF] text-xl text-[#102B46] hover:bg-[#DDF2FF]"
            >
              ×
            </button>

            <div className="flex items-center gap-5 pr-8">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-[#DDF2FF] text-2xl font-bold text-[#397FB5]">
                {selectedDoctor.initials}
              </div>

              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#397FB5]">
                  Doctor Profile
                </span>
                <h2 id="doctor-modal-title" className="mt-1 text-xl font-bold">
                  {selectedDoctor.name}
                </h2>
                <p className="mt-1 text-sm font-medium text-[#397FB5]">
                  {selectedDoctor.specialty}
                </p>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-[#F1F9FF] p-4">
                <p className="text-xs text-[#718397]">Experience</p>
                <p className="mt-2 font-semibold">
                  {selectedDoctor.experience}
                </p>
              </div>

              <div className="rounded-2xl bg-[#F1F9FF] p-4">
                <p className="text-xs text-[#718397]">Location</p>
                <p className="mt-2 font-semibold">
                  {selectedDoctor.location}
                </p>
              </div>
            </div>

            <div className="mt-7">
              <h3 className="font-semibold">About the doctor</h3>
              <p className="mt-2 text-sm leading-7 text-[#718397]">
                {selectedDoctor.about}
              </p>
            </div>

            <div className="mt-6 border-t border-blue-100 pt-5">
              <p className="text-xs text-[#718397]">Qualifications</p>
              <p className="mt-1 text-sm font-medium">
                {selectedDoctor.qualification}
              </p>

              <p className="mt-5 text-xs text-[#718397]">Languages</p>
              <p className="mt-1 text-sm font-medium">
                {selectedDoctor.languages}
              </p>
            </div>

            <div className="mt-7 flex items-center justify-between rounded-2xl bg-[#EAF7FF] p-5">
              <div>
                <p className="text-xs text-[#718397]">Consultation fee</p>
                <p className="mt-1 text-2xl font-bold">
                  {selectedDoctor.fee}
                </p>
              </div>

              <button
                onClick={() =>
                  alert("Appointment booking will be available in a later step.")
                }
                className="rounded-full bg-[#102B46] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#397FB5]"
              >
                Book Appointment
              </button>
            </div>

            <p className="mt-4 text-center text-xs text-[#718397]">
              Demo profile — doctor information and availability are sample data.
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
