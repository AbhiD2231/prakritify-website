
export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white text-[#102B46]">

      {/* Navigation */}
      <header className="border-b border-blue-100 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a href="/" className="text-2xl font-bold">
            Prakritify<span className="text-[#397FB5]">.</span>
          </a>

          <a href="/" className="text-sm font-semibold text-[#397FB5] hover:text-[#102B46]">
            ← Back to Home
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-gradient-to-br from-[#EAF7FF] via-[#DDF1FF] to-[#BBDFF5] px-6 py-24 text-center">
        <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#397FB5]">
          Get to know us
        </span>

        <h1 className="mx-auto mt-5 max-w-4xl text-5xl font-semibold leading-tight md:text-7xl">
          About <span className="text-[#397FB5]">Prakritify</span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[#526B80] md:text-lg">
          Bringing healthcare discovery, wellness information and
          nature-inspired products together in one place.
        </p>
      </section>

      {/* Our Story */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:py-24">
        <div className="grid items-center gap-12 md:grid-cols-2">

          <div>
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#397FB5]">
              Who We Are
            </span>

            <h2 className="mt-4 text-4xl font-semibold leading-tight">
              Our Story
            </h2>

            <p className="mt-6 leading-8 text-[#526B80]">
              Prakritify is envisioned as a platform that brings healthcare
              discovery and everyday wellness closer together.
            </p>

            <p className="mt-4 leading-8 text-[#526B80]">
              From exploring doctors and clinics to learning about
              health conditions and discovering wellness products,
              our aim is to make information easier to explore.
            </p>
          </div>

          <div className="flex min-h-80 items-center justify-center rounded-3xl bg-gradient-to-br from-[#DDF2FF] to-[#BBDFF5] p-10">
            <div className="text-center">
              <span className="text-7xl">🌿</span>
              <h3 className="mt-6 text-3xl font-semibold">
                Wellness, rooted in nature.
              </h3>
            </div>
          </div>

        </div>
      </section>

      {/* Mission and Vision */}
      <section className="bg-[#F7FBFF] px-6 py-20">
        <div className="mx-auto grid max-w-7xl gap-7 md:grid-cols-2">

          <div className="rounded-3xl border border-blue-100 bg-white p-9 shadow-sm">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EAF7FF] text-3xl">
              🎯
            </div>

            <h2 className="mt-7 text-2xl font-semibold">Our Mission</h2>

            <p className="mt-4 leading-8 text-[#526B80]">
              To make healthcare discovery and wellness information
              more accessible and easier to explore through a
              convenient digital platform.
            </p>
          </div>

          <div className="rounded-3xl border border-blue-100 bg-white p-9 shadow-sm">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EAF7FF] text-3xl">
              🌍
            </div>

            <h2 className="mt-7 text-2xl font-semibold">Our Vision</h2>

            <p className="mt-4 leading-8 text-[#526B80]">
              To build a trusted destination where people can
              discover healthcare services, understand wellness
              options and make more informed choices.
            </p>
          </div>

        </div>
      </section>

      {/* Core Values */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:py-24">
        <div className="mb-12 text-center">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#397FB5]">
            What Guides Us
          </span>

          <h2 className="mt-4 text-4xl font-semibold">
            Our Core Values
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: "💙",
              title: "Care",
              description: "Keeping people's wellbeing at the heart of our platform."
            },
            {
              icon: "🤝",
              title: "Trust",
              description: "Promoting clear and responsible health information."
            },
            {
              icon: "🌱",
              title: "Wellness",
              description: "Encouraging awareness of everyday health and wellbeing."
            },
            {
              icon: "✨",
              title: "Simplicity",
              description: "Making healthcare discovery easier to navigate."
            }
          ].map((value) => (
            <div
              key={value.title}
              className="rounded-3xl border border-blue-100 bg-[#F7FBFF] p-7 transition hover:-translate-y-2 hover:shadow-lg"
            >
              <span className="text-4xl">{value.icon}</span>

              <h3 className="mt-5 text-xl font-semibold">
                {value.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-[#718397]">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#102B46] px-6 py-8 text-center text-sm text-blue-100">
        <p>© 2026 Prakritify. All rights reserved.</p>
        <p className="mt-2">Wellness, rooted in nature.</p>
      </footer>

    </main>
  );
}
