import {
  FileText,
  Code,
  Database,
  Smartphone,
  Globe,
  ArrowRight,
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
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-4">
            Featured Projects
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Here are some of the projects I've worked on that showcase my skills
            in full-stack development and problem-solving.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => {
            const IconComponent =
              categoryIcons[project.category as keyof typeof categoryIcons] ||
              categoryIcons.default;
            const gradient =
              categoryGradients[
                project.category as keyof typeof categoryGradients
              ] || categoryGradients.default;

            return (
              <Card
                key={project.id}
                className="card-hover border border-slate-200 overflow-hidden group"
              >
                <div
                  className={`h-48 bg-gradient-to-r ${gradient} flex items-center justify-center`}
                >
                  <IconComponent className="text-white text-4xl h-16 w-16" />
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-slate-800 mb-3">
                    {project.title}
                  </h3>
                  <p className="text-slate-600 mb-4 leading-relaxed line-clamp-3">
                    {project.description}
                  </p>
                  {project.technologies && project.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.technologies.map((tech) => (
                        <Badge
                          key={tech}
                          variant="outline"
                          className="bg-slate-50"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  )}
                  <Link href={`/projects/${project.id}`}>
                    <Button variant="outline" className="w-full">
                      View Details
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
