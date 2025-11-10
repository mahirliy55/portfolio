"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Briefcase, Calendar } from "lucide-react";

const experiences = [
  {
    company: "Quberts Tecnologies",
    position: "Co-Founder",
    period: "Aug 2025 - Present",
    location: "London Area, United Kingdom · Remote",
    description: [
      "Co-founded and leading the technology vision for Quberts Tecnologies",
      "Building innovative solutions and driving technical strategy",
      "Managing product development and technical team",
      "Establishing company culture and best practices"
    ],
    technologies: ["React", "Next.js", "TypeScript", "Node.js", "AWS", "Leadership"],
  },
  {
    company: "Teamlify",
    position: "Senior Flutter Developer",
    period: "Aug 2024 - Present · 1 yr 4 mos",
    location: "London Area, United Kingdom · Remote",
    description: [
      "Developing cross-platform mobile applications using Flutter",
      "Building scalable and performant mobile solutions",
      "Implementing modern mobile development patterns and best practices",
      "Collaborating with design and backend teams for seamless integration"
    ],
    technologies: ["Flutter", "Dart", "React", "React Native", "Mobile Development"],
  },
  {
    company: "BAYSART",
    position: "Senior Frontend Developer",
    period: "Oct 2022 - Present · 3 yrs 2 mos",
    location: "Baku, Baku Economic Zone, Azerbaijan · Remote",
    description: [
      "Leading frontend development projects and mentoring junior developers",
      "Architecting and implementing complex web applications",
      "Optimizing application performance and user experience",
      "Implementing modern frontend technologies and best practices"
    ],
    technologies: ["React", "React Native", "TypeScript", "Next.js", "Tailwind CSS"],
  },
  {
    company: "DuoSoft",
    position: "Middle Frontend Developer",
    period: "Mar 2023 - Aug 2024 · 1 yr 6 mos",
    location: "İstanbul, Türkiye · Remote",
    description: [
      "Developed and maintained responsive web applications",
      "Built reusable components and frontend libraries",
      "Collaborated with backend developers to integrate APIs",
      "Ensured code quality through testing and code reviews"
    ],
    technologies: ["HTML", "CSS", "JavaScript", "React.js", "Redux", "Git"],
  },
];

export function Experience() {
  return (
    <section id="experience" className="py-20 bg-gray-50 dark:bg-gray-900/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Section Title */}
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Work Experience</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-4" />
            <p className="text-gray-600 dark:text-gray-400">
              My professional journey in software development
            </p>
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 to-purple-500 hidden md:block" />

            {/* Experience Cards */}
            <div className="space-y-8">
              {experiences.map((exp, index) => (
                <div key={index} className="relative">
                  {/* Timeline Dot */}
                  <div className="absolute left-8 -translate-x-1/2 w-4 h-4 bg-blue-500 rounded-full border-4 border-white dark:border-gray-900 hidden md:block" />

                  {/* Content */}
                  <Card className="md:ml-16 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                    <CardContent className="p-6">
                      <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                        <div>
                          <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-1">
                            {exp.position}
                          </h3>
                          <div className="flex items-center text-blue-600 dark:text-blue-400 font-semibold mb-2">
                            <Briefcase className="h-4 w-4 mr-2" />
                            {exp.company}
                          </div>
                        </div>
                        <div className="flex items-center text-gray-600 dark:text-gray-400 text-sm">
                          <Calendar className="h-4 w-4 mr-2" />
                          {exp.period}
                        </div>
                      </div>

                      <p className="text-sm text-gray-500 dark:text-gray-500 mb-4">
                        {exp.location}
                      </p>

                      <ul className="space-y-2 mb-4">
                        {exp.description.map((item, i) => (
                          <li key={i} className="flex items-start text-gray-700 dark:text-gray-300">
                            <span className="inline-block w-1.5 h-1.5 bg-blue-500 rounded-full mr-3 mt-2 flex-shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech, i) => (
                          <Badge key={i} variant="outline" className="text-xs">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

