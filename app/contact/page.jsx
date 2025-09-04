"use client"

import { useState } from "react"
import Header from "@/components/Header"
import Footer from "@/components/Footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Mail, Phone, MapPin, Clock } from "lucide-react"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission here
    console.log("Form submitted:", formData)
    alert("Thank you for your message! We will get back to you within 24-48 business hours.")
    setFormData({ name: "", email: "", message: "" })
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-buzz-black mb-6">Contact Us</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto text-balance">
              We're Here to Help You! Have a question, need support, or just want to share your feedback?
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div>
              <h2 className="text-3xl font-bold text-buzz-black mb-8">Get in Touch</h2>
              <div className="space-y-6">
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <MapPin className="h-6 w-6 text-buzz-gold mt-1" />
                      <div>
                        <h3 className="font-semibold text-buzz-black mb-2">Office Address</h3>
                        <p className="text-gray-600">
                          B-2, 1st Floor, State Industrial And Infrastructure Development,
                          <br />
                          Rohtak Road, New West, New Delhi-110041, Delhi, India
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-4">
                      <Phone className="h-6 w-6 text-buzz-gold" />
                      <div>
                        <h3 className="font-semibold text-buzz-black mb-2">Phone Number</h3>
                        <p className="text-gray-600">9315848412</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-4">
                      <Mail className="h-6 w-6 text-buzz-gold" />
                      <div>
                        <h3 className="font-semibold text-buzz-black mb-2">Email Address</h3>
                        <p className="text-gray-600">accounts@buzzelectronics.co.in</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-4">
                      <Clock className="h-6 w-6 text-buzz-gold" />
                      <div>
                        <h3 className="font-semibold text-buzz-black mb-2">Working Hours</h3>
                        <p className="text-gray-600">
                          Monday to Saturday | 10:00 AM – 6:00 PM
                          <br />
                          <span className="text-sm">(Closed on Sundays and Public Holidays)</span>
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl text-buzz-black">Send Us a Message</CardTitle>
                  <p className="text-gray-600">
                    Have a specific query? Fill out the form below, and our team will get back to you within 24–48
                    business hours.
                  </p>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                        Full Name *
                      </label>
                      <Input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        className="w-full"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address *
                      </label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Enter your email address"
                        className="w-full"
                      />
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                        Message *
                      </label>
                      <Textarea
                        id="message"
                        name="message"
                        required
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell us about your query or feedback..."
                        rows={6}
                        className="w-full"
                      />
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-buzz-gold hover:bg-yellow-600 text-buzz-black font-semibold"
                    >
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Additional Info */}
          <div className="mt-16 bg-gray-50 p-8 rounded-lg text-center">
            <h3 className="text-2xl font-bold text-buzz-black mb-4">Need Product Support?</h3>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Whether you need information about our earphones, batteries, speakers, communication equipment, card
              readers, or power banks — our team is just a message away. Your satisfaction is our top priority!
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
