"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import Image from "next/image"

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}

export default function Home() {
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
        <Image
          src="/images/oag-logo.png"
          alt="Office of the Auditor General Logo"
          width={200}
          height={200}
          className="mx-auto mb-6 rounded-full shadow-lg"
        />
        <h1 className="text-5xl font-bold text-indigo-900 mb-6">
          Office of the Auditor General (OAG)
        </h1>
        <p className="text-xl text-gray-700 max-w-3xl mx-auto mb-8">
          Protecting public resources and ensuring transparency in the Galmudug State of Somalia.
        </p>
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Link
            href="/about"
            className="bg-indigo-600 text-white px-8 py-3 rounded-lg font-semibold shadow-lg hover:bg-indigo-700 transition"
          >
            Learn More
          </Link>
        </motion.div>
      </motion.section>

      {/* Mission Section */}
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
              To audit the financial statements of the Galmudug State of Somalia and produce annual reports for parliament, ensuring accountability and transparency.
            </p>
            <Link
              href="/about"
              className="text-indigo-600 font-semibold hover:underline"
            >
              Read More →
            </Link>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <Image
              src="/images/galmudug-flag.jpg"
              alt="Galmudug Flag"
              width={500}
              height={300}
              className="rounded-lg w-full"
            />
          </div>
        </div>
      </motion.section>

      {/* Services Section */}
      <motion.section
        initial="hidden"
        animate="visible"
        variants={fadeIn}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="container mx-auto px-4 py-16 bg-white"
      >
        <h2 className="text-3xl font-bold text-indigo-900 text-center mb-12">Our Services</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -10 }}
              className="bg-indigo-50 p-6 rounded-lg shadow-lg"
            >
              <div className="text-indigo-600 text-4xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-bold text-indigo-900 mb-2">{service.title}</h3>
              <p className="text-gray-700">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>
    </div>
  )
}

const services = [
  {
    icon: "📊",
    title: "Financial Audits",
    description: "Comprehensive audits of GSS financial statements to ensure accuracy and compliance.",
  },
  {
    icon: "📋",
    title: "Annual Reports",
    description: "Production of annual audit reports for submission to parliament.",
  },
  {
    icon: "🛡️",
    title: "Compliance Monitoring",
    description: "Ensuring adherence to the GSS Audit Act and PFM Act.",
  },
]