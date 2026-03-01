"use client"

import { motion } from "framer-motion"
import Link from "next/link"

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}

export default function Services() {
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
        <h1 className="text-5xl font-bold text-indigo-900 mb-6">Our Services</h1>
        <p className="text-xl text-gray-700 max-w-3xl mx-auto mb-8">
          We provide comprehensive audit and financial reporting services to ensure transparency and accountability in the Galmudug State of Somalia.
        </p>
      </motion.section>

      {/* Services Section */}
      <motion.section
        initial="hidden"
        animate="visible"
        variants={fadeIn}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="container mx-auto px-4 py-16"
      >
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -10 }}
              className="bg-white p-6 rounded-lg shadow-lg"
            >
              <div className="text-indigo-600 text-4xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-bold text-indigo-900 mb-2">{service.title}</h3>
              <p className="text-gray-700 mb-4">{service.description}</p>
              <Link
                href={service.link}
                className="text-indigo-600 font-semibold hover:underline"
              >
                Learn More →
              </Link>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Call to Action */}
      <motion.section
        initial="hidden"
        animate="visible"
        variants={fadeIn}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="container mx-auto px-4 py-16 text-center"
      >
        <h2 className="text-3xl font-bold text-indigo-900 mb-6">Explore Our Annual Reports</h2>
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Link
            href="/reports"
            className="bg-indigo-600 text-white px-8 py-3 rounded-lg font-semibold shadow-lg hover:bg-indigo-700 transition"
          >
            View Reports
          </Link>
        </motion.div>
      </motion.section>
    </div>
  )
}

const services = [
  {
    icon: "📊",
    title: "Financial Audits",
    description: "Comprehensive audits of the Galmudug State of Somalia’s financial statements to ensure accuracy, compliance, and transparency.",
    link: "/services/financial-audits",
  },
  {
    icon: "📋",
    title: "Annual Reports",
    description: "Production of annual audit reports for submission to parliament, detailing financial performance and compliance.",
    link: "/services/annual-reports",
  },
  {
    icon: "🛡️",
    title: "Compliance Monitoring",
    description: "Ensuring adherence to the GSS Audit Act, 2018, and the PFM Act of GSS to promote good governance.",
    link: "/services/compliance-monitoring",
  },
]