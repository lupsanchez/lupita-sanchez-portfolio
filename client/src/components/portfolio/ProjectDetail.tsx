import {
  ArrowLeft,
  ExternalLink,
  Github,
  Code,
  Globe,
  Database,
  Smartphone,
  FileText,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import type { PortfolioProject } from "@shared/schema";
import Footer from "./Footer";

interface ProjectDetailProps {
  projectId: string;
}

const categoryIcons: Record<string, typeof Code> = {
  "Web Development": Globe,
  "Full-Stack Development": Code,
  "Mobile Development": Smartphone,
  Database: Database,
};

const categoryGradients: Record<string, string> = {
  "Web Development": "from-blue-500 to-purple-500",
  "Full-Stack Development": "from-emerald-500 to-teal-500",
  "Mobile Development": "from-pink-500 to-rose-500",
  Database: "from-orange-500 to-red-500",
};

export default function ProjectDetail({ projectId }: ProjectDetailProps) {
  const { data: project, isLoading, error } = useQuery<PortfolioProject>({
    queryKey: ["/api/portfolio-projects", projectId],
    queryFn: async () => {
      const response = await fetch(`/api/portfolio-projects/${projectId}`);
      if (!response.ok) throw new Error("Project not found");
      return response.json();
    },
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col">
        <div className="flex-1">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <Link href="/?tab=projects">
                  <Button variant="outline" size="sm">
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Back to Projects
                  </Button>
                </Link>
              </div>
              <div className="animate-pulse">
                <div className="h-8 bg-gray-200 rounded mb-4 w-1/2"></div>
                <div className="h-4 bg-gray-200 rounded mb-2 w-1/3"></div>
                <div className="h-20 bg-gray-200 rounded"></div>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col">
        <div className="flex-1">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <Link href="/?tab=projects">
                  <Button variant="outline" size="sm">
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Back to Projects
                  </Button>
                </Link>
              </div>
              <div className="text-center">
                <h2 className="text-2xl font-bold mb-4">Project Not Found</h2>
                <p className="text-muted-foreground">
                  The requested project could not be found.
                </p>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const IconComponent = categoryIcons[project.category || ""] || FileText;
  const gradient = categoryGradients[project.category || ""] || "from-gray-500 to-slate-500";

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed": return "bg-green-100 text-green-800";
      case "in-progress": return "bg-blue-100 text-blue-800";
      case "planned": return "bg-gray-100 text-gray-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "completed": return "Completed";
      case "in-progress": return "In Progress";
      case "planned": return "Planned";
      default: return status.charAt(0).toUpperCase() + status.slice(1);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <div className="flex-1">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="space-y-6">
            <div className="flex items-center space-x-4">
              <Link href="/?tab=projects">
                <Button variant="outline" size="sm">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Projects
                </Button>
              </Link>
            </div>

            <div className={`bg-gradient-to-r ${gradient} p-8 rounded-lg flex items-center justify-center`}>
              <IconComponent className="text-white h-20 w-20" />
            </div>

            <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-lg">
              <div className="flex justify-between items-start mb-4">
                <h1 className="text-3xl font-bold text-gray-900">
                  {project.title}
                </h1>
                {project.status && (
                  <Badge className={getStatusColor(project.status)}>
                    {getStatusText(project.status)}
                  </Badge>
                )}
              </div>

              {project.category && (
                <p className="text-sm text-gray-600 mb-4">{project.category}</p>
              )}

              <p className="text-gray-700 leading-relaxed">
                {project.description}
              </p>
            </div>

            {project.technologies && project.technologies.length > 0 && (
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-4">Technologies</h3>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <Badge key={tech} variant="outline" className="bg-gray-50">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {(project.githubUrl || project.demoUrl) && (
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-4">Links</h3>
                  <div className="flex space-x-3">
                    {project.githubUrl && (
                      <Button variant="outline" asChild>
                        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                          <Github className="h-4 w-4 mr-2" />
                          View on GitHub
                        </a>
                      </Button>
                    )}
                    {project.demoUrl && (
                      <Button variant="outline" asChild>
                        <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="h-4 w-4 mr-2" />
                          Live Demo
                        </a>
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}