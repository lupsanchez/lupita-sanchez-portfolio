import { GraduationCap, Lightbulb, Code, Wrench } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import profileImage from "@assets/profile.jpg";

export default function About() {
  const programmingLanguages = [
    { name: "TypeScript", color: "bg-blue-100 text-blue-800" },
    { name: "JavaScript", color: "bg-yellow-100 text-yellow-800" },
    { name: "Python", color: "bg-sky-100 text-sky-800" },
    { name: "SQL", color: "bg-purple-100 text-purple-800" },
  ];

  const webTechnologies = [
    { name: "React", color: "bg-cyan-100 text-cyan-800" },
    { name: "Node.js", color: "bg-green-100 text-green-800" },
    { name: "Express", color: "bg-gray-100 text-gray-800" },
    { name: "Supabase", color: "bg-emerald-100 text-emerald-800" },
    { name: "PostgreSQL", color: "bg-blue-100 text-blue-800" },
  ];

  const tools = [
    { name: "Git", color: "bg-gray-100 text-gray-800" },
    { name: "Pandas", color: "bg-blue-100 text-blue-800" },
    { name: "Figma", color: "bg-purple-100 text-purple-800" },
  ];

  const databases = [
    { name: "PostgreSQL", color: "bg-blue-100 text-blue-800" },
    { name: "MySQL", color: "bg-purple-100 text-purple-800" },
  ];

  const devEnvironments = [
    { name: "VS Code", color: "bg-blue-100 text-blue-800" },
    { name: "IntelliJ IDEA", color: "bg-indigo-100 text-indigo-800" },
  ];

  const aiTools = [
    { name: "Cursor", color: "bg-gray-100 text-gray-800" },
    { name: "ChatGPT", color: "bg-green-100 text-green-800" },
    { name: "Replit", color: "bg-orange-100 text-orange-800" },
  ];

  return (
    <section id="about" className="py-20 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-8">
            About Me
          </h2>

          <div className="mb-12">
            <div className="w-40 h-40 mx-auto rounded-full overflow-hidden shadow-xl border-4 border-slate-200 mb-6">
              <img
                src={profileImage}
                alt="Lupita Sanchez"
                className="w-full h-full object-cover"
              />
            </div>

            <p className="text-xl text-slate-600 mb-4 max-w-2xl mx-auto">
              Building practical software solutions with 5+ years of IT experience supporting production systems.
            </p>
          </div>

          <div className="max-w-3xl mx-auto mb-8">
            <Card className="shadow-lg border border-slate-200 bg-gradient-to-r from-blue-50 to-purple-50">
              <CardContent className="p-8">
                <p className="text-lg text-slate-700 leading-relaxed">
                  I'm a software engineer and recent Computer Science graduate (B.S., Magna Cum Laude, CSU Monterey Bay, Aug 2025, 3.93 GPA) 
                  with 5+ years of experience as an IT Technician at Visalia Unified School District (2021-present), 
                  where I support production systems serving thousands of users. I'm seeking remote early-career roles in 
                  software engineering, full-stack development, and data, where I can apply my technical problem-solving skills 
                  and experience building practical web applications.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-8">
            <Card className="shadow-lg border border-slate-200">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mr-3">
                    <GraduationCap className="text-white h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-800">
                    Education
                  </h3>
                </div>

                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-slate-800">
                      Bachelor of Science in Computer Science
                    </h4>
                    <p className="text-slate-600">
                      California State University, Monterey Bay
                    </p>
                    <p className="text-sm text-slate-500">
                      Graduated August 2025 | Magna Cum Laude | GPA: 3.93
                    </p>
                  </div>

                  <div>
                    <h4 className="font-medium text-slate-800">
                      IT Technician
                    </h4>
                    <p className="text-slate-600">
                      Visalia Unified School District
                    </p>
                    <p className="text-sm text-slate-500">
                      2021 - Present | Supporting production systems for 5+ years
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-lg border border-slate-200">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center mr-3">
                    <Lightbulb className="text-white h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-800">
                    Development Approach
                  </h3>
                </div>

                <p className="text-slate-600 leading-relaxed">
                  I enjoy learning quickly, building iteratively, and using
                  modern development tools to improve speed and quality. My IT background 
                  gives me a practical understanding of how systems work in production, 
                  which helps me build more robust and user-focused applications.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-8">
            <Card className="shadow-lg border border-slate-200">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mr-3">
                    <Code className="text-white h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-800">
                    Programming Languages
                  </h3>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {programmingLanguages.map((lang) => (
                    <div key={lang.name} className="flex items-center">
                      <div className="w-2 h-2 bg-primary rounded-full mr-2"></div>
                      <span className="text-slate-700">{lang.name}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-lg border border-slate-200">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center mr-3">
                    <Wrench className="text-white h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-800">
                    Technologies & Tools
                  </h3>
                </div>

                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-slate-800 mb-2">
                      Web Technologies
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {webTechnologies.map((tech) => (
                        <Badge key={tech.name} className={tech.color}>
                          {tech.name}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium text-slate-800 mb-2">
                      Development Tools
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {tools.map((tool) => (
                        <Badge key={tool.name} className={tool.color}>
                          {tool.name}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium text-slate-800 mb-2">
                      Databases
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {databases.map((db) => (
                        <Badge key={db.name} className={db.color}>
                          {db.name}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium text-slate-800 mb-2">
                      Development Environments
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {devEnvironments.map((env) => (
                        <Badge key={env.name} className={env.color}>
                          {env.name}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium text-slate-800 mb-2">
                      AI-Assisted Development
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {aiTools.map((tool) => (
                        <Badge key={tool.name} className={tool.color}>
                          {tool.name}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
