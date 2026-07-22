"use client";

import { Briefcase, Calendar, MapPin, Globe } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";
import AnimatedSectionHeader from "./AnimatedSectionHeader";

export default function Experience() {
  const experiences = [
    {
      company: "Viral Nation",
      location: "Mississauga, Canada",
      period: "Aug 2024 - Present",
      role: "Intermediate Software Engineer I",
      responsibilities: ["Designed and implemented flexible, robust, and scalable APIs, along with supporting infrastructure and developer tools",
"Conducted thorough code reviews and managed deployments upon task completion",
"Developed clean, efficient code for VN’s digital platform, innovative web and mobile products, and partner-integrated applications",
"Integrated user-facing elements with server-side logic and designed efficient data schemas and storage solutions, including relational databases, key-value stores, and distributed architectures",
"Built and optimized scalable, low-latency, high-availability web and mobile applications",
"Wrote reusable, testable, and secure code while maintaining high-quality standards",
"Implemented Test-Driven Development (TDD) and automated testing to ensure code reliability",
"Provided end-to-end support for software systems, from design and development to deployment and maintenance",
"Ensured designs and code were well-documented, scalable, and maintainable for customers and stakeholders",
"Thrived in a fast-paced, agile environment while maintaining high-quality work standards",
"Proactively monitored systems for incidents, escalated issues to stakeholders, and took ownership of resolving problems",
"Stayed up to date with emerging web and mobile technologies, continuously enhancing technical skills",
      ],
    },
    {
      company: "Viral Nation",
      location: "Mississauga, Canada",
      period: "Mar 2023 - Aug 2024",
      role: "Software Engineer",
      responsibilities: [
        "Collaborated with front-end and UX/UI engineers using Apollo GraphQL, ReactJS, and Typescript to enhance project development speed and quality.",
        "Partnered with DevOps, backend, and AI professionals to optimize data structures and API calls for both Apollo and REST APIs.",
        "Created responsive interfaces with React.js and Redux",
        "Refactored applications to adhere to ReactJS best practices and SOLID coding principles, ensuring code quality and maintainability.",
      ],
    },
    {
      company: "Brainstation",
      location: "Toronto, Canada",
      period: "Apr 2023 - Nov 2024",
      role: "Teaching Assistant",
      responsibilities: [
        `Teaching assistant for part-time students attending BrainStation's Full Stack Software Engineering Program`,
        `The technologies learned as part of the program include JavaScript (ES6), Node, React, Express, Node, MySQL, Deployment (Heroku), Testing(Jest) and Agile Development`,
        `Graded assignments and provide feedback on progress`,
        `Conducted code review for ~ 20 students`,
        `Participated in weekly retros and stand-ups with Education Team`,
        `Promoted cross-collaboration for students in Web Development, UX Design, and Data Science`,
        `Provided 1-on-1 mentorship for students`
      ],
    },
  ];

  return (
    <section
      id="experience"
      className="py-20 bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-indigo-900 transition-colors duration-300 overflow-hidden relative"
    >
      <div className="container mx-auto px-6 relative z-10">
        <AnimatedSectionHeader title="Professional Experience" />
        <div className="space-y-16">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg transition-all duration-300 hover:shadow-2xl relative overflow-hidden group"
            >
              <div
                className="absolute top-0 right-0 w-32 h-32 bg-blue-200 dark:bg-blue-700 rounded-bl-full z-0 opacity-50 
                transition-transform duration-300 group-hover:scale-110"
              ></div>
              <div className="relative z-10">
                <h3 className="text-2xl font-semibold mb-2 dark:text-white flex items-center">
                  {exp.company === "Freelance" ? (
                    <Globe className="w-6 h-6 mr-2 text-blue-500" />
                  ) : null}
                  {exp.company}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4 flex items-center">
                  <MapPin className="w-4 h-4 mr-2" />
                  {exp.location}
                </p>
                <p className="text-gray-600 dark:text-gray-300 mb-4 flex items-center">
                  <Calendar className="w-4 h-4 mr-2" />
                  {exp.period}
                </p>
                <p className="text-xl font-medium mb-4 dark:text-gray-200 flex items-center">
                  <Briefcase className="w-5 h-5 mr-2" />
                  {exp.role}
                </p>
                <ul className="list-none space-y-2">
                  {exp.responsibilities.map((resp, idx) => (
                    <li
                      key={idx}
                      className="text-gray-700 dark:text-gray-300 flex items-start"
                    >
                      <span className="text-blue-500 mr-2">•</span>
                      {resp}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      <div className="absolute bottom-0 right-0 w-64 h-64 -mb-32 -mr-32 opacity-20">
        <Image
          src="/placeholder.svg?height=256&width=256"
          alt="Decorative background"
          width={256}
          height={256}
        />
      </div>
    </section>
  );
}
