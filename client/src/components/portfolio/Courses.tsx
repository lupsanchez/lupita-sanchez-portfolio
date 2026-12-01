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
      case "completed": return "bg-green-100 text-green-800";
      case "current": return "bg-blue-100 text-blue-800";
      case "upcoming": return "bg-gray-100 text-gray-800";
      default: return "bg-gray-100 text-gray-800";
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
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold mb-4">Academic Coursework</h2>
        <p className="text-lg text-muted-foreground mb-4">
          Computer Science Bachelor's Degree Program at California State University, Monterey Bay
        </p>
        <div className="flex justify-center space-x-6 text-sm">
          <div className="flex items-center space-x-2">
            <GraduationCap className="h-4 w-4" />
            <span>{completedCredits} of {totalCredits} credits completed</span>
          </div>
          <div className="flex items-center space-x-2">
            <Calendar className="h-4 w-4" />
            <span>Expected graduation: August 2025</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sortedCourses.map((course) => (
          <Card key={course.id} className="hover:shadow-lg transition-shadow duration-300">
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center space-x-2">
                  <BookOpen className="h-5 w-5 text-blue-600" />
                  <span className="text-sm font-medium text-gray-600">
                    {course.credits} {course.credits === 1 ? 'credit' : 'credits'}
                  </span>
                </div>
                <Badge className={getStatusColor(course.status)}>
                  {getStatusText(course.status)}
                </Badge>
              </div>

              <h3 className="text-lg font-semibold mb-2 text-gray-900">
                {course.title}
              </h3>
              
              <p className="text-sm text-gray-600 mb-3">
                {course.term}
              </p>

              <p className="text-sm text-gray-700 mb-4 line-clamp-3">
                {course.description}
              </p>

              <Link href={`/courses/${course.id}`}>
                <Button variant="outline" className="w-full">
                  View Details
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}