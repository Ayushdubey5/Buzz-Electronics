'use client';

import Header from "@/components/Header"
import Footer from "@/components/Footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-buzz-black mb-4">Privacy Policy</h1>
            <p className="text-lg text-gray-600">Buzz Electronics Private Limited</p>
            <p className="text-sm text-gray-500 mt-2">Effective Date: 9th May, 2022</p>
          </div>

          {/* Introduction */}
          <Card className="mb-8">
            <CardContent className="p-8">
              <p className="text-gray-600 leading-relaxed">
                At Buzz Electronics Private Limited, your privacy and the security of your personal information are
                extremely important to us. This Privacy Policy outlines how we collect, use, disclose, and protect your
                information when you visit our website and use our services.
              </p>
              <p className="text-gray-600 leading-relaxed mt-4">
                By using our website, you agree to the terms of this Privacy Policy.
              </p>
            </CardContent>
          </Card>

          {/* Information We Collect */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-2xl text-buzz-black">1. Information We Collect</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4">We may collect the following types of information:</p>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <span className="text-buzz-gold mr-2 mt-1">•</span>
                  <div>
                    <strong className="text-buzz-black">Personal Information:</strong> Name, email address, phone
                    number, shipping/billing address, and payment details when you make a purchase, subscribe to our
                    newsletter, or contact us.
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="text-buzz-gold mr-2 mt-1">•</span>
                  <div>
                    <strong className="text-buzz-black">Non-Personal Information:</strong> Browser type, device
                    information, IP address, time zone, and browsing behavior collected automatically through cookies
                    and similar technologies.
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="text-buzz-gold mr-2 mt-1">•</span>
                  <div>
                    <strong className="text-buzz-black">Transaction Information:</strong> Details about purchases made,
                    including product selection, purchase amount, and payment method.
                  </div>
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* How We Use Your Information */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-2xl text-buzz-black">2. How We Use Your Information</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4">We use the information collected to:</p>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <span className="text-buzz-gold mr-2 mt-1">•</span>
                  <span className="text-gray-600">Process and fulfill your orders and manage your account</span>
                </li>
                <li className="flex items-start">
                  <span className="text-buzz-gold mr-2 mt-1">•</span>
                  <span className="text-gray-600">
                    Communicate with you about your orders, queries, or promotional offers
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-buzz-gold mr-2 mt-1">•</span>
                  <span className="text-gray-600">Improve our website's content, performance, and user experience</span>
                </li>
                <li className="flex items-start">
                  <span className="text-buzz-gold mr-2 mt-1">•</span>
                  <span className="text-gray-600">Personalize your shopping experience</span>
                </li>
                <li className="flex items-start">
                  <span className="text-buzz-gold mr-2 mt-1">•</span>
                  <span className="text-gray-600">
                    Detect and prevent fraud, unauthorized activities, and security breaches
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-buzz-gold mr-2 mt-1">•</span>
                  <span className="text-gray-600">Comply with legal and regulatory obligations</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* Sharing of Information */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-2xl text-buzz-black">3. Sharing of Information</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4">
                We do not sell or rent your personal information to third parties. However, we may share your
                information with:
              </p>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <span className="text-buzz-gold mr-2 mt-1">•</span>
                  <div>
                    <strong className="text-buzz-black">Service Providers:</strong> Trusted partners who help us operate
                    our website, process payments, deliver orders, and manage communications.
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="text-buzz-gold mr-2 mt-1">•</span>
                  <div>
                    <strong className="text-buzz-black">Legal Authorities:</strong> If required by law or in response to
                    a legal request, we may disclose your information to appropriate authorities.
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="text-buzz-gold mr-2 mt-1">•</span>
                  <div>
                    <strong className="text-buzz-black">Business Transfers:</strong> In case of a merger, acquisition,
                    or sale of assets, customer information may be transferred as part of the business transaction.
                  </div>
                </li>
              </ul>
              <p className="text-gray-600 mt-4">
                All our partners are obligated to keep your information confidential and use it only for purposes
                aligned with this Privacy Policy.
              </p>
            </CardContent>
          </Card>

          {/* Cookies and Tracking */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-2xl text-buzz-black">4. Cookies and Tracking Technologies</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4">We use cookies and similar tracking technologies to:</p>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <span className="text-buzz-gold mr-2 mt-1">•</span>
                  <span className="text-gray-600">Remember your preferences and improve your browsing experience</span>
                </li>
                <li className="flex items-start">
                  <span className="text-buzz-gold mr-2 mt-1">•</span>
                  <span className="text-gray-600">Analyze website traffic and user interactions</span>
                </li>
                <li className="flex items-start">
                  <span className="text-buzz-gold mr-2 mt-1">•</span>
                  <span className="text-gray-600">Serve you targeted advertisements based on your interests</span>
                </li>
              </ul>
              <p className="text-gray-600 mt-4">
                You can manage your cookie preferences through your browser settings. However, disabling cookies may
                affect your experience on our website.
              </p>
            </CardContent>
          </Card>

          {/* Data Security */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-2xl text-buzz-black">5. Data Security</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4">
                We take data security seriously and implement industry-standard measures to protect your information,
                including:
              </p>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <span className="text-buzz-gold mr-2 mt-1">•</span>
                  <span className="text-gray-600">Secure servers and SSL (Secure Socket Layer) encryption</span>
                </li>
                <li className="flex items-start">
                  <span className="text-buzz-gold mr-2 mt-1">•</span>
                  <span className="text-gray-600">Regular monitoring for security vulnerabilities</span>
                </li>
                <li className="flex items-start">
                  <span className="text-buzz-gold mr-2 mt-1">•</span>
                  <span className="text-gray-600">
                    Restricted access to personal information to authorized personnel only
                  </span>
                </li>
              </ul>
              <p className="text-gray-600 mt-4">
                Despite our efforts, no method of data transmission over the Internet is completely secure. We encourage
                you to take precautions when sharing personal information online.
              </p>
            </CardContent>
          </Card>

          {/* Your Rights */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-2xl text-buzz-black">6. Your Rights and Choices</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4">You have the right to:</p>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <span className="text-buzz-gold mr-2 mt-1">•</span>
                  <span className="text-gray-600">Access, correct, or delete your personal information</span>
                </li>
                <li className="flex items-start">
                  <span className="text-buzz-gold mr-2 mt-1">•</span>
                  <span className="text-gray-600">
                    Opt-out of receiving promotional emails (unsubscribe link available in emails)
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-buzz-gold mr-2 mt-1">•</span>
                  <span className="text-gray-600">Request a copy of the information we have about you</span>
                </li>
                <li className="flex items-start">
                  <span className="text-buzz-gold mr-2 mt-1">•</span>
                  <span className="text-gray-600">
                    Withdraw your consent at any time (subject to legal and contractual restrictions)
                  </span>
                </li>
              </ul>
              <p className="text-gray-600 mt-4">
                To exercise your rights, please contact us at accounts@buzzelectronics.co.in.
              </p>
            </CardContent>
          </Card>

          {/* Third-Party Links */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-2xl text-buzz-black">7. Third-Party Links</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                Our website may contain links to third-party websites. This Privacy Policy does not apply to those
                sites, and we are not responsible for their privacy practices. We encourage you to read the privacy
                policies of any third-party site you visit.
              </p>
            </CardContent>
          </Card>

          {/* Changes to Policy */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-2xl text-buzz-black">8. Changes to This Privacy Policy</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                We may update this Privacy Policy from time to time to reflect changes in our practices or for legal
                reasons. Any updates will be posted on this page with a revised effective date. We encourage you to
                review our Privacy Policy periodically.
              </p>
            </CardContent>
          </Card>

          {/* Closing */}
          <div className="text-center bg-gray-50 p-8 rounded-lg">
            <p className="text-lg font-semibold text-buzz-black mb-2">
              Thank you for trusting Buzz Electronics Private Limited with your information.
            </p>
            <p className="text-buzz-gold font-medium">Your privacy is our priority!</p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
