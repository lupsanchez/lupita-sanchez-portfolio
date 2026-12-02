import {
  ArrowLeft,
  BookOpen,
  Calendar,
  GraduationCap,
  ExternalLink,
  Github,
  Play,
  FileText,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import type { Course, Project } from "@shared/schema";
import Footer from "./Footer";

interface CourseDetailProps {
  courseId: string;
}

export default function CourseDetail({ courseId }: CourseDetailProps) {
  const { data: course, isLoading: courseLoading, error } = useQuery<Course>({
    queryKey: ["/api/courses", courseId],
    queryFn: async () => {
      const response = await fetch(`/api/courses/${courseId}`);
      if (!response.ok) throw new Error('Course not found');
      return response.json();
    }
  });

  const { data: projects = [], isLoading: projectsLoading } = useQuery<Project[]>({
    queryKey: ["/api/courses", courseId, "projects"],
    queryFn: async () => {
      const response = await fetch(`/api/courses/${courseId}/projects`);
      if (!response.ok) throw new Error('Failed to fetch projects');
      return response.json();
    },
    enabled: !!courseId
  });

  if (courseLoading) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col">
        <div className="flex-1">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <Link href="/?tab=courses">
                  <Button variant="outline" size="sm">
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Back to Courses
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

  if (error || !course) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col">
        <div className="flex-1">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <Link href="/?tab=courses">
                  <Button variant="outline" size="sm">
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Back to Courses
                  </Button>
                </Link>
              </div>
              <div className="text-center">
                <h2 className="text-2xl font-bold mb-4">Course Not Found</h2>
                <p className="text-muted-foreground">
                  The requested course could not be found.
                </p>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed": return "bg-slate-100 text-slate-700";
      case "current": return "bg-slate-100 text-slate-700";
      case "upcoming": return "bg-slate-100 text-slate-700";
      default: return "bg-slate-100 text-slate-700";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "completed": return "Completed";
      case "current": return "In Progress";
      case "upcoming": return "Upcoming";
      default: return "Unknown";
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <div className="flex-1">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="space-y-6">
            {/* Navigation */}
            <div className="flex items-center space-x-4">
              <Link href="/?tab=courses">
                <Button variant="outline" size="sm">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Courses
                </Button>
              </Link>
            </div>

            {/* Course Header */}
            <div className="bg-slate-50 border border-slate-200 p-6 rounded-lg">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h1 className="text-3xl font-bold text-slate-900 mb-2 tracking-tight">
                    {course.title}
                  </h1>
                  <div className="flex items-center gap-4 text-sm text-slate-600">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="h-4 w-4" />
                      <span>{course.term}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <BookOpen className="h-4 w-4" />
                      <span>{course.credits} {course.credits === 1 ? 'credit' : 'credits'}</span>
                    </div>
                  </div>
                </div>
                <Badge className={getStatusColor(course.status)} variant="secondary">
                  {getStatusText(course.status)}
                </Badge>
              </div>
              
              <p className="text-slate-700 leading-relaxed">
                {course.description}
              </p>
            </div>

            {/* Learning Outcomes */}
            <Card className="border border-slate-200">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-4 flex items-center text-slate-900">
                  <GraduationCap className="h-5 w-5 mr-2 text-slate-600" />
                  Learning Outcomes
                </h3>
                <ul className="space-y-2.5">
                  {course.learningOutcomes?.map((outcome, index) => (
                    <li key={index} className="flex items-start">
                      <span className="inline-block w-1.5 h-1.5 bg-slate-900 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      <span className="text-sm text-slate-700 leading-relaxed">{outcome}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Skills & Technologies */}
            <Card className="border border-slate-200">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-4 text-slate-900">Skills & Technologies</h3>
                <div className="flex flex-wrap gap-1.5">
                  {course.skills?.map((skill, index) => (
                    <Badge key={index} variant="outline" className="bg-slate-50 border-slate-200 text-slate-600 text-xs font-normal">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Course Projects */}
            {projects.length > 0 && (
              <Card className="border border-slate-200">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold mb-4 text-slate-900">Course Projects</h3>
                  <div className="space-y-4">
                    {projects.map((project) => (
                      <div key={project.id} className="border border-slate-200 rounded-lg p-4 hover:border-slate-300 transition-all">
                        <h4 className="text-base font-semibold mb-2 text-slate-900">{project.name}</h4>
                        <p className="text-gray-600 mb-3">{project.description}</p>
                        
                        {project.technologies && project.technologies.length > 0 && (
                          <div className="mb-3">
                            <div className="flex flex-wrap gap-1">
                              {project.technologies.map((tech, index) => (
                                <Badge key={index} variant="outline" className="text-xs">
                                  {tech}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        )}

                        <div className="flex space-x-2">
                          {project.githubUrl && (
                            <Button size="sm" variant="outline" asChild>
                              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                                <Github className="h-4 w-4 mr-1" />
                                Code
                              </a>
                            </Button>
                          )}
                          {project.demoUrl && (
                            <Button size="sm" variant="outline" asChild>
                              <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                                <ExternalLink className="h-4 w-4 mr-1" />
                                {project.demoUrl.includes('colab.research.google.com') ? 'Notebook' : 'Demo'}
                              </a>
                            </Button>
                          )}
                          {project.videoUrl && (
                            <Button size="sm" variant="outline" asChild>
                              <a href={project.videoUrl} target="_blank" rel="noopener noreferrer">
                                <Play className="h-4 w-4 mr-1" />
                                Video
                              </a>
                            </Button>
                          )}
                          {project.documentUrl && (
                            <Button size="sm" variant="outline" asChild>
                              <a href={project.documentUrl} target="_blank" rel="noopener noreferrer">
                                <FileText className="h-4 w-4 mr-1" />
                                Docs
                              </a>
                            </Button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {projectsLoading && (
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-4">Course Projects</h3>
                  <div className="animate-pulse">
                    <div className="h-4 bg-gray-200 rounded mb-2"></div>
                    <div className="h-4 bg-gray-200 rounded w-3/4"></div>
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