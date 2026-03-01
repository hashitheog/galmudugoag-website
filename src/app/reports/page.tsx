"use client"

import { motion } from "framer-motion"
import Link from "next/link"

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}

export default function Reports() {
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
        <h1 className="text-5xl font-bold text-indigo-900 mb-6">Annual Reports</h1>
        <p className="text-xl text-gray-700 max-w-3xl mx-auto mb-8">
          Explore our annual audit reports and findings for the Galmudug State of Somalia.
        </p>
      </motion.section>

      {/* Reports Section */}
      <motion.section
        initial="hidden"
        animate="visible"
        variants={fadeIn}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="container mx-auto px-4 py-16"
      >
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reports.map((report, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -10 }}
              className="bg-white p-6 rounded-lg shadow-lg"
            >
              <h3 className="text-xl font-bold text-indigo-900 mb-2">{report.title}</h3>
              <p className="text-gray-700 mb-4">{report.description}</p>
              <p className="text-sm text-gray-500 mb-4">Published: {report.date}</p>
              <Link
                href={report.link}
                className="text-indigo-600 font-semibold hover:underline"
              >
                Download Report →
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
        <h2 className="text-3xl font-bold text-indigo-900 mb-6">Contact Us for More Information</h2>
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Link
            href="/contact"
            className="bg-indigo-600 text-white px-8 py-3 rounded-lg font-semibold shadow-lg hover:bg-indigo-700 transition"
          >
            Contact Us
          </Link>
        </motion.div>
      </motion.section>
    </div>
  )
}

const reports = [
  {
    title: "Annual Audit Report 2025",
    description: "Comprehensive audit of the Galmudug State of Somalia’s financial statements for the year 2025.",
    date: "January 2026",
    link: "/reports/2025",
  },
  {
    title: "Annual Audit Report 2024",
    description: "Detailed audit findings and financial performance for the year 2024.",
    date: "January 2025",
    link: "/reports/2024",
  },
  {
    title: "Annual Audit Report 2023",
    description: "Audit report highlighting compliance and financial integrity for the year 2023.",
    date: "January 2024",
    link: "/reports/2023",
  },
]