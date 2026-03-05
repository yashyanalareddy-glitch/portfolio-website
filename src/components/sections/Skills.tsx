'use client'

import { motion } from 'framer-motion'

const skills = {
  languages: [
    { name: 'Java', level: 90 },
    { name: 'JavaScript', level: 95 },
    { name: 'Python', level: 80 },
    { name: 'SQL', level: 85 },
    { name: 'C', level: 75 },
    { name: 'HTML/CSS', level: 90 },
  ],
  frontend: [
    { name: 'React.js', level: 95 },
    { name: 'HTML5', level: 90 },
    { name: 'CSS3', level: 90 },
    { name: 'Material-UI', level: 85 },
    { name: 'D3.js', level: 75 },
    { name: 'Redux', level: 80 },
  ],
  backend: [
    { name: 'Spring Boot', level: 85 },
    { name: 'Node.js', level: 80 },
    { name: 'RESTful APIs', level: 90 },
    { name: 'Microservices', level: 80 },
    { name: 'JPA/Hibernate', level: 80 },
    { name: 'OOP', level: 90 },
  ],
  cloudDevOps: [
    { name: 'AWS (EC2, S3, Lambda)', level: 80 },
    { name: 'Docker', level: 75 },
    { name: 'CI/CD', level: 80 },
    { name: 'Jenkins', level: 70 },
    { name: 'GitHub Actions', level: 75 },
  ],
  databases: [
    { name: 'PostgreSQL', level: 85 },
    { name: 'MySQL', level: 80 },
    { name: 'MongoDB', level: 75 },
    { name: 'Oracle', level: 70 },
  ],
  testing: [
    { name: 'JUnit', level: 85 },
    { name: 'Jest', level: 80 },
    { name: 'Mockito', level: 80 },
    { name: 'Selenium', level: 75 },
    { name: 'Postman', level: 85 },
  ],
}

const Skills = () => {
  return (
    <section className="py-20 bg-white dark:bg-gray-800">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold mb-4">Skills & Technologies</h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Technologies I work with
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {Object.entries(skills).map(([category, skillList], categoryIndex) => (
            <motion.div
              key={category}
              className="bg-gray-50 dark:bg-gray-700 p-6 rounded-lg"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: categoryIndex * 0.2 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-semibold mb-6 capitalize">{category}</h3>
              <div className="space-y-4">
                {skillList.map((skill, index) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-2">
                      <span className="font-medium">{skill.name}</span>
                      <span className="text-sm text-gray-600 dark:text-gray-300">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                      <motion.div
                        className="bg-blue-600 h-2 rounded-full"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ duration: 1, delay: index * 0.1 }}
                        viewport={{ once: true }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills