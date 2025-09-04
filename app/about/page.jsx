'use client';

import Header from "@/components/Header"
import Footer from "@/components/Footer"
import { Card, CardContent } from "@/components/ui/card"
import { Target, Eye, Award, Users, Truck, Zap } from "lucide-react"

const values = [
  {
    icon: Award,
    title: "Premium Quality Assurance",
    description:
      "Every product is crafted with the finest materials and cutting-edge technology, ensuring lasting performance and satisfaction.",
  },
  {
    icon: Users,
    title: "Customer-Centric Approach",
    description:
      "We listen, we understand, and we deliver solutions that truly align with your lifestyle and expectations.",
  },
  {
    icon: Truck,
    title: "Timely Delivery",
    description:
      "Our efficient supply chain guarantees on-time delivery, helping you stay connected when it matters most.",
  },
  {
    icon: Zap,
    title: "Innovation at Heart",
    description:
      "Innovation isn't a buzzword — it's our way of life. We continuously explore new technologies to bring you smarter gadgets.",
  },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-buzz-black mb-6">About Buzz Electronics</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto text-balance">
              Your Trusted Partner in Quality Electronics since May 9th, 2022
            </p>
          </div>

          {/* Company Story */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            <div>
              <h2 className="text-3xl font-bold text-buzz-black mb-6">Who We Are</h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  At Buzz Electronics Private Limited, we are passionate about bridging the gap between technology and
                  people. As a customer-centric brand, we specialize in offering a premium range of earphones,
                  batteries, card readers, communication equipment, speakers, and power banks.
                </p>
                <p>
                  Each product is thoughtfully designed and carefully tested to ensure superior performance, durability,
                  and exceptional user experience. Founded with a simple yet powerful vision: to bring the best of
                  innovation, quality, and reliability to the world of electronics.
                </p>
                <p>
                  In a fast-evolving digital era, we understand the importance of dependable devices that enhance your
                  connectivity, entertainment, and communication — and that's exactly what we deliver.
                </p>
              </div>
            </div>
            <div className="bg-gray-50 p-8 rounded-lg">
              <h3 className="text-2xl font-bold text-buzz-black mb-6">Company Highlights</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-buzz-gold rounded-full"></div>
                  <span className="text-gray-700">Incorporated on May 9th, 2022</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-buzz-gold rounded-full"></div>
                  <span className="text-gray-700">Premium electronics manufacturer</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-buzz-gold rounded-full"></div>
                  <span className="text-gray-700">Customer-centric approach</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-buzz-gold rounded-full"></div>
                  <span className="text-gray-700">Innovation-driven solutions</span>
                </div>
              </div>
            </div>
          </div>

          {/* Mission & Vision */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <Card className="p-8 border-2 border-buzz-gold">
              <CardContent className="pt-0">
                <Target className="h-12 w-12 text-buzz-gold mb-4" />
                <h3 className="text-2xl font-bold text-buzz-black mb-4">Our Mission</h3>
                <p className="text-gray-600">
                  Our mission is simple — to make high-quality electronics accessible to everyone through excellence in
                  product design, customer service, and after-sales support. We aim to empower people to connect better,
                  work smarter, and live more efficiently with the help of technology.
                </p>
              </CardContent>
            </Card>
            <Card className="p-8 border-2 border-buzz-gold">
              <CardContent className="pt-0">
                <Eye className="h-12 w-12 text-buzz-gold mb-4" />
                <h3 className="text-2xl font-bold text-buzz-black mb-4">Our Vision</h3>
                <p className="text-gray-600">
                  We envision a world where every individual experiences the joy of seamless connectivity, trusted
                  communication, and uncompromised entertainment, all made possible by Buzz Electronics.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Why Choose Us */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-buzz-black text-center mb-12">Why Choose Buzz Electronics?</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value, index) => (
                <Card key={index} className="text-center p-6 hover:shadow-lg transition-shadow">
                  <CardContent className="pt-6">
                    <value.icon className="h-10 w-10 text-buzz-gold mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-buzz-black mb-3">{value.title}</h3>
                    <p className="text-gray-600 text-sm">{value.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* What We Offer */}
          <div className="bg-gray-50 p-8 rounded-lg">
            <h2 className="text-3xl font-bold text-buzz-black text-center mb-8">What We Offer</h2>
            <p className="text-gray-600 text-center max-w-4xl mx-auto mb-8">
              We pride ourselves on providing a diverse collection of electronic products that cater to both everyday
              consumers and professional users. Whether you're looking for high-fidelity earphones for an immersive
              music experience, long-lasting power banks to stay charged on the go, high-speed card readers for
              efficient data transfer, or robust communication equipment for seamless connectivity — Buzz Electronics is
              your one-stop solution.
            </p>
            <p className="text-gray-600 text-center max-w-4xl mx-auto">
              Our commitment doesn't end at great products. We believe that effective and timely delivery is just as
              crucial. That's why we have built a strong logistics and service network to ensure your orders reach you
              quickly, safely, and hassle-free.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
