import Link from "next/link"
import Image from "next/image"
import { Mail, Phone, MapPin } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-buzz-black text-buzz-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <Image
                src="/images/buzz-logo.png"
                alt="Buzz Electronics Logo"
                width={120}
                height={40}
                className="h-10 w-auto"
              />
            </Link>
            <p className="text-gray-300 mb-4 max-w-md">
              Empowering Your Digital Life with Superior Electronics. Quality, innovation, and reliability since 2022.
            </p>
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-sm">
                <Phone className="h-4 w-4 text-buzz-gold" />
                <span>9315848412</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <Mail className="h-4 w-4 text-buzz-gold" />
                <span>accounts@buzzelectronics.co.in</span>
              </div>
              <div className="flex items-start space-x-2 text-sm">
                <MapPin className="h-4 w-4 text-buzz-gold mt-0.5" />
                <span>
                  B-2, 1st Floor, State Industrial And Infrastructure Development, Rohtak Road, New West, New
                  Delhi-110041, Delhi, India
                </span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-buzz-gold font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-300 hover:text-buzz-gold transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-gray-300 hover:text-buzz-gold transition-colors">
                  Products
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-300 hover:text-buzz-gold transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-300 hover:text-buzz-gold transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-gray-300 hover:text-buzz-gold transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-buzz-gold font-semibold mb-4">Our Products</h3>
            <ul className="space-y-2 text-sm">
              <li className="text-gray-300">Sonic Bass Earphones</li>
              <li className="text-gray-300">PowerMax Batteries</li>
              <li className="text-gray-300">Swift Card Readers</li>
              <li className="text-gray-300">ConnectPro Equipment</li>
              <li className="text-gray-300">BoomBox Speakers</li>
              <li className="text-gray-300">TurboCharge Power Banks</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-300 text-sm">
            © 2024 Buzz Electronics Private Limited. All rights reserved. | Incorporated on 9th May, 2022
          </p>
        </div>
      </div>
    </footer>
  )
}
