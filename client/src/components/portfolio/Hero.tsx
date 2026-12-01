import { ArrowRight, Github, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";
import profileImage from "@assets/profile.jpg";

interface HeroProps {
  onTabChange?: (tab: string) => void;
}

export default function Hero({ onTabChange }: HeroProps) {
  const handleViewWork = () => {
    if (onTabChange) {
      onTabChange("projects");
    }
    // Scroll to tabs section
    const tabsElement = document.querySelector('[role="tablist"]');
    if (tabsElement) {
      tabsElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleGetInTouch = () => {
    if (onTabChange) {
      onTabChange("contact");
    }
    // Scroll to tabs section
    const tabsElement = document.querySelector('[role="tablist"]');
    if (tabsElement) {
      tabsElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="pt-16 py-24 bg-gradient-to-b from-slate-50 to-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-slate-900 mb-6 tracking-tight">
            Lupita Sanchez
          </h1>
          
          <p className="text-2xl sm:text-3xl text-slate-700 mb-4 max-w-3xl mx-auto font-medium">
            Software Engineer & Data
          </p>
          
          <p className="text-base sm:text-lg text-slate-600 mb-2 max-w-2xl mx-auto">
            <span className="inline-block">Building practical solutions with 5+ years of IT experience</span>
          </p>
          <p className="text-base sm:text-lg text-slate-600 mb-10 max-w-2xl mx-auto">
            <span className="inline-block">B.S. Computer Science, Magna Cum Laude</span>
          </p>
          
          <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
            <Button
              onClick={handleViewWork}
              className="bg-slate-900 text-white hover:bg-slate-800 font-medium"
              size="lg"
            >
              View Projects
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button
              asChild
              variant="outline"
              className="border-slate-300 text-slate-700 hover:bg-slate-50 font-medium"
              size="lg"
            >
              <a href="https://github.com/lupsanchez" target="_blank" rel="noopener noreferrer">
                <Github className="mr-2 h-4 w-4" />
                GitHub
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              className="border-slate-300 text-slate-700 hover:bg-slate-50 font-medium"
              size="lg"
            >
              <a href="https://www.linkedin.com/in/lupita-sanchez-590a7256" target="_blank" rel="noopener noreferrer">
                <Linkedin className="mr-2 h-4 w-4" />
                LinkedIn
              </a>
            </Button>
            {/* TODO: Add Resume button once public resume file is available
            <Button
              asChild
              variant="outline"
              className="border-slate-300 text-slate-700 hover:bg-slate-50 font-medium"
              size="lg"
            >
              <a href="/path/to/resume.pdf" target="_blank" rel="noopener noreferrer">
                <FileText className="mr-2 h-4 w-4" />
                Resume
              </a>
            </Button>
            */}
          </div>
        </div>
      </div>
    </section>
  );
}
