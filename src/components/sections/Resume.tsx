'use client'

import { motion } from 'framer-motion'
import { Download } from 'lucide-react'

const Resume = () => {
  const highlights = [
    '3+ years designing and building cloud-based SaaS systems',
    'Full stack expertise with Java, React.js, Spring Boot, and AWS',
    'Led UI development and performance optimizations, reducing latency 60%',
    'Experience with Agile teams, CI/CD pipelines, and production support',
    'Developed real-time location-based features and automation workflows',
    'Strong foundation in OOD, design patterns, algorithms, and system design',
  ]

  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold mb-4">Resume</h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Download my resume or view key highlights
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-semibold mb-6">Key Highlights</h3>
            <ul className="space-y-4">
              {highlights.map((highlight, index) => (
                <motion.li
                  key={index}
                  className="flex items-start"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-4 flex-shrink-0"></div>
                  <span className="text-gray-700 dark:text-gray-300">{highlight}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            className="text-center"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-semibold mb-4">Download Resume</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                Get a detailed PDF version of my resume with complete work history,
                education, and certifications.
              </p>
              <button
                onClick={() => {
                  const link = document.createElement('a')
                  link.href = '/resume.pdf'
                  link.download = 'Yashwanth-Reddy-Resume.pdf'
                  document.body.appendChild(link)
                  link.click()
                  document.body.removeChild(link)
                }}
                className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
              >
                <Download size={20} />
                Download PDF
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Resume