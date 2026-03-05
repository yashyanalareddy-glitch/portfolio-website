'use client'

import { motion } from 'framer-motion'

const About = () => {
  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold mb-4">About Me</h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Get to know me better
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="relative w-full h-80 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900 dark:to-purple-900 rounded-lg flex items-center justify-center">
              <div className="text-6xl">👨‍💻</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-semibold mb-4">Software Engineer</h3>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              Full Stack Software Engineer with 3+ years of experience designing, developing, and maintaining scalable systems
and cloud-based SaaS applications using Java, React.js, JavaScript, Spring Boot, REST APIs, and AWS. Strong
expertise in object-oriented design (OOD), design patterns, data structures and algorithms, and system design,
with hands-on experience building secure, high-performance applications. Proven ability in API integration,
microservices-based architectures, performance optimization, and secure coding practices across the software
development life cycle (SDLC). Experienced in cross-functional collaboration within Agile teams, contributing to
CI/CD pipelines and delivering production-ready, full-stack solutions that align with business and user needs.
            </p>
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <h4 className="font-semibold mb-2">Skills</h4>
                <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
                  <li>• React/Next.js</li>
                  <li>• TypeScript</li>
                  <li>• Node.js</li>
                  <li>• Python</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Experience</h4>
                <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
                  <li>• 3+ years</li>
                  <li>• 3 projects</li>
                  
                  
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About