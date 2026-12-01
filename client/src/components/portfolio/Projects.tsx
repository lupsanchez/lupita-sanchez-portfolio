import {
  FileText,
  Code,
  Database,
  Smartphone,
  Globe,
  ArrowRight,
  Github,
  ExternalLink,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import type { PortfolioProject } from "@shared/schema";

const categoryIcons = {
  "Web Development": Globe,
  "Full-Stack Development": Code,
  "Mobile Development": Smartphone,
  Database: Database,
  default: FileText,
};


const categoryGradients = {
  "Web Development": "from-blue-500 to-purple-500",
  "Full-Stack Development": "from-emerald-500 to-teal-500",
  "Mobile Development": "from-pink-500 to-rose-500",
  Database: "from-orange-500 to-red-500",
  default: "from-gray-500 to-slate-500",
};

export default function Projects() {
  const {
    data: projects = [],
    isLoading,
    error,
  } = useQuery<PortfolioProject[]>({
    queryKey: ["/api/portfolio-projects"],
    queryFn: () => fetch("/api/portfolio-projects").then((res) => res.json()),
  });

  if (isLoading) {
    return (
      <section id="projects" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-4">
              Featured Projects
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Here are some of the projects I've worked on that showcase my
              skills in full-stack development and problem-solving.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="border border-slate-200 overflow-hidden">
                <Skeleton className="h-48 w-full" />
                <CardContent className="p-6">
                  <Skeleton className="h-6 w-3/4 mb-3" />
                  <Skeleton className="h-4 w-full mb-2" />
                  <Skeleton className="h-4 w-5/6 mb-4" />
                  <div className="flex gap-2 mb-4">
                    <Skeleton className="h-6 w-16" />
                    <Skeleton className="h-6 w-20" />
                    <Skeleton className="h-6 w-18" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (error || projects.length === 0) {
    return (
      <section id="projects" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-4">
              Featured Projects
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Here are some of the projects I've worked on that showcase my
              skills in full-stack development and problem-solving.
            </p>
          </div>

          <div className="text-center py-12">
            <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 text-lg">No projects available yet.</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-slate-900 mb-3 tracking-tight">
            Featured Projects
          </h2>
          <p className="text-base text-slate-600 max-w-2xl">
            Here are some of the projects I've worked on that showcase my skills
            in full-stack development and problem-solving.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => {
            return (
              <Card
                key={project.id}
                className="border border-slate-200 hover:border-slate-300 overflow-hidden transition-all duration-200 group flex flex-col"
              >
                <div className="h-48 overflow-hidden bg-slate-50">
                  {project.imageUrl ? (
                    <img
                      src={project.imageUrl}
                      alt={project.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-slate-100 flex items-center justify-center">
                      <Code className="text-slate-400 h-12 w-12" />
                    </div>
                  )}
                </div>
                <CardContent className="p-6 flex flex-col h-full">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="text-xl font-semibold text-slate-900">
                      {project.title}
                    </h3>
                    {project.status === 'in_development' && (
                      <Badge variant="secondary" className="bg-slate-100 text-slate-700 text-xs font-normal whitespace-nowrap">
                        In Development
                      </Badge>
                    )}
                  </div>
                  <div className="mb-4 overflow-hidden" style={{ maxHeight: 'calc(1.5rem * 3)' }}>
                    <p className="text-sm text-slate-600 leading-relaxed" style={{ display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                      {project.summary || project.description}
                    </p>
                  </div>
                  <div className="mt-auto">
                    {project.technologies && project.technologies.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {project.technologies.slice(0, 5).map((tech) => (
                          <Badge
                            key={tech}
                            variant="outline"
                            className="bg-slate-50 border-slate-200 text-slate-600 text-xs font-normal"
                          >
                            {tech}
                          </Badge>
                        ))}
                        {project.technologies.length > 5 && (
                          <Badge variant="outline" className="bg-slate-50 border-slate-200 text-slate-600 text-xs font-normal">
                            +{project.technologies.length - 5} more
                          </Badge>
                        )}
                      </div>
                    )}
                    {(project.githubUrl || project.demoUrl) && (
                      <div className="flex gap-2">
                        {project.githubUrl && (
                          <Button
                            variant="outline"
                            size="sm"
                            className="flex-1 text-sm border-slate-300 text-slate-700 hover:bg-slate-50"
                            asChild
                          >
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <Github className="mr-1.5 h-4 w-4" />
                              GitHub
                            </a>
                          </Button>
                        )}
                        {project.demoUrl && (
                          <Button
                            size="sm"
                            className="flex-1 text-sm bg-slate-900 hover:bg-slate-800 text-white"
                            asChild
                          >
                            <a
                              href={project.demoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <ExternalLink className="mr-1.5 h-4 w-4" />
                              Live Demo
                            </a>
                          </Button>
                        )}
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
