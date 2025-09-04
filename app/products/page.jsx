'use client';

import Header from "@/components/Header"
import Footer from "@/components/Footer"
import ProductCard from "@/components/ProductCard"

const products = [
  {
    id: 1,
    name: "Buzz Sonic Bass Earphones",
    description:
      "Experience music like never before with crystal-clear sound and deep bass. Perfect for workouts, commuting, or relaxing.",
    features: [
      "High-fidelity sound quality",
      "Ergonomic design for long-hour comfort",
      "Tangle-free cables and built-in microphone",
      "Available in multiple trendy colors",
    ],
  },
  {
    id: 2,
    name: "Buzz PowerMax Batteries",
    description:
      "Stay charged and powered up with maximum durability and consistent energy output for all your devices.",
    features: [
      "Superior energy retention",
      "Leak-proof technology",
      "Available in AA, AAA, and other standard sizes",
      "Ideal for daily and professional use",
    ],
  },
  {
    id: 3,
    name: "Buzz Swift Card Readers",
    description: "Transfer your data quickly and securely with high-speed data transfer capabilities.",
    features: [
      "USB 3.0 for ultra-fast transfers",
      "Plug-and-play functionality",
      "Compact and lightweight design",
      "Broad compatibility across devices",
    ],
  },
  {
    id: 4,
    name: "Buzz ConnectPro Communication Equipment",
    description: "Enhance your communication capabilities with crystal-clear audio and stable connections.",
    features: [
      "Advanced noise cancellation technology",
      "Easy setup and usage",
      "Built for durability and consistent clarity",
      "Suitable for offices, call centers, and remote work",
    ],
  },
  {
    id: 5,
    name: "Buzz BoomBox Speakers",
    description: "Turn every moment into a celebration with powerful sound output and rich bass.",
    features: [
      "Bluetooth-enabled for wireless convenience",
      "Long battery life for extended playtime",
      "Water-resistant and rugged build",
      "Available in vibrant designs",
    ],
  },
  {
    id: 6,
    name: "Buzz TurboCharge Power Banks",
    description: "Never run out of battery again with high-capacity cells and fast-charging technology.",
    features: [
      "Fast-charging support (QC/PD compatible)",
      "Multiple output ports for simultaneous charging",
      "Slim, lightweight, and travel-friendly",
      "LED indicators for easy battery tracking",
    ],
  },
]

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-buzz-black mb-6">Our Products</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto text-balance">
              Explore our premium collection of innovative and high-performance electronics designed to elevate your
              lifestyle. Each product combines cutting-edge technology, durability, and affordability.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
