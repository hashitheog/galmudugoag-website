"use client"

import { motion } from "framer-motion"
import { useState } from "react"

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData({
      ...formData,
      [name]: value,
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Simulate form submission
    setSubmitted(true)
    setFormData({ name: "", email: "", message: "" })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Hero Section */}
      <motion.section
        initial="hidden"
        animate="visible"
        variants={fadeIn}
        transition={{ duration: 0.8 }}
        className="container mx-auto px-4 py-20 text-center"
      >
        <h1 className="text-5xl font-bold text-indigo-900 mb-6">Contact Us</h1>
        <p className="text-xl text-gray-700 max-w-3xl mx-auto mb-8">
          Get in touch with the Office of the Auditor General (OAG) for inquiries, feedback, or collaboration.
        </p>
      </motion.section>

      {/* Contact Form */}
      <motion.section
        initial="hidden"
        animate="visible"
        variants={fadeIn}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="container mx-auto px-4 py-16"
      >
        <div className="grid md:grid-cols-2 gap-12">
          <div className="bg-white p-8 rounded-lg shadow-lg">
            <h2 className="text-3xl font-bold text-indigo-900 mb-6">Send Us a Message</h2>
            {submitted ? (
              <div className="bg-green-100 text-green-800 p-4 rounded-lg mb-4">
                Thank you for your message! We will get back to you soon.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-gray-700 font-semibold mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-gray-700 font-semibold mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-gray-700 font-semibold mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    required
                  />
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  type="submit"
                  className="bg-indigo-600 text-white px-8 py-3 rounded-lg font-semibold shadow-lg hover:bg-indigo-700 transition"
                >
                  Send Message
                </motion.button>
              </form>
            )}
          </div>

          {/* Contact Details */}
          <div className="bg-indigo-50 p-8 rounded-lg shadow-lg">
            <h2 className="text-3xl font-bold text-indigo-900 mb-6">Contact Details</h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-xl font-semibold text-indigo-900">Office of the Auditor General</h3>
                <p className="text-gray-700">Galmudug State of Somalia</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-indigo-900">Email</h3>
                <p className="text-gray-700">info@oag.galmudug.so</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-indigo-900">Phone</h3>
                <p className="text-gray-700">+252 61 123 4567</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-indigo-900">Address</h3>
                <p className="text-gray-700">
                  Office of the Auditor General
                  <br />
                  Galmudug State, Somalia
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.section>
    </div>
  )
}