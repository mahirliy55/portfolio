"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Download, Package } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const packages = [
  {
    name: "stellar-id",
    emoji: "",
    description:
      "A TypeScript library for generating unique, deterministic, star-themed identifiers using real astronomical data. Stellar ID combines cryptography with the beauty of astronomy—every ID includes a real star name, scientific data, and a hash. Perfect for memorable project IDs, user sessions, and more.",
    npmLink: "https://www.npmjs.com/package/stellar-id",
    image: "/stellar.png",
    featured: true,
    bgColor: "bg-black",
    technologies: ["TypeScript", "Cryptography", "Astronomy Data"],
  },
  {
    name: "keyboard-heatmap",
    emoji: "",
    description:
      "A beautiful, lightweight TypeScript package for tracking keyboard usage and generating stunning heatmap visualizations",
    npmLink: "https://www.npmjs.com/package/keyboard-heatmap",
    image: "/keyboard.png",
    featured: true,
    bgColor: "bg-black",
    technologies: ["TypeScript", "Data Visualization", "Browser API"],
  },
  {
    name: "typerly",
    emoji: "",
    description:
      "A modern, zero-dependency React component for creating smooth and elegant typewriter animations. Built entirely with TypeScript, it provides full type safety and a minimal API that makes it effortless to integrate into any React project.",
    npmLink: "https://www.npmjs.com/package/typerly",
    image: "/typerly.png",
    featured: false,
    bgColor: "bg-black",
    technologies: ["React", "TypeScript", "Animation", "Zero-dependency"],
  },
];

export function NpmPackages() {
  return (
    <section id="npm-packages" className="py-20 bg-gray-50 dark:bg-black">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Section Title */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white">
                My
              </h2>
              <div className="flex items-center justify-center w-20 h-20 bg-white dark:bg-gray-800 rounded-lg p-2">
                <svg viewBox="0 0 780 250" className="w-full h-full">
                  <path
                    fill="#CB3837"
                    d="M240,250h100v-50h100V0H240V250z M340,50h50v100h-50V50z M480,0v200h100V50h50v150h50V50h50v150h50V0H480z M0,200h100V50h50v150h50V0H0V200z"
                  />
                </svg>
              </div>
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white">
                Packages
              </h2>
            </div>
            <div className="w-20 h-1 bg-red-600 mx-auto mb-4" />
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Open-source TypeScript packages published on NPM. Built with
              modern best practices and full type safety.
            </p>
          </div>

          {/* Packages Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <Card
                key={index}
                className="group overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800"
              >
                {/* Package Header with Image */}
                <div
                  className={`relative h-64 ${pkg.bgColor} flex items-center justify-center overflow-hidden`}
                >
                  {pkg.featured && (
                    <Badge className="absolute top-4 right-4 bg-blue-600 text-white z-20">
                      Featured
                    </Badge>
                  )}
                  <div className="relative z-10 w-full h-full flex items-center justify-center p-6">
                    <Image
                      src={pkg.image}
                      alt={`${pkg.name} logo`}
                      width={200}
                      height={200}
                      className="object-contain"
                      priority
                    />
                  </div>
                </div>

                <CardHeader>
                  <CardTitle className="text-xl text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors flex items-center gap-2">
                    <code className="bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded text-sm font-mono">
                      {pkg.name}
                    </code>
                    <span>{pkg.emoji}</span>
                  </CardTitle>
                  <CardDescription className="line-clamp-4 text-sm">
                    {pkg.description}
                  </CardDescription>
                </CardHeader>

                <CardContent>
                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {pkg.technologies.map((tech, i) => (
                      <Badge key={i} variant="secondary" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2">
                    <Button size="sm" asChild className="flex-1">
                      <Link
                        href={pkg.npmLink}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Download className="h-4 w-4 mr-2" />
                        NPM
                      </Link>
                    </Button>
                    <Button size="sm" variant="outline" asChild>
                      <Link
                        href={pkg.npmLink}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </Link>
                    </Button>
                  </div>

                  {/* Install Command */}
                  <div className="mt-4 p-2 bg-gray-100 dark:bg-gray-800 rounded-md">
                    <code className="text-xs text-gray-600 dark:text-gray-400 font-mono">
                      npm i {pkg.name}
                    </code>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Stats or CTA */}
          <div className="mt-12 text-center">
            <Card className="max-w-2xl mx-auto bg-red-50 dark:bg-red-950/20 border-red-200 dark:border-red-900">
              <CardContent className="p-6">
                <div className="flex items-center justify-center gap-4 mb-4">
                  <Package className="h-8 w-8 text-red-600 dark:text-red-400" />
                  <div className="text-left">
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                      {packages.length}+ Packages
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      Published on NPM Registry
                    </p>
                  </div>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                  All packages are open-source, well-documented, and actively
                  maintained. Feel free to use them in your projects!
                </p>
                <Button size="lg" variant="outline" asChild>
                  <Link
                    href="https://www.npmjs.com/~yusif"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink className="h-5 w-5 mr-2" />
                    View All on NPM
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
