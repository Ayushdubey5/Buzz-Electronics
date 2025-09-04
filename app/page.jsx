'use client';

import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Header from "@/components/Header"
import Footer from "@/components/Footer"
import ProductCard from "@/components/ProductCard"
import { ShoppingBag, Truck, Shield, Zap } from "lucide-react"

const featuredProducts = [
  {
    id: 1,
    name: "Buzz Sonic Bass Earphones",
    description: "Experience music like never before with crystal-clear sound and deep bass.",
    features: ["High-fidelity sound quality", "Ergonomic design for comfort", "Tangle-free cables"],
  },
  {
    id: 2,
    name: "Buzz PowerMax Batteries",
    description: "Long-lasting power when you need it most with superior energy retention.",
    features: ["Superior energy retention", "Leak-proof technology", "Available in multiple sizes"],
  },
  {
    id: 3,
    name: "Buzz BoomBox Speakers",
    description: "Turn every moment into a celebration with powerful sound and rich bass.",
    features: ["Bluetooth-enabled wireless", "Long battery life", "Water-resistant build"],
  },
]

const highlights = [
  {
    icon: Shield,
    title: "Premium Quality",
    description: "Every product undergoes strict quality checks to ensure superior performance.",
  },
  {
    icon: Truck,
    title: "Timely Delivery",
    description: "We ensure your favorite gadgets reach you quickly and safely.",
  },
  {
    icon: Zap,
    title: "Innovation & Reliability",
    description: "Our electronics are built to adapt to your modern lifestyle with cutting-edge features.",
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      <section className="bg-gradient-to-r from-buzz-black to-gray-800 text-buzz-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="mb-8">
              <Image
                src="/images/buzz-logo.png"
                alt="Buzz Electronics Logo"
                width={200}
                height={80}
                className="mx-auto h-20 w-auto"
              />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance">
              Empowering Your Digital Life with <span className="text-buzz-gold">Superior Electronics</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-300 max-w-3xl mx-auto text-balance">
              Quality, innovation, and reliability since 2022. Discover our premium collection of electronics designed
              to elevate your lifestyle.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-buzz-gold hover:bg-yellow-600 text-buzz-black font-semibold">
                <Link href="/products">
                  <ShoppingBag className="h-5 w-5 mr-2" />
                  Shop Now
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-buzz-gold text-buzz-gold hover:bg-buzz-gold hover:text-buzz-black bg-transparent"
              >
                <Link href="/about">Learn More</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-buzz-black mb-4">Why Choose Buzz Electronics?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We are dedicated to providing electronics that don't just meet but exceed your expectations.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {highlights.map((highlight, index) => {
              const IconComponent = highlight.icon
              return (
                <Card key={index} className="text-center p-6 hover:shadow-lg transition-shadow">
                  <CardContent className="pt-6">
                    <IconComponent className="h-12 w-12 text-buzz-gold mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-buzz-black mb-3">{highlight.title}</h3>
                    <p className="text-gray-600">{highlight.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-buzz-black mb-4">Featured Products</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Discover our most popular electronics designed to enhance your digital experience.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Button asChild size="lg" className="bg-buzz-gold hover:bg-yellow-600 text-buzz-black font-semibold">
              <Link href="/products">View All Products</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
