import { BookOpen, ArrowRight, Calendar, GraduationCap } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import type { Course } from "@shared/schema";

export default function Courses() {
  const { data: courses = [], isLoading } = useQuery<Course[]>({
    queryKey: ["/api/courses"],
  });

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-4">Academic Coursework</h2>
          <p className="text-lg text-muted-foreground">Loading courses...</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <Card key={i} className="animate-pulse">
              <CardContent className="p-6">
                <div className="h-6 bg-gray-200 rounded mb-2"></div>
                <div className="h-4 bg-gray-200 rounded mb-4"></div>
                <div className="h-20 bg-gray-200 rounded"></div>
              </CardContent>
            </Card>
          ))}
        </div>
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

  // Sort courses chronologically
  const sortedCourses = [...courses].sort((a, b) => {
    // Parse term format: "Fall 2023 - Term A"
    const parseTermOrder = (term: string) => {
      const [seasonYear, termPart] = term.split(' - ');
      const [season, year] = seasonYear.split(' ');
      
      // Season order: Spring = 1, Summer = 2, Fall = 3
      const seasonOrder = {
        'Spring': 1,
        'Summer': 2,
        'Fall': 3
      };
      
      // Term part order: Term A = 1, Term B = 2
      const termOrder = termPart === 'Term A' ? 1 : 2;
      
      return parseInt(year) * 100 + (seasonOrder[season as keyof typeof seasonOrder] || 0) * 10 + termOrder;
    };
    
    return parseTermOrder(a.term) - parseTermOrder(b.term);
  });

  const totalCredits = courses.reduce((sum, course) => sum + course.credits, 0);
  const completedCredits = courses
    .filter(course => course.status === "completed")
    .reduce((sum, course) => sum + course.credits, 0);

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-slate-900 mb-3 tracking-tight">Academic Coursework</h2>
        <p className="text-base text-slate-600 mb-4">
          Computer Science Bachelor's Degree Program at California State University, Monterey Bay
        </p>
        <div className="flex flex-wrap gap-4 text-sm text-slate-600">
          <div className="flex items-center gap-2">
            <GraduationCap className="h-4 w-4" />
            <span>{completedCredits} of {totalCredits} credits completed</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            <span>Graduated: August 2025</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sortedCourses.map((course, index) => {
          const accentColors = ['#64748B', '#5F8A6E', '#6B7FA8', '#A88B5F', '#A86B85'];
          const accentColor = accentColors[index % accentColors.length];
          return (
            <Card key={course.id} className="border border-slate-200 hover:border-slate-300 overflow-hidden transition-all duration-200 flex flex-col">
              <div className="h-[3px]" style={{ backgroundColor: accentColor }} />
              <CardContent className="p-6 flex flex-col flex-1">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="text-xl font-semibold text-slate-900">
                    {course.title}
                  </h3>
                  <Badge className={getStatusColor(course.status)} variant="secondary">
                    {getStatusText(course.status)}
                  </Badge>
                </div>

                <div className="flex items-center gap-2 text-xs text-slate-500 mb-3">
                  <BookOpen className="h-4 w-4" />
                  <span>{course.credits} {course.credits === 1 ? 'credit' : 'credits'}</span>
                  <span>•</span>
                  <span>{course.term}</span>
                </div>

                <div className="mb-4 overflow-hidden" style={{ maxHeight: 'calc(1.5rem * 3)' }}>
                  <p className="text-sm text-slate-600 leading-relaxed" style={{ display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                    {course.description}
                  </p>
                </div>

                <div className="mt-auto">
                  <div style={{ minHeight: '32px' }}>
                    <Link href={`/courses/${course.id}`}>
                      <Button variant="outline" className="w-full">
                        View Details
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}