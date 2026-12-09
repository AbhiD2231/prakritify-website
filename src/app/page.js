
import Image from "next/image";


const products = [
  {
    name: "Seabuckthorn Oil",
    subtitle: "Daily wellness support",
    image: "/products/seabuckthorn.png",
    tag: "POPULAR",
    price: 1300,
  },
  {
    name: "Bone Health",
    subtitle: "Calcium + D3 + K2",
    image: "/products/bonehealth.png",
    tag: "WELLNESS",
    price: 525,
  },
  {
    name: "Vitamin D3 + K2",
    subtitle: "Essential vitamin support",
    image: "/products/vitamin%20bcomplex.png",
    tag: "ESSENTIAL",
    price: null,
  },
  {
    name: "Diabetes Health",
    subtitle: "Liposomal Berberine",
    image: "/products/diabetese.png",
    tag: "WELLNESS",
    price: 700,
  },
  {
    name: "Liver Detox",
    subtitle: "Liver Care",
    image: "/products/liver%20detox.png",
    tag: "HERBAL CARE",
    price: 600,
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-[#102B46]">
      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-blue-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="/" className="flex items-center gap-3">
            <Image
              src="/images/logo.png"
              alt="Prakritify logo"
              width={155}
              height={65}
              className="h-12 w-auto object-contain"
              priority
            />
          </a>

          <nav className="hidden items-center gap-6 text-sm font-medium lg:flex">
  <a href="/" className="hover:text-[#397FB5]">Home</a>
  <a href="/doctors" className="hover:text-[#397FB5]">Doctors</a>
  <a href="/treatments" className="hover:text-[#397FB5]">Treatments</a>
  <a href="/blog" className="hover:text-[#397FB5]">Health Blog</a>
  <a href="/products" className="hover:text-[#397FB5]">Products</a>
  <a href="#conditions" className="hover:text-[#397FB5]">
  Conditions
</a>
  <a href="/about" className="hover:text-[#397FB5]">About Us</a>
  <a href="/contact" className="hover:text-[#397FB5]">Contact</a>
</nav>

          <a
            href="#products"
            className="rounded-full bg-[#102B46] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#397FB5]"
          >
            Shop Now
          </a>
              </div>

      {/* Mobile Navigation */}
      <div className="border-t border-blue-100 bg-white px-4 py-3 lg:hidden">
        <nav className="flex gap-6 overflow-x-auto whitespace-nowrap text-sm font-medium">
          <a href="/" className="text-[#102B46]">Home</a>
          <a href="/doctors" className="text-[#102B46]">Doctors</a>
          <a href="/clinics" className="text-[#102B46]">Clinics</a>
          <a href="/treatments" className="text-[#102B46]">Treatments</a>
          <a href="/blog" className="text-[#102B46]">Health Blog</a>
          <a href="/products" className="text-[#102B46]">Products</a>
          <a href="#about" className="text-[#102B46]">About Us</a>
          <a href="/contact" className="text-[#102B46]">Contact</a>
        </nav>
      </div>
    </header>



{/* Hero - Minimal Premium Product Showcase */}
<section
  id="home"
  className="overflow-hidden bg-[#F3F9FC] px-6 py-16 md:py-24"
>
  <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">

    {/* Left side */}
    <div>
      <span className="inline-flex rounded-full border border-[#D5E8F4] bg-white px-4 py-2 text-xs font-bold uppercase tracking-widest text-[#397FB5]">
        The Prakritify Collection
      </span>

      <h1 className="mt-7 text-5xl font-semibold leading-tight tracking-tight text-[#102B46] md:text-6xl">
        Good health starts with
        <span className="block text-[#397FB5]">
          thoughtful choices.
        </span>
      </h1>

      <p className="mt-6 max-w-md text-base leading-8 text-[#64798A]">
        Discover our wellness collection and explore products
        for your everyday lifestyle.
      </p>

      <div className="mt-8 flex flex-wrap gap-4">
        <a
          href="/products"
          className="rounded-full bg-[#102B46] px-8 py-4 text-sm font-semibold text-white shadow-md transition hover:-translate-y-1 hover:bg-[#397FB5]"
        >
          Explore Collection →
        </a>

        <a
          href="/about"
          className="rounded-full border border-[#C8DCE9] bg-white px-8 py-4 text-sm font-semibold text-[#102B46] transition hover:bg-[#EAF7FF]"
        >
          Our Story
        </a>
      </div>

      <div className="mt-10 border-t border-[#D9E8F0] pt-6 text-xs font-medium text-[#64798A]">
        Nature-inspired wellness · Thoughtful product collection
      </div>
    </div>

    {/* Right side: Five product images only */}
    <div className="rounded-[30px] bg-[#E5F1F7] p-4 shadow-xl sm:p-6">
      <div className="grid grid-cols-2 gap-4">

        <div className="row-span-2 flex min-h-[340px] items-center justify-center overflow-hidden rounded-2xl bg-white p-3 sm:min-h-[440px]">
          <Image
            src={products[0].image}
            alt={products[0].name}
            width={500}
            height={600}
            priority
            className="h-full w-full object-contain transition duration-500 hover:scale-105"
          />
        </div>

        {products.slice(1).map((product) => (
          <div
            key={product.name}
            className="flex min-h-[155px] items-center justify-center overflow-hidden rounded-2xl bg-white p-3 sm:min-h-[210px]"
          >
            <Image
              src={product.image}
              alt={product.name}
              width={300}
              height={300}
              className="h-full w-full object-contain transition duration-500 hover:scale-105"
            />
          </div>
        ))}

      </div>
    </div>

  </div>
</section>




      
{/* Healthcare Services */}
<section id="healthcare" className="bg-white px-6 py-24">
  <div className="mx-auto max-w-7xl">

    <div className="mb-12 text-center">
      <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#397FB5]">
        Healthcare Services
      </span>

      <h2 className="mt-4 text-4xl font-semibold tracking-tight text-[#102B46] md:text-5xl">
        Find the Right Care for You
      </h2>

      <p className="mx-auto mt-4 max-w-xl leading-7 text-[#718397]">
        Explore healthcare services and take the next step towards better health with confidence.
      </p>
    </div>

    <div className="flex w-full justify-center">
      <a
        href="/doctors"
        className="group flex w-full max-w-3xl flex-col items-start rounded-3xl border border-blue-100 bg-[#EAF7FF] p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl md:p-10"
      >
        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-3xl shadow-sm">
          🩺
        </div>

        <h3 className="text-2xl font-semibold text-[#102B46]">
          Find Doctors
        </h3>

        <p className="mt-3 leading-7 text-[#526B80]">
          Discover doctors across different specialities and explore healthcare options.
        </p>

        <span className="mt-7 font-semibold text-[#397FB5]">
          Explore Doctors →
        </span>
      </a>
    </div>

  </div>
</section>


      {/* Trust strip */}
      <section className="border-b border-blue-100 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 px-6 py-7 text-center sm:grid-cols-3">
          <p className="text-sm font-medium text-[#526B80]">Nature-inspired wellness</p>
          <p className="text-sm font-medium text-[#526B80]">Thoughtfully selected products</p>
          <p className="text-sm font-medium text-[#526B80]">Wellness for everyday living</p>
        </div>
      </section>


{/* Why Choose Prakritify */}
<section id="conditions" className="bg-[#F7FBFF] px-6 py-20 md:py-24">
  <div className="mx-auto max-w-7xl">

    <div className="mb-14 text-center">
      <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#397FB5]">
        The Prakritify difference
      </span>

      <h2 className="mt-4 text-4xl font-semibold tracking-tight text-[#102B46] md:text-5xl">
        Healthcare made simpler
      </h2>

      <p className="mx-auto mt-4 max-w-2xl leading-8 text-[#718397]">
        A convenient place to explore healthcare services, discover
        care options and learn more about everyday wellness.
      </p>
    </div>

    <div className="grid gap-7 md:grid-cols-3">

      {[
        {
          icon: "🩺",
          title: "Explore Healthcare",
          description: "Discover doctors, clinics and different healthcare specialities."
        },
        {
          icon: "💙",
          title: "Discover Care Options",
          description: "Explore available healthcare categories and understand your options."
        },
        {
          icon: "🌿",
          title: "Everyday Wellness",
          description: "Explore wellness products and helpful health-related information."
        }
      ].map((item) => (
        <div
          key={item.title}
          className="rounded-3xl border border-blue-100 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
        >
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EAF7FF] text-3xl">
            {item.icon}
          </div>

          <h3 className="mt-7 text-xl font-semibold text-[#102B46]">
            {item.title}
          </h3>

          <p className="mt-3 leading-7 text-[#718397]">
            {item.description}
          </p>
        </div>
      ))}

    </div>
  </div>
</section>


      {/* Products */}
      <section id="products" className="mx-auto max-w-7xl px-6 py-20 md:py-28">
        <div className="mb-12 text-center">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#397FB5]">
            Our collection
          </span>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
            Explore our products
          </h2>
          <p className="mx-auto mt-4 max-w-xl leading-7 text-[#718397]">
            Find products selected to complement different aspects of your
            everyday wellness journey.
          </p>
        </div>

        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <article
              key={product.name}
              className="group overflow-hidden rounded-3xl border border-blue-100 bg-white transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="relative flex h-72 items-center justify-center overflow-hidden bg-[#EFF8FD] p-7">
                <span className="absolute left-5 top-5 rounded-full bg-white px-4 py-2 text-[10px] font-bold tracking-widest text-[#397FB5]">
                  {product.tag}
                </span>
                <Image
                  src={product.image}
                  alt={product.name}
                  width={400}
                  height={400}
                  className="h-full w-full object-contain transition duration-500 group-hover:scale-105"
                />
              </div>

              <div className="p-6">
                <h3 className="text-xl font-semibold">{product.name}</h3>
                <p className="mt-2 text-sm text-[#718397]">{product.subtitle}</p>

{product.price !== null && (
  <p className="mt-3 text-xl font-bold text-[#102B46]">
    ₹{product.price.toLocaleString("en-IN")}
  </p>
)}

                <a
                  href="#contact"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#397FB5] transition group-hover:gap-4"
                >
                  Explore product <span>→</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>


{/* Conditions We Address */}
<section className="bg-[#F7FBFF] px-6 py-20 md:py-24">
  <div className="mx-auto max-w-7xl">

    <div className="mb-12 text-center">
      <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#397FB5]">
        Our Healthcare Focus
      </span>

      <h2 className="mt-4 text-4xl font-semibold tracking-tight text-[#102B46] md:text-5xl">
        Conditions We Address
      </h2>

      <p className="mx-auto mt-4 max-w-2xl leading-8 text-[#718397]">
        Explore our healthcare focus areas and discover information
        and care options for different health conditions.
      </p>
    </div>

    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

      {[
        {
          name: "General Wellness",
          icon: "🌿",
          description: "Explore everyday health and wellness support."
        },
        {
          name: "Metabolic Issues",
          icon: "💙",
          description: "Explore information about metabolic health."
        },
        {
          name: "Gut Health",
          icon: "🌱",
          description: "Discover information focused on digestive wellness."
        },
        {
          name: "Osteoarthritis",
          icon: "🦴",
          description: "Explore information about joint and bone health."
        },
        {
          name: "Infertility",
          icon: "🤍",
          description: "Explore reproductive health information and care options."
        }
      ].map((condition) => (
        <div
          key={condition.name}
          className="group rounded-3xl border border-blue-100 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
        >
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EAF7FF] text-3xl transition group-hover:bg-[#DDF2FF]">
            {condition.icon}
          </div>

          <h3 className="mt-6 text-xl font-semibold text-[#102B46]">
            {condition.name}
          </h3>

          <p className="mt-3 text-sm leading-7 text-[#718397]">
            {condition.description}
          </p>
        </div>
      ))}

    </div>
  </div>
</section>


{/* How Prakritify Works */}
<section className="bg-white px-6 py-20 md:py-24">
  <div className="mx-auto max-w-7xl">

    <div className="mb-14 text-center">
      <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#397FB5]">
        Simple and convenient
      </span>

      <h2 className="mt-4 text-4xl font-semibold text-[#102B46] md:text-5xl">
        How Prakritify Works
      </h2>

      <p className="mx-auto mt-4 max-w-2xl leading-8 text-[#718397]">
        Your journey towards discovering healthcare and wellness
        options starts with a few simple steps.
      </p>
    </div>

    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">

      {[
        {
          number: "01",
          icon: "🔍",
          title: "Explore Services",
          description: "Browse doctors, clinics and healthcare categories."
        },
        {
          number: "02",
          icon: "🩺",
          title: "Discover Care",
          description: "Explore healthcare professionals and available care options."
        },
        {
          number: "03",
          icon: "📖",
          title: "Learn & Understand",
          description: "Read useful health information and wellness articles."
        },
        {
          number: "04",
          icon: "🌿",
          title: "Explore Wellness",
          description: "Discover products selected for everyday wellness."
        }
      ].map((step) => (
        <div
          key={step.number}
          className="relative rounded-3xl border border-blue-100 bg-[#F7FBFF] p-7 transition duration-300 hover:-translate-y-2 hover:shadow-xl"
        >
          <span className="text-sm font-bold tracking-widest text-[#397FB5]">
            STEP {step.number}
          </span>

          <div className="mt-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-3xl shadow-sm">
            {step.icon}
          </div>

          <h3 className="mt-6 text-xl font-semibold text-[#102B46]">
            {step.title}
          </h3>

          <p className="mt-3 text-sm leading-7 text-[#718397]">
            {step.description}
          </p>
        </div>
      ))}

    </div>
  </div>
</section>



{/* Health & Wellness Blog */}
<section className="bg-[#F7FBFF] px-6 py-20 md:py-24">
  <div className="mx-auto max-w-7xl">

    <div className="mb-12 text-center">
      <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#397FB5]">
        Knowledge & Wellness
      </span>

      <h2 className="mt-4 text-4xl font-semibold text-[#102B46] md:text-5xl">
        Health & Wellness Insights
      </h2>

      <p className="mx-auto mt-4 max-w-2xl leading-8 text-[#718397]">
        Explore informative articles and discover useful insights
        about health, lifestyle and everyday wellness.
      </p>
    </div>

    <div className="grid gap-7 md:grid-cols-3">

      {[
        {
          category: "GENERAL WELLNESS",
          icon: "🌿",
          title: "Building Healthy Everyday Habits",
          description: "Explore simple lifestyle habits that support overall wellbeing."
        },
        {
          category: "GUT HEALTH",
          icon: "🌱",
          title: "Understanding Your Gut Health",
          description: "Learn about digestion and the importance of digestive health."
        },
        {
          category: "JOINT HEALTH",
          icon: "🦴",
          title: "Understanding Joint Health",
          description: "Discover general information about joint health and mobility."
        }
      ].map((article) => (
        <article
          key={article.title}
          className="overflow-hidden rounded-3xl border border-blue-100 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
        >
          <div className="flex h-48 items-center justify-center bg-gradient-to-br from-[#DDF2FF] to-[#BBDFF5]">
            <span className="text-6xl">{article.icon}</span>
          </div>

          <div className="p-7">
            <span className="text-xs font-bold tracking-wider text-[#397FB5]">
              {article.category}
            </span>

            <h3 className="mt-4 text-xl font-semibold text-[#102B46]">
              {article.title}
            </h3>

            <p className="mt-3 text-sm leading-7 text-[#718397]">
              {article.description}
            </p>
          </div>
        </article>
      ))}

    </div>
  </div>
</section>



      {/* About */}
      <section id="about" className="bg-[#EAF7FF] px-6 py-20 md:py-24">
        <div className="mx-auto max-w-4xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#397FB5]">
            About Prakritify
          </span>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
            A thoughtful approach to wellness
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[#526B80]">
            At Prakritify, we bring together nature-inspired products and a
            thoughtful approach to everyday wellness. Explore our collection
            and find what suits your lifestyle.
          </p>
          <a
            href="#products"
            className="mt-8 inline-block rounded-full bg-[#102B46] px-8 py-4 text-sm font-semibold text-white transition hover:bg-[#397FB5]"
          >
            Discover the Collection
          </a>
        </div>
      </section>

      
{/* Footer */}
<footer id="contact" className="bg-[#102B46] px-6 pt-16 pb-8 text-white">
  <div className="mx-auto max-w-7xl">

    <div className="grid gap-12 border-b border-white/15 pb-12 md:grid-cols-4">

      <div>
        <h2 className="text-3xl font-bold">
          Prakritify<span className="text-[#79BCEB]">.</span>
        </h2>

        <p className="mt-4 max-w-xs text-sm leading-7 text-blue-100">
          Bringing healthcare discovery and everyday wellness
          together in one place.
        </p>
      </div>

      <div>
        <h3 className="text-lg font-semibold">Quick Links</h3>
        <ul className="mt-5 space-y-3 text-sm text-blue-100">
          <li><a href="/" className="hover:text-white">Home</a></li>
          <li><a href="/doctors" className="hover:text-white">Find Doctors</a></li>
          <li><a href="/clinics" className="hover:text-white">Find Clinics</a></li>
          <li><a href="/treatments" className="hover:text-white">Treatments</a></li>
          <li><a href="/blog" className="hover:text-white">Health Blog</a></li>
        </ul>
      </div>

      <div>
        <h3 className="text-lg font-semibold">Explore</h3>
        <ul className="mt-5 space-y-3 text-sm text-blue-100">
          <li><a href="/products" className="hover:text-white">Products</a></li>
          <li><a href="#conditions" className="hover:text-white">Conditions</a></li>
          <li><a href="/about" className="hover:text-white">About Us</a></li>
          <li><a href="/contact" className="hover:text-white">Contact</a></li>
        </ul>
      </div>

      <div>
        <h3 className="text-lg font-semibold">Our Purpose</h3>
        <p className="mt-5 text-sm leading-7 text-blue-100">
          Making healthcare information and wellness discovery
          easier to explore.
        </p>
      </div>

    </div>

    <div className="flex flex-col items-center justify-between gap-4 pt-7 text-center text-sm text-blue-100 md:flex-row">
      <p>© 2026 Prakritify. All rights reserved.</p>
      <p>Wellness, rooted in nature.</p>
    </div>

  </div>
</footer>

    </main>
  );
}
