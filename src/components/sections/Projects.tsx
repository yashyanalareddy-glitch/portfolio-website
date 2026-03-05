'use client'

import { motion } from 'framer-motion'
import { ExternalLink, Github } from 'lucide-react'

const projects = [
  {
    title: 'Fitness Tracking Web Application',
    description: 'Built a full-stack application for logging workouts, diet, and goals using Django and PostgreSQL. Created D3.js visualizations for weight tracking, calories, and personal goal timelines. Deployed production-ready build on AWS EC2 using Gunicorn + Nginx, integrated CI/CD with GitHub Actions.',
    technologies: ['Python', 'Django', 'PostgreSQL', 'React.js', 'Docker', 'AWS'],
    image: '/images/projects/fitness.jpg',
    github: 'https://github.com/yourusername/fitness-app',
    demo: 'https://fitness-demo.com',
  },
  {
    title: 'Visitor Management System',
    description: 'Engineered a full-stack web application using Django and REST APIs for secure visitor data management, featuring robust backend models, serializers, and API endpoints. Implemented role-based authentication and access control, automated check-in/check-out logic, and ensured data validation and sanitization. Designed a responsive admin dashboard with CRUD operations and real-time updates.',
    technologies: ['Django', 'Python', 'REST API', 'CRUD'],
    image: '/images/projects/visitor.jpg',
    github: 'https://github.com/yourusername/visitor-management',
    demo: 'https://visitor-demo.com',
  },
]

const Projects = () => {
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
          <h2 className="text-4xl font-bold mb-4">Featured Projects</h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Some of my recent work
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              className="bg-white dark:bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
            >
              <div className="relative h-48 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900 dark:to-purple-900 rounded-t-lg flex items-center justify-center">
                <div className="text-4xl">{project.title.includes('E-Commerce') ? '🛒' : project.title.includes('Task') ? '📋' : project.title.includes('Data') ? '📊' : '🤖'}</div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-semibold mb-3">{project.title}</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-3 py-1 rounded-full text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    <Github size={20} />
                    Code
                  </a>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    <ExternalLink size={20} />
                    Demo
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects