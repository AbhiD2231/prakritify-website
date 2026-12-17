
import Image from "next/image";
import ExpertProfiles from "./ExpertProfiles";

const approaches = [
  {
    number: "01",
    icon: "🩺",
    title: "Functional Medicine",
    description:
      "Explore health concerns through a broader understanding of individual health, lifestyle and factors that may contribute to them.",
  },
  {
    number: "02",
    icon: "🌿",
    title: "Ayurveda",
    description:
      "Bring traditional Ayurvedic knowledge and wellness practices into a thoughtful, integrated approach to health.",
  },
  {
    number: "03",
    icon: "🥗",
    title: "Nutrition",
    description:
      "Recognise the role of balanced nutrition and appropriate dietary choices in supporting everyday health.",
  },
  {
    number: "04",
    icon: "🏃",
    title: "Exercise",
    description:
      "Include appropriate physical activity and movement as part of a comprehensive lifestyle approach.",
  },
  {
    number: "05",
    icon: "🧘",
    title: "Yoga",
    description:
      "Explore yoga practices that support physical activity, balance and overall well-being.",
  },
];

const values = [
  {
    icon: "🔬",
    title: "Evidence-informed",
    description:
      "We value scientific research, clinical trials and real-world clinical observations.",
  },
  {
    icon: "🤝",
    title: "Integrated thinking",
    description:
      "We bring together knowledge and experience from diverse systems of healthcare.",
  },
  {
    icon: "💙",
    title: "Personalised care",
    description:
      "We recognise that individual health needs and circumstances can differ.",
  },
  {
    icon: "✨",
    title: "Quality and care",
    description:
      "We emphasise thoughtful ingredient selection and quality-driven product development.",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white text-[#102B46]">

      {/* Navigation */}
      <header className="sticky top-0 z-40 border-b border-blue-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a href="/" className="flex items-center">
  <Image
    src="/images/logo.png"
    alt="Prakritify"
    width={190}
    height={70}
    priority
    className="h-10 w-auto object-contain"
  />
</a>

          <a
            href="/"
            className="rounded-full border border-blue-100 px-5 py-2.5 text-sm font-semibold text-[#397FB5] transition hover:bg-[#EAF7FF]"
          >
            ← Back to Home
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#EAF7FF] via-[#DDF1FF] to-[#BBDFF5] px-6 py-24 md:py-32">
        <div className="absolute -right-24 top-0 h-80 w-80 rounded-full bg-white/40 blur-3xl" />
        <div className="absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-[#80BCE0]/20 blur-3xl" />

        <div className="relative mx-auto max-w-5xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#397FB5]">
            About Prakritify
          </span>

          <h1 className="mt-6 text-5xl font-semibold leading-tight tracking-tight md:text-7xl">
            A more thoughtful approach
            <span className="block text-[#397FB5]">
              to better health.
            </span>
          </h1>

          <p className="mx-auto mt-7 max-w-3xl text-base leading-8 text-[#526B80] md:text-lg">
            Integrating functional medicine, Ayurveda, nutrition,
            exercise and yoga through holistic, evidence-informed
            approaches to health and long-term well-being.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <a
              href="/#healthcare"
              className="rounded-full bg-[#102B46] px-8 py-4 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-1 hover:bg-[#397FB5]"
            >
              Explore Healthcare
            </a>

            <a
              href="/products"
              className="rounded-full border border-white bg-white/70 px-8 py-4 text-sm font-semibold text-[#102B46] transition hover:bg-white"
            >
              Explore Products
            </a>
          </div>
        </div>
      </section>

      {/* About and philosophy */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-2">

          <div>
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#397FB5]">
              Who We Are
            </span>

            <h2 className="mt-5 text-4xl font-semibold leading-tight md:text-5xl">
              Bringing different healthcare perspectives together.
            </h2>

            <p className="mt-7 leading-8 text-[#526B80]">
              At Prakritify, we bring together the best of Functional
              Medicine, Ayurveda, Nutrition, Exercise and Yoga to
              develop holistic, evidence-informed protocols for
              lifestyle-related health conditions.
            </p>

           <p className="mt-5 leading-8 text-[#526B80]">
  Our approach emphasises addressing the root causes of
  health concerns and exploring conservative, less-invasive
  solutions wherever appropriate, rather than relying
  unnecessarily on strong medications.
</p>

            <p className="mt-5 leading-8 text-[#526B80]">
              We believe in supporting the body's natural ability
              to heal and restore balance through a thoughtful
              combination of nutrition, lifestyle interventions,
              traditional wisdom and modern science.
            </p>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-[2rem] shadow-xl">
              <Image
                src="/images/logo.png"
                alt="Prakritify brand identity"
                width={600}
                height={500}
                className="h-[350px] w-full bg-[#F3F9FC] object-contain p-12 md:h-[470px]"
              />
            </div>

            <div className="absolute -bottom-6 left-5 right-5 rounded-2xl border border-blue-50 bg-white p-5 shadow-xl md:left-10 md:right-10">
              <p className="text-sm font-semibold text-[#102B46]">
                Our philosophy
              </p>
              <p className="mt-2 text-sm leading-6 text-[#718397]">
                Traditional wisdom, modern research and
                comprehensive approaches to wellness.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Integrated healthcare approach */}
      <section className="bg-[#F4F9FC] px-6 py-20 md:py-28">
        <div className="mx-auto max-w-7xl">

          <div className="mx-auto mb-14 max-w-3xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#397FB5]">
              Our Integrated Approach
            </span>

            <h2 className="mt-5 text-4xl font-semibold md:text-5xl">
              Different perspectives.
              <span className="block text-[#397FB5]">
                One holistic vision.
              </span>
            </h2>

            <p className="mt-5 leading-8 text-[#718397]">
              We bring together different healthcare and lifestyle
              disciplines to develop comprehensive approaches
              to health and well-being.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {approaches.map((item) => (
              <article
                key={item.number}
                className="group rounded-3xl border border-blue-100 bg-white p-6 transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="flex items-center justify-between">
                  <span className="text-4xl">{item.icon}</span>
                  <span className="text-xs font-bold text-[#A7C6DB]">
                    {item.number}
                  </span>
                </div>

                <h3 className="mt-7 text-lg font-semibold">
                  {item.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-[#718397]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>

        </div>
      </section>



{/* Integrative Team of Experts */}
<ExpertProfiles />




      {/* Research and clinical experience */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:py-28 lg:grid-cols-2">

        <div className="order-2 lg:order-1">
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-3xl bg-[#EAF7FF] p-7">
              <span className="text-4xl">🔬</span>
              <h3 className="mt-5 font-semibold">Scientific Research</h3>
              <p className="mt-2 text-sm leading-6 text-[#718397]">
                Research-informed healthcare approaches.
              </p>
            </div>

            <div className="mt-10 rounded-3xl bg-[#DDF1FF] p-7">
              <span className="text-4xl">📋</span>
              <h3 className="mt-5 font-semibold">Clinical Trials</h3>
              <p className="mt-2 text-sm leading-6 text-[#718397]">
                Learning from clinical trial findings.
              </p>
            </div>

            <div className="rounded-3xl bg-[#DDF1FF] p-7">
              <span className="text-4xl">👩‍⚕️</span>
              <h3 className="mt-5 font-semibold">Clinical Experience</h3>
              <p className="mt-2 text-sm leading-6 text-[#718397]">
                Real-world clinical observations.
              </p>
            </div>

            <div className="mt-10 rounded-3xl bg-[#EAF7FF] p-7">
              <span className="text-4xl">🤝</span>
              <h3 className="mt-5 font-semibold">Expertise</h3>
              <p className="mt-2 text-sm leading-6 text-[#718397]">
                Experience across diverse systems of medicine.
              </p>
            </div>
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#397FB5]">
            Research and Experience
          </span>

          <h2 className="mt-5 text-4xl font-semibold leading-tight md:text-5xl">
            Informed by research.
            <span className="block text-[#397FB5]">
              Guided by experience.
            </span>
          </h2>

          <p className="mt-7 leading-8 text-[#526B80]">
            Our protocols are shaped by scientific research,
            clinical trials and real-world clinical observations,
            drawing on the collective experience of doctors,
            healthcare practitioners and therapists from
            diverse systems of medicine.
          </p>

          <p className="mt-5 leading-8 text-[#526B80]">
            By bringing these perspectives together, we aim
            to develop practical and comprehensive approaches
            that consider individual health needs.
          </p>
        </div>

      </section>

      {/* Product quality */}
      <section className="bg-[#EAF7FF] px-6 py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">

          <div>
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#397FB5]">
              Product Development
            </span>

            <h2 className="mt-5 text-4xl font-semibold leading-tight md:text-5xl">
              Quality at every step.
              <span className="block text-[#397FB5]">
                Care in every detail.
              </span>
            </h2>

            <p className="mt-7 leading-8 text-[#526B80]">
              The same scientific rigour guides the development
              of our products. We focus on carefully selected,
              high-quality ingredients, advanced manufacturing
              facilities and stringent quality testing to
              maintain standards of safety, purity and consistency.
            </p>

            <p className="mt-5 leading-8 text-[#526B80]">
              Our confidence is strengthened by the encouraging
              results and practical experiences observed among
              patients using our formulations.
            </p>

            <a
              href="/products"
              className="mt-8 inline-flex rounded-full bg-[#102B46] px-8 py-4 text-sm font-semibold text-white transition hover:bg-[#397FB5]"
            >
              Explore Our Products →
            </a>
          </div>

          <div className="rounded-[2rem] border border-white bg-white p-8 shadow-lg md:p-12">
            <div className="grid grid-cols-2 gap-6">
              {[
                ["🌿", "Ingredient Selection"],
                ["🏭", "Manufacturing"],
                ["🔍", "Quality Testing"],
                ["🛡️", "Safety Standards"],
              ].map(([icon, title]) => (
                <div key={title} className="rounded-2xl bg-[#F4F9FC] p-5">
                  <span className="text-3xl">{icon}</span>
                  <h3 className="mt-4 text-sm font-semibold">
                    {title}
                  </h3>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* Mission and vision */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:py-28">
        <div className="mb-12 text-center">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#397FB5]">
            Our Purpose
          </span>
          <h2 className="mt-4 text-4xl font-semibold md:text-5xl">
            Our Mission & Vision
          </h2>
        </div>

        <div className="grid gap-7 md:grid-cols-2">
          <div className="rounded-3xl bg-[#EAF7FF] p-9 md:p-11">
            <span className="text-4xl">🎯</span>
            <h3 className="mt-6 text-2xl font-semibold">Our Mission</h3>
            <p className="mt-5 leading-8 text-[#526B80]">
              To make effective, practical and personalised
              approaches to better health and long-term
              well-being more accessible.
            </p>
          </div>

          <div className="rounded-3xl bg-[#102B46] p-9 text-white md:p-11">
            <span className="text-4xl">🌍</span>
            <h3 className="mt-6 text-2xl font-semibold">Our Vision</h3>
            <p className="mt-5 leading-8 text-blue-100">
              To bring together traditional wisdom, modern
              research, clinical experience and quality-driven
              product development in a comprehensive approach
              to better health.
            </p>
          </div>
        </div>
      </section>

      {/* Core values */}
      <section className="bg-[#F4F9FC] px-6 py-20 md:py-24">
        <div className="mx-auto max-w-7xl">

          <div className="mb-12 text-center">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#397FB5]">
              What Guides Us
            </span>

            <h2 className="mt-4 text-4xl font-semibold md:text-5xl">
              Our Core Values
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <article
                key={value.title}
                className="rounded-3xl border border-blue-100 bg-white p-7 transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <span className="text-4xl">{value.icon}</span>

                <h3 className="mt-5 text-xl font-semibold">
                  {value.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#718397]">
                  {value.description}
                </p>
              </article>
            ))}
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#102B46] px-6 py-10 text-center text-sm text-blue-100">
        <a href="/" className="inline-flex items-center">
  <Image
    src="/images/logo.png"
    alt="Prakritify"
    width={190}
    height={70}
    className="h-12 w-auto object-contain"
  />
</a>

        <p className="mt-4">
          Integrating science, traditional wisdom and lifestyle for better health.
        </p>

        <p className="mt-6 text-xs text-blue-200/70">
          © 2026 Prakritify. All rights reserved.
        </p>
      </footer>

    </main>
  );
}
