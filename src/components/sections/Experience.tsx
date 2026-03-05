'use client'

import { motion } from 'framer-motion'

const experiences = [
  {
    year: 'April 2024 – Dec 2025',
    title: 'Full Stack Software Engineer',
    company: 'PTC (Pega Blueprint SaaS)',
    description: 'Developed and maintained scalable front-end components for an enterprise SaaS platform supporting real-time AI-driven decisioning and workflow automation. Integrated RESTful APIs with AI and rules-based backend services to support low-latency decision pipelines and dynamic workflow execution. Designed reusable UI components for low-code environments and optimized front-end performance using lazy loading and asynchronous rendering, reducing UI latency by 60%. Participated in Agile/Scrum ceremonies, peer code reviews, and bi-weekly releases while supporting CI/CD pipelines and resolving production issues.',
    technologies: ['React', 'Java', 'Spring Boot', 'AWS', 'REST APIs'],
  },
  {
    year: 'Mar 2022 – Mar 2024',
    title: 'Software Engineer',
    company: 'Tata Elxsi',
    description: 'Built a responsive web application for a Battery-as-a-Service platform using HTML, CSS, and JavaScript. Implemented real-time location-based features, integrated geolocation APIs, and collaborated with full-stack teams to support end-to-end feature development in an Agile environment.',
    technologies: ['JavaScript', 'HTML', 'CSS', 'React', 'APIs'],
  },
  {
    year: 'Mar 2021 – Feb 2022',
    title: 'Software Developer',
    company: 'Vignana Bharathi Institute Of Technology',
    description: 'Developed a Java-based student registration workflow automation system, reducing manual operations by 80%. Added client-side validation and integrated frontend interfaces with backend services while applying OOP principles and Agile methodologies.',
    technologies: ['Java', 'REST', 'Agile', 'JavaScript'],
  },
]

const Experience = () => {
  return (
    <section className="py-20 bg-white dark:bg-gray-800">
      <div className="max-w-4xl mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold mb-4">Experience</h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            My professional journey
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-blue-600"></div>

          {experiences.map((exp, index) => (
            <motion.div
              key={exp.title}
              className="relative flex items-start mb-12 ml-8"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              {/* Timeline dot */}
              <div className="absolute -left-8 w-4 h-4 bg-blue-600 rounded-full border-4 border-white dark:border-gray-800"></div>

              <div className="bg-gray-50 dark:bg-gray-700 p-6 rounded-lg shadow-md flex-1 ml-8">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <h3 className="text-xl font-semibold">{exp.title}</h3>
                  <span className="text-blue-600 font-medium">{exp.year}</span>
                </div>
                <p className="text-gray-600 dark:text-gray-300 font-medium mb-2">{exp.company}</p>
                <p className="text-gray-600 dark:text-gray-300 mb-4">{exp.description}</p>
                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-3 py-1 rounded-full text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience