
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

const products = {
  "seabuckthorn-oil": {
    name: "Seabuckthorn Oil",
    subtitle: "Daily wellness support",
    image: "/products/seabuckthorn.png",
    price: 1300,
    category: "General Wellness",
    description:
      "Discover Seabuckthorn Oil from the Prakritify wellness collection. Explore its ingredients, product information and suitability for your wellness routine.",
    ingredients: ["Refer to the product packaging for the complete ingredient list."],
    highlights: [
      "Product information and ingredient transparency",
      "Convenient addition to a wellness routine",
      "Refer to packaging for storage and usage details",
    ],
  },
  "bone-health": {
    name: "Bone Health",
    subtitle: "Calcium + D3 + K2",
    image: "/products/bonehealth.png",
    price: 525,
    category: "Bone & Joint Health",
    description:
      "Explore Bone Health, featuring Calcium, Vitamin D3 and K2. Check the product packaging for complete formulation and usage information.",
    ingredients: ["Calcium", "Vitamin D3", "Vitamin K2"],
    highlights: [
      "Combination of Calcium, D3 and K2",
      "Product information for informed selection",
      "Refer to packaging for directions and precautions",
    ],
  },
  "vitamin-d3-k2": {
    name: "Vitamin D3 + K2",
    subtitle: "Essential vitamin support",
    image: "/products/vitamin%20bcomplex.png",
    price: null,
    category: "General Wellness",
    description:
      "Explore the Vitamin D3 + K2 product from the Prakritify collection. Contact us for current pricing and complete product information.",
    ingredients: ["Vitamin D3", "Vitamin K2"],
    highlights: [
      "Vitamin D3 and K2 combination",
      "Product information and availability",
      "Contact us for pricing and usage details",
    ],
  },
  "diabetes-health": {
    name: "Diabetes Health",
    subtitle: "Liposomal Berberine",
    image: "/products/diabetese.png",
    price: 700,
    category: "Metabolic Health",
    description:
      "Explore Diabetes Health, featuring Liposomal Berberine. Review the complete product information and consult a qualified healthcare professional before use.",
    ingredients: ["Liposomal Berberine"],
    highlights: [
      "Liposomal Berberine formulation",
      "Product information and ingredient details",
      "Professional guidance is recommended before use",
    ],
  },
  "liver-detox": {
    name: "Liver Detox",
    subtitle: "Liver Care",
    image: "/products/liver%20detox.png",
    price: 600,
    category: "Gut Health",
    description:
      "Discover Liver Detox from the Prakritify collection. Refer to the product packaging for the complete ingredient list and directions.",
    ingredients: ["Refer to the product packaging for the complete ingredient list."],
    highlights: [
      "Product information and formulation details",
      "Refer to packaging for directions",
      "Consult a healthcare professional before use",
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(products).map((slug) => ({ slug }));
}

export default async function ProductDetailsPage({ params }) {
  const { slug } = await params;
  const product = products[slug];

  if (!product) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#F7FBFF] text-[#102B46]">
      {/* Header */}
      <header className="border-b border-blue-100 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="text-2xl font-bold">
            Prakritify<span className="text-[#397FB5]">.</span>
          </Link>

          <Link
            href="/products"
            className="text-sm font-semibold text-[#397FB5] hover:text-[#102B46]"
          >
            ← Back to Products
          </Link>
        </div>
      </header>

      {/* Product Details */}
      <section className="mx-auto max-w-7xl px-6 py-16 md:py-24">
        <div className="grid items-center gap-12 md:grid-cols-2">
          {/* Image */}
          <div className="flex min-h-[380px] items-center justify-center rounded-[2rem] border border-blue-100 bg-[#EAF7FF] p-10 md:min-h-[550px]">
            <Image
              src={product.image}
              alt={product.name}
              width={550}
              height={550}
              priority
              className="max-h-[450px] w-full object-contain"
            />
          </div>

          {/* Information */}
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#397FB5]">
              {product.category}
            </p>

            <h1 className="mt-5 text-4xl font-semibold leading-tight md:text-5xl">
              {product.name}
            </h1>

            <p className="mt-4 text-lg text-[#718397]">
              {product.subtitle}
            </p>

            {product.price !== null ? (
              <p className="mt-7 text-3xl font-bold">
                ₹{product.price.toLocaleString("en-IN")}
              </p>
            ) : (
              <p className="mt-7 text-lg font-semibold text-[#397FB5]">
                Contact us for pricing
              </p>
            )}

            <div className="my-8 h-px bg-blue-100" />

            <h2 className="text-xl font-semibold">Product Overview</h2>
            <p className="mt-4 leading-8 text-[#526B80]">
              {product.description}
            </p>

            <h2 className="mt-8 text-xl font-semibold">
              Key Product Information
            </h2>

            <ul className="mt-4 space-y-3">
              {product.highlights.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-7 text-[#526B80]">
                  <span className="font-bold text-[#397FB5]">✓</span>
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-8 rounded-2xl border border-blue-100 bg-white p-6">
              <h3 className="font-semibold">Ingredients</h3>
              <ul className="mt-3 space-y-2 text-sm text-[#526B80]">
                {product.ingredients.map((ingredient) => (
                  <li key={ingredient}>• {ingredient}</li>
                ))}
              </ul>
            </div>

            <Link
              href="/contact"
              className="mt-9 inline-flex w-full items-center justify-center rounded-full bg-[#102B46] px-8 py-4 font-semibold text-white transition hover:bg-[#397FB5] sm:w-auto"
            >
              Enquire About This Product →
            </Link>

            <p className="mt-5 text-xs leading-6 text-[#718397]">
              Product descriptions are informational. Please check the
              product label for complete ingredients, directions and
              precautions. Consult a qualified healthcare professional
              before using supplements.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#102B46] px-6 py-8 text-center text-sm text-blue-100">
        © 2026 Prakritify. All rights reserved.
      </footer>
    </main>
  );
}
