
import Link from "next/link";

const pillars = [
  {
    number: "01",
    title: "Functional Medicine",
    subtitle: "Understanding the bigger picture",
    description:
      "We look beyond individual symptoms and consider the interconnected factors that influence health and well-being. Our approach focuses on understanding possible root causes and supporting the body through thoughtful lifestyle interventions.",
    icon: "✳",
  },
  {
    number: "02",
    title: "Ayurveda",
    subtitle: "Traditional wisdom, thoughtfully applied",
    description:
      "We draw on the principles of Ayurveda and its traditional understanding of balance, daily routines and individual well-being, alongside modern scientific perspectives.",
    icon: "❋",
  },
  {
    number: "03",
    title: "Nutrition",
    subtitle: "Building better habits through food",
    description:
      "Nutrition is an important part of long-term well-being. We emphasise thoughtful food choices and practical dietary habits that can support individual health goals.",
    icon: "❧",
  },
  {
    number: "04",
    title: "Exercise",
    subtitle: "Making movement part of everyday life",
    description:
      "Regular physical activity plays an important role in overall wellness. We recognise the value of suitable movement and consistent exercise as part of a balanced lifestyle.",
    icon: "↗",
  },
  {
    number: "05",
    title: "Yoga",
    subtitle: "Connecting body and mind",
    description:
      "Yoga brings together movement, breathing and mindfulness. It can form a meaningful part of a balanced approach to physical and mental well-being.",
    icon: "◎",
  },
];

const principles = [
  {
    title: "Evidence-informed thinking",
    description:
      "Our protocols draw on scientific research, clinical trials and real-world clinical observations.",
  },
  {
    title: "Collective clinical experience",
    description:
      "We value the knowledge and experience of doctors, healthcare practitioners and therapists from diverse systems of medicine.",
  },
  {
    title: "Personalised perspectives",
    description:
      "We recognise that health needs differ from person to person and support thoughtful approaches suited to individual needs.",
  },
];

export default function ApproachPage() {
  return (
    <main className="min-h-screen bg-[#F7FBFF] text-[#102B46]">
      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-[#DCEAF4] bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link href="/" className="text-2xl font-bold tracking-tight">
            Prakritify<span className="text-[#397FB5]">.</span>
          </Link>

          <nav className="hidden items-center gap-7 text-sm font-medium md:flex">
            <Link href="/" className="hover:text-[#397FB5]">Home</Link>
            <Link href="/about" className="hover:text-[#397FB5]">About</Link>
            <Link href="/approach" className="text-[#397FB5]">Our Approach</Link>
            <Link href="/conditions" className="hover:text-[#397FB5]">Conditions</Link>
            <Link href="/products" className="hover:text-[#397FB5]">Products</Link>
            <Link href="/contact" className="hover:text-[#397FB5]">Contact</Link>
          </nav>

          <Link
            href="/contact"
            className="rounded-full bg-[#102B46] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#397FB5]"
          >
            Get in Touch
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#EAF7FF] via-[#F7FBFF] to-[#DDF1FF]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 md:grid-cols-2 md:py-32">
          <div>
            <span className="mb-6 inline-block rounded-full border border-[#BBDFF5] bg-white/70 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[#397FB5]">
              The Prakritify Philosophy
            </span>

            <h1 className="text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
              A more integrated approach to{" "}
              <span className="text-[#397FB5]">better health.</span>
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-8 text-[#526B80]">
              We bring together Functional Medicine, Ayurveda, Nutrition,
              Exercise and Yoga to develop holistic, evidence-informed
              approaches to lifestyle-related health conditions.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="#our-pillars"
                className="rounded-full bg-[#102B46] px-7 py-3.5 font-semibold text-white transition hover:bg-[#397FB5]"
              >
                Explore Our Approach
              </Link>
              <Link
                href="/about"
                className="rounded-full border border-[#BBDFF5] bg-white px-7 py-3.5 font-semibold text-[#102B46] transition hover:border-[#397FB5]"
              >
                About Prakritify
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-5 rounded-[3rem] bg-[#BBDFF5]/40 blur-2xl" />
            <div className="relative rounded-[2.5rem] border border-white bg-white/80 p-8 shadow-xl md:p-12">
              <div className="grid grid-cols-2 gap-4">
                {pillars.map((pillar) => (
                  <div
                    key={pillar.number}
                    className={`rounded-2xl border border-[#DCEAF4] bg-[#F7FBFF] p-5 ${
                      pillar.number === "05" ? "col-span-2" : ""
                    }`}
                  >
                    <span className="text-3xl text-[#397FB5]">
                      {pillar.icon}
                    </span>
                    <p className="mt-3 text-sm font-bold">
                      {pillar.title}
                    </p>
                    <p className="mt-1 text-xs text-[#718397]">
                      {pillar.number}
                    </p>
                  </div>
                ))}
              </div>
              <p className="mt-7 text-center text-sm font-medium text-[#526B80]">
                Five complementary pillars. One holistic perspective.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="mx-auto max-w-5xl px-6 py-24 text-center">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#397FB5]">
          Our Philosophy
        </span>
        <h2 className="mt-5 text-3xl font-semibold leading-tight md:text-5xl">
          Health is more than treating individual symptoms.
        </h2>
        <p className="mx-auto mt-7 max-w-3xl text-lg leading-9 text-[#526B80]">
          We believe in exploring the factors that influence overall health
          and well-being. By combining traditional wisdom, modern science
          and practical lifestyle interventions, we aim to make thoughtful
          approaches to better health more accessible.
        </p>
      </section>

      {/* Five Pillars */}
      <section id="our-pillars" className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#397FB5]">
              Five Pillars
            </span>
            <h2 className="mt-4 text-3xl font-semibold md:text-5xl">
              Different disciplines. A shared vision.
            </h2>
            <p className="mt-5 leading-8 text-[#718397]">
              Each pillar brings a different perspective to a more
              comprehensive approach to health and well-being.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {pillars.map((pillar) => (
              <article
                key={pillar.number}
                className="group rounded-3xl border border-[#DCEAF4] bg-[#F7FBFF] p-8 transition duration-300 hover:-translate-y-2 hover:border-[#BBDFF5] hover:shadow-xl"
              >
                <div className="flex items-center justify-between">
                  <span className="text-4xl text-[#397FB5]">
                    {pillar.icon}
                  </span>
                  <span className="text-sm font-bold tracking-widest text-[#A7BDCE]">
                    {pillar.number}
                  </span>
                </div>
                <h3 className="mt-7 text-2xl font-semibold">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm font-semibold text-[#397FB5]">
                  {pillar.subtitle}
                </p>
                <p className="mt-5 text-sm leading-7 text-[#718397]">
                  {pillar.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Evidence and experience */}
      <section className="bg-gradient-to-br from-[#EAF7FF] to-[#F7FBFF] py-24">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 md:grid-cols-2 md:items-center">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#397FB5]">
              Our Foundation
            </span>
            <h2 className="mt-5 text-3xl font-semibold leading-tight md:text-5xl">
              Guided by research. Informed by experience.
            </h2>
            <p className="mt-7 leading-8 text-[#526B80]">
              Our protocols are shaped by scientific research, clinical
              trials and real-world clinical observations. We value the
              collective experience of healthcare professionals from
              different disciplines.
            </p>
            <p className="mt-5 leading-8 text-[#526B80]">
              Our aim is to bring these perspectives together in a thoughtful,
              practical and evidence-informed way.
            </p>
          </div>

          <div className="space-y-5">
            {principles.map((item, index) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white bg-white p-7 shadow-sm"
              >
                <div className="flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EAF7FF] font-bold text-[#397FB5]">
                    0{index + 1}
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold">{item.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-[#718397]">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-5xl rounded-[2.5rem] bg-[#102B46] px-8 py-16 text-center text-white md:px-16">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#BBDFF5]">
            Discover Prakritify
          </span>
          <h2 className="mt-5 text-3xl font-semibold leading-tight md:text-5xl">
            A thoughtful path towards long-term well-being.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl leading-8 text-[#D4E5F2]">
            Explore our philosophy, learn about our products and discover
            a more integrated perspective on health.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link
              href="/about"
              className="rounded-full bg-white px-7 py-3.5 font-semibold text-[#102B46] transition hover:bg-[#DDF1FF]"
            >
              About Us
            </Link>
            <Link
              href="/products"
              className="rounded-full border border-white/40 px-7 py-3.5 font-semibold text-white transition hover:bg-white/10"
            >
              Explore Products
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#DCEAF4] bg-white px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 text-sm text-[#718397] md:flex-row">
          <p>© {new Date().getFullYear()} Prakritify. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/about" className="hover:text-[#397FB5]">About</Link>
            <Link href="/approach" className="hover:text-[#397FB5]">Our Approach</Link>
            <Link href="/contact" className="hover:text-[#397FB5]">Contact</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
