
"use client";

import { useState } from "react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  function handleSubmit(e) {
    e.preventDefault();
    alert("Thank you for contacting Prakritify! This is a demo form. Message submission will be enabled later.");
    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  }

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

          <a href="/" className="text-sm font-semibold text-[#397FB5] hover:text-[#102B46]">
            ← Back to Home
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-gradient-to-br from-[#EAF7FF] via-[#DDF1FF] to-[#BBDFF5] px-6 py-20 text-center">
        <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#397FB5]">
          Get in touch
        </span>

        <h1 className="mt-5 text-5xl font-semibold md:text-6xl">
          Contact <span className="text-[#397FB5]">Us</span>
        </h1>

        <p className="mx-auto mt-5 max-w-2xl leading-8 text-[#526B80]">
          Have a question or want to know more about Prakritify?
          We'd love to hear from you.
        </p>
      </section>

      {/* Contact Content */}
      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-5">

        {/* Contact Information */}
        <div className="md:col-span-2">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#397FB5]">
            Contact Information
          </span>

          <h2 className="mt-4 text-3xl font-semibold">
            Let's start a conversation
          </h2>

          <p className="mt-5 leading-8 text-[#718397]">
            Reach out to us for general enquiries, product information
            or questions about the Prakritify platform.
          </p>

          <div className="mt-9 space-y-6">

            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EAF7FF] text-xl">
                ✉️
              </div>
              <div>
                <h3 className="font-semibold">Email</h3>
                <p className="mt-1 text-sm text-[#718397]">
                  Add your official email address
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EAF7FF] text-xl">
                📞
              </div>
              <div>
                <h3 className="font-semibold">Phone</h3>
                <p className="mt-1 text-sm text-[#718397]">
                  Add your official contact number
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EAF7FF] text-xl">
                📍
              </div>
              <div>
                <h3 className="font-semibold">Location</h3>
                <p className="mt-1 text-sm text-[#718397]">
                  Add your business address
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Contact Form */}
        <div className="rounded-3xl border border-blue-100 bg-[#F7FBFF] p-7 shadow-sm md:col-span-3 md:p-10">

          <h2 className="text-2xl font-semibold">
            Send us a message
          </h2>

          <p className="mt-2 text-sm text-[#718397]">
            Fill in the details below.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">

            <div>
              <label className="mb-2 block text-sm font-medium">
                Full Name
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Enter your full name"
                className="w-full rounded-xl border border-blue-100 bg-white px-4 py-4 text-sm outline-none transition focus:border-[#397FB5]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Email Address
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="Enter your email address"
                className="w-full rounded-xl border border-blue-100 bg-white px-4 py-4 text-sm outline-none transition focus:border-[#397FB5]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Subject
              </label>
              <input
                type="text"
                required
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                placeholder="Enter message subject"
                className="w-full rounded-xl border border-blue-100 bg-white px-4 py-4 text-sm outline-none transition focus:border-[#397FB5]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Your Message
              </label>
              <textarea
                required
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Write your message here..."
                className="w-full resize-none rounded-xl border border-blue-100 bg-white px-4 py-4 text-sm outline-none transition focus:border-[#397FB5]"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-full bg-[#102B46] px-8 py-4 text-sm font-semibold text-white transition hover:bg-[#397FB5]"
            >
              Send Message →
            </button>

          </form>
        </div>

      </section>

      {/* Footer */}
<footer className="bg-[#102B46] px-6 py-8 text-center text-sm text-blue-100">
  <a
    href="/"
    className="mb-5 inline-flex rounded-lg bg-white px-4 py-2"
  >
    <img
      src="/images/logo.png"
      alt="Prakritify"
      className="h-10 w-auto object-contain"
    />
  </a>

  <p>© 2026 Prakritify. All rights reserved.</p>
  <p className="mt-2">Wellness, rooted in nature.</p>
</footer>

    </main>
  );
}
