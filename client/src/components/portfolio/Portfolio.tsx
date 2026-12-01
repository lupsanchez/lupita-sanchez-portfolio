import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Hero from "./Hero";
import Projects from "./Projects";
import Courses from "./Courses";
import About from "./About";
import Contact from "./Contact";
import Footer from "./Footer";
import CourseDetail from "./CourseDetail";
import ProjectDetail from "./ProjectDetail";

interface PortfolioProps {
  courseId?: string;
  projectId?: string;
}

export default function Portfolio({ courseId, projectId }: PortfolioProps) {
  const [activeTab, setActiveTab] = useState("about");
  const [location] = useLocation();

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const tabParam = urlParams.get('tab');
    if (tabParam && ['projects', 'courses', 'about', 'contact'].includes(tabParam)) {
      setActiveTab(tabParam);
    }
  }, [location]);

  if (courseId) {
    return <CourseDetail courseId={courseId} />;
  }

  if (projectId) {
    return <ProjectDetail projectId={projectId} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Hero Section - Always visible */}
      <Hero onTabChange={setActiveTab} />
      
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col">
        {/* Tabbed Navigation */}
        <div className="bg-white shadow-sm border-b border-slate-200 sticky top-0 z-40">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-4 bg-slate-50 rounded-none h-12">
                <TabsTrigger 
                  value="projects" 
                  className="data-[state=active]:bg-white data-[state=active]:text-primary font-medium"
                >
                  Projects
                </TabsTrigger>
                <TabsTrigger 
                  value="courses" 
                  className="data-[state=active]:bg-white data-[state=active]:text-primary font-medium"
                >
                  Courses
                </TabsTrigger>
                <TabsTrigger 
                  value="about" 
                  className="data-[state=active]:bg-white data-[state=active]:text-primary font-medium"
                >
                  About
                </TabsTrigger>
                <TabsTrigger 
                  value="contact" 
                  className="data-[state=active]:bg-white data-[state=active]:text-primary font-medium"
                >
                  Contact
                </TabsTrigger>
              </TabsList>
              
              {/* Content Area - takes remaining space */}
              <div className="flex-1">
                <TabsContent value="projects" className="mt-0 min-h-[400px]">
                  <Projects />
                </TabsContent>
                
                <TabsContent value="courses" className="mt-0 min-h-[400px]">
                  <Courses />
                </TabsContent>
                
                <TabsContent value="about" className="mt-0 min-h-[400px]">
                  <About />
                </TabsContent>
                
                <TabsContent value="contact" className="mt-0 min-h-[400px]">
                  <Contact />
                </TabsContent>
              </div>
            </Tabs>
          </div>
        </div>
      </div>
      
      {/* Footer - always at bottom */}
      <Footer />
    </div>
  );
}