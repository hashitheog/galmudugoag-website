"use client"

import { motion } from "framer-motion"
import Link from "next/link"

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}

export default function About() {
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
        <h1 className="text-5xl font-bold text-indigo-900 mb-6">About Us</h1>
        <p className="text-xl text-gray-700 max-w-3xl mx-auto mb-8">
          Learn about the Office of the Auditor General (OAG) and our commitment to transparency and accountability.
        </p>
      </motion.section>

      {/* Mission and Vision */}
      <motion.section
        initial="hidden"
        animate="visible"
        variants={fadeIn}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="container mx-auto px-4 py-16"
      >
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-indigo-900 mb-4">Our Mission</h2>
            <p className="text-gray-700 mb-6">
              To protect public resources of the Galmudug State of Somalia (GSS) and produce annual audit reports for parliament, ensuring transparency and accountability.
            </p>
          </div>
          <div>
            <h2 className="text-3xl font-bold text-indigo-900 mb-4">Our Vision</h2>
            <p className="text-gray-700 mb-6">
              To be a leading institution in promoting good governance, financial integrity, and public trust in the Galmudug State of Somalia.
            </p>
          </div>
        </div>
      </motion.section>

      {/* Mandate Section */}
      <motion.section
        initial="hidden"
        animate="visible"
        variants={fadeIn}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="container mx-auto px-4 py-16 bg-white"
      >
        <h2 className="text-3xl font-bold text-indigo-900 text-center mb-12">Our Mandate</h2>
        <div className="max-w-4xl mx-auto">
          <p className="text-gray-700 mb-6">
            The Office of the Auditor General (OAG) is an independent institution established under <strong>Article 78 of the Constitution of the Galmudug State of Somalia</strong>. Our mandate, functions, and powers are enshrined in the <strong>GSS Audit Act, 2018</strong>.
          </p>
          <p className="text-gray-700 mb-6">
            We are responsible for auditing the financial statements of the Galmudug State of Somalia and producing annual reports for parliament, as per <strong>Section 32 (3) and (4) of the PFM Act of GSS</strong> and <strong>Section 30 of the Audit Act</strong>.
          </p>
          <p className="text-gray-700 mb-6">
            Our work ensures that public resources are used efficiently, effectively, and in accordance with the law.
          </p>
        </div>
      </motion.section>

      {/* Call to Action */}
      <motion.section
        initial="hidden"
        animate="visible"
        variants={fadeIn}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="container mx-auto px-4 py-16 text-center"
      >
        <h2 className="text-3xl font-bold text-indigo-900 mb-6">Learn More About Our Work</h2>
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Link
            href="/services"
            className="bg-indigo-600 text-white px-8 py-3 rounded-lg font-semibold shadow-lg hover:bg-indigo-700 transition"
          >
            Our Services
          </Link>
        </motion.div>
      </motion.section>
    </div>
  )
}