'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

const Hero = () => {
  return (
    <section className="h-screen flex items-center justify-center relative overflow-hidden bg-gray-600 bg-gradient-to-br from-gray-500 via-gray-600 to-gray-700">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 -left-4 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-0 -right-4 w-72 h-72 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      {/* Content */}
      <div className="z-10 text-center text-white">
        {/* profile image */}
        <div className="mx-auto mb-8 w-48 h-48 rounded-full overflow-hidden border-4 border-white">
          <Image
            src="/images/profile/your-photo.jpg"
            alt="Your Name"
            width={192}
            height={192}
            className="object-cover"
          />
        </div>
        <motion.h1
          className="text-6xl md:text-7xl font-bold mb-4"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Hey, I&apos;m Yashwanth Reddy Yanala
        </motion.h1>
        <motion.p
          className="text-2xl md:text-3xl mb-8"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Full Stack Software Engineer
        </motion.p>
        <motion.p
          className="text-lg mb-8 max-w-2xl mx-auto px-4"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Full stack developer specializing in scalable SaaS applications, cloud services, and efficient system design.
        </motion.p>
        <motion.div
          className="flex gap-4 justify-center flex-wrap px-4"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <button
            onClick={() => {
              const el = document.querySelector('#projects')
              if (el) el.scrollIntoView({ behavior: 'smooth' })
            }}
            className="border-2 border-white hover:bg-white hover:text-blue-600 px-8 py-3 rounded-lg font-semibold transition-all"
          >
            View Projects
          </button>
          <button
            onClick={() => {
              const el = document.querySelector('#contact')
              if (el) el.scrollIntoView({ behavior: 'smooth' })
            }}
            className="border-2 border-white hover:bg-white hover:text-blue-600 px-8 py-3 rounded-lg font-semibold transition-all"
          >
            Contact Me
          </button>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero