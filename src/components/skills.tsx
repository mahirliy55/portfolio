"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const skillCategories = [
  {
    title: "Frontend",
    skills: [
      "React", "Next.js", "TypeScript", "JavaScript", "HTML5", "CSS3",
      "Tailwind CSS", "shadcn/ui", "Redux", "React Query", "Framer Motion"
    ],
    color: "from-blue-500 to-cyan-500",
  },
  {
    title: "Backend",
    skills: [
      "Node.js", "Express", "Python", "Django", "FastAPI", 
      "REST APIs", "GraphQL", "PostgreSQL", "MongoDB", "Redis"
    ],
    color: "from-green-500 to-emerald-500",
  },
  {
    title: "DevOps & Tools",
    skills: [
      "Git", "Docker", "AWS", "CI/CD", "Linux", 
      "Nginx", "GitHub Actions", "Vercel", "Terraform"
    ],
    color: "from-purple-500 to-pink-500",
  },
  {
    title: "Other",
    skills: [
      "Agile/Scrum", "System Design", "Microservices", 
      "Testing (Jest, Cypress)", "WebSockets", "OAuth"
    ],
    color: "from-orange-500 to-red-500",
  },
];

export function Skills() {
  return (
    <section id="skills" className="py-20 bg-white dark:bg-black">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Title */}
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 text-gray-900 dark:text-white">Skills & Technologies</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-4" />
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              A comprehensive toolkit for building modern, scalable applications
            </p>
          </div>

          {/* Skills Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {skillCategories.map((category, index) => (
              <Card key={index} className="group hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 overflow-hidden bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
                <div className={`h-2 bg-gradient-to-r ${category.color}`} />
                <CardContent className="p-6">
                  <h3 className="text-2xl font-semibold mb-6 flex items-center text-gray-900 dark:text-white">
                    <span className={`w-1 h-6 bg-gradient-to-b ${category.color} mr-3 rounded-full`} />
                    {category.title}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, skillIndex) => (
                      <Badge
                        key={skillIndex}
                        variant="secondary"
                        className="px-3 py-1 text-sm hover:scale-105 transition-transform cursor-default"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

