import { GraduationCap, Lightbulb, Code, Wrench } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import profileImage from "@assets/profile.jpg";

export default function About() {
  const programmingLanguages = [
    { name: "TypeScript", color: "bg-blue-100 text-blue-800" },
    { name: "JavaScript", color: "bg-yellow-100 text-yellow-800" },
    { name: "Python", color: "bg-sky-100 text-sky-800" },
    { name: "Java", color: "bg-red-100 text-red-800" },
    { name: "C++", color: "bg-purple-100 text-purple-800" },
  ];

  const webTechnologies = [
    { name: "React", color: "bg-cyan-100 text-cyan-800" },
    { name: "HTML", color: "bg-orange-100 text-orange-800" },
    { name: "CSS", color: "bg-blue-100 text-blue-800" },
    { name: "Firebase", color: "bg-amber-100 text-amber-800" },
    { name: "Supabase", color: "bg-green-100 text-green-800" },
  ];

  const tools = [
    { name: "Git", color: "bg-gray-100 text-gray-800" },
    { name: "Docker", color: "bg-blue-100 text-blue-800" },
    { name: "Figma", color: "bg-purple-100 text-purple-800" },
    { name: "Mininet", color: "bg-yellow-100 text-yellow-800" },
  ];

  const databases = [
    { name: "SQL", color: "bg-cyan-100 text-cyan-800" },
    { name: "PostgreSQL", color: "bg-gray-100 text-gray-800" },
    { name: "MySQL", color: "bg-purple-100 text-purple-800" },
    { name: "Firebase Firestore (NoSQL)", color: "bg-orange-100 text-orange-800" },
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
              Building practical software solutions from real-world IT
              experience.
            </p>
          </div>

          <div className="max-w-3xl mx-auto mb-8">
            <Card className="shadow-lg border border-slate-200 bg-gradient-to-r from-blue-50 to-purple-50">
              <CardContent className="p-8">
                <p className="text-lg text-slate-700 leading-relaxed">
                  I’m a software developer with a background in IT support,
                  systems troubleshooting, and technical problem-solving. My
                  experience supporting real users and managing technology
                  environments led me to software development, where I enjoy
                  building web applications and tools that improve workflows,
                  organize data, and solve practical problems.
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
                      Graduated August 2025
                    </p>
                  </div>

                  <div>
                    <h4 className="font-medium text-slate-800">
                      Associate of Arts - Math & Science
                    </h4>
                    <p className="text-slate-600">Completed 2021</p>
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
                  modern tools to improve development speed and quality. I use
                  tools like ChatGPT, Cursor, and Replit to prototype, debug,
                  and explore ideas faster while strengthening my understanding
                  of the underlying systems and code.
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
