import { ArrowRight, Mail } from "lucide-react";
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
    <section id="home" className="pt-16 py-20 gradient-bg">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center text-white">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
            Lupita Sanchez
          </h1>
          
          <p className="text-xl sm:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto">
            Software Engineer & Data | B.S. Computer Science, Magna Cum Laude
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={handleViewWork}
              className="bg-white text-primary hover:bg-blue-50 shadow-lg hover:shadow-xl"
              size="lg"
            >
              View My Projects
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button
              onClick={handleGetInTouch}
              variant="outline"
              className="border-2 border-white text-white bg-transparent hover:bg-white hover:text-primary"
              size="lg"
            >
              Get In Touch
              <Mail className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
