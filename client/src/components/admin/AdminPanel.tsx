import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { queryClient } from "@/lib/queryClient";
import DataRecovery from "./DataRecovery";

export default function AdminPanel() {
  const { toast } = useToast();
  const [courseForm, setCourseForm] = useState({
    id: "",
    title: "",
    credits: "",
    term: "",
    description: "",
    status: "upcoming",
    learningOutcomes: "",
    skills: ""
  });

  const [projectForm, setProjectForm] = useState({
    courseId: "",
    name: "",
    description: "",
    technologies: "",
    videoUrl: "",
    githubUrl: "",
    demoUrl: "",
    documentUrl: ""
  });

  const handleCourseSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const courseData = {
        ...courseForm,
        credits: parseInt(courseForm.credits),
        learningOutcomes: courseForm.learningOutcomes.split('\n').filter(item => item.trim()),
        skills: courseForm.skills.split(',').map(skill => skill.trim()).filter(skill => skill)
      };

      const response = await fetch("/api/courses", {
        method: "POST",
        body: JSON.stringify(courseData),
        headers: { "Content-Type": "application/json" }
      });
      
      if (!response.ok) throw new Error("Failed to add course");

      queryClient.invalidateQueries({ queryKey: ["/api/courses"] });
      toast({ title: "Course added successfully!" });
      setCourseForm({
        id: "",
        title: "",
        credits: "",
        term: "",
        description: "",
        status: "upcoming",
        learningOutcomes: "",
        skills: ""
      });
    } catch (error) {
      toast({ title: "Error adding course", variant: "destructive" });
    }
  };

  const handleProjectSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const projectData = {
        ...projectForm,
        technologies: projectForm.technologies.split(',').map(tech => tech.trim()).filter(tech => tech)
      };

      const response = await fetch("/api/projects", {
        method: "POST",
        body: JSON.stringify(projectData),
        headers: { "Content-Type": "application/json" }
      });
      
      if (!response.ok) throw new Error("Failed to add project");

      queryClient.invalidateQueries({ queryKey: ["/api/projects"] });
      toast({ title: "Project added successfully!" });
      setProjectForm({
        courseId: "",
        name: "",
        description: "",
        technologies: "",
        videoUrl: "",
        githubUrl: "",
        demoUrl: "",
        documentUrl: ""
      });
    } catch (error) {
      toast({ title: "Error adding project", variant: "destructive" });
    }
  };

  return (
    <div className="container mx-auto p-6 space-y-8">
      <h1 className="text-3xl font-bold">Admin Panel</h1>
      <p className="text-gray-600">Restore and manage your course and project information.</p>
      
      <Tabs defaultValue="recovery" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="recovery">Data Recovery</TabsTrigger>
          <TabsTrigger value="courses">Add Course</TabsTrigger>
          <TabsTrigger value="projects">Add Project</TabsTrigger>
        </TabsList>
        
        <TabsContent value="recovery">
          <DataRecovery />
        </TabsContent>
        
        <TabsContent value="courses">
          <div className="grid md:grid-cols-1 gap-8">
            <Card>
          <CardHeader>
            <CardTitle>Add Course</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleCourseSubmit} className="space-y-4">
              <div>
                <Label htmlFor="courseId">Course ID (e.g., CST-300)</Label>
                <Input
                  id="courseId"
                  value={courseForm.id}
                  onChange={(e) => setCourseForm({...courseForm, id: e.target.value})}
                  required
                />
              </div>
              
              <div>
                <Label htmlFor="courseTitle">Course Title</Label>
                <Input
                  id="courseTitle"
                  value={courseForm.title}
                  onChange={(e) => setCourseForm({...courseForm, title: e.target.value})}
                  required
                />
              </div>
              
              <div>
                <Label htmlFor="credits">Credits</Label>
                <Input
                  id="credits"
                  type="number"
                  value={courseForm.credits}
                  onChange={(e) => setCourseForm({...courseForm, credits: e.target.value})}
                  required
                />
              </div>
              
              <div>
                <Label htmlFor="term">Term</Label>
                <Input
                  id="term"
                  value={courseForm.term}
                  onChange={(e) => setCourseForm({...courseForm, term: e.target.value})}
                  placeholder="e.g., Fall 2024"
                  required
                />
              </div>
              
              <div>
                <Label htmlFor="status">Status</Label>
                <select 
                  className="w-full p-2 border rounded"
                  value={courseForm.status}
                  onChange={(e) => setCourseForm({...courseForm, status: e.target.value})}
                >
                  <option value="completed">Completed</option>
                  <option value="current">Current</option>
                  <option value="upcoming">Upcoming</option>
                </select>
              </div>
              
              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={courseForm.description}
                  onChange={(e) => setCourseForm({...courseForm, description: e.target.value})}
                  required
                />
              </div>
              
              <div>
                <Label htmlFor="learningOutcomes">Learning Outcomes (one per line)</Label>
                <Textarea
                  id="learningOutcomes"
                  value={courseForm.learningOutcomes}
                  onChange={(e) => setCourseForm({...courseForm, learningOutcomes: e.target.value})}
                  placeholder="Enter each learning outcome on a new line"
                />
              </div>
              
              <div>
                <Label htmlFor="skills">Skills (comma separated)</Label>
                <Input
                  id="skills"
                  value={courseForm.skills}
                  onChange={(e) => setCourseForm({...courseForm, skills: e.target.value})}
                  placeholder="JavaScript, React, Node.js"
                />
              </div>
              
              <Button type="submit" className="w-full">Add Course</Button>
            </form>
          </CardContent>
        </Card>
          </div>
        </TabsContent>
        
        <TabsContent value="projects">
          <div className="grid md:grid-cols-1 gap-8">
            <Card>
          <CardHeader>
            <CardTitle>Add Project</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleProjectSubmit} className="space-y-4">
              <div>
                <Label htmlFor="projectCourseId">Course ID</Label>
                <Input
                  id="projectCourseId"
                  value={projectForm.courseId}
                  onChange={(e) => setProjectForm({...projectForm, courseId: e.target.value})}
                  placeholder="e.g., CST-300"
                  required
                />
              </div>
              
              <div>
                <Label htmlFor="projectName">Project Name</Label>
                <Input
                  id="projectName"
                  value={projectForm.name}
                  onChange={(e) => setProjectForm({...projectForm, name: e.target.value})}
                  required
                />
              </div>
              
              <div>
                <Label htmlFor="projectDescription">Description</Label>
                <Textarea
                  id="projectDescription"
                  value={projectForm.description}
                  onChange={(e) => setProjectForm({...projectForm, description: e.target.value})}
                  required
                />
              </div>
              
              <div>
                <Label htmlFor="technologies">Technologies (comma separated)</Label>
                <Input
                  id="technologies"
                  value={projectForm.technologies}
                  onChange={(e) => setProjectForm({...projectForm, technologies: e.target.value})}
                  placeholder="React, TypeScript, Node.js"
                />
              </div>
              
              <div>
                <Label htmlFor="videoUrl">Video URL</Label>
                <Input
                  id="videoUrl"
                  type="url"
                  value={projectForm.videoUrl}
                  onChange={(e) => setProjectForm({...projectForm, videoUrl: e.target.value})}
                  placeholder="https://youtube.com/..."
                />
              </div>
              
              <div>
                <Label htmlFor="githubUrl">GitHub URL</Label>
                <Input
                  id="githubUrl"
                  type="url"
                  value={projectForm.githubUrl}
                  onChange={(e) => setProjectForm({...projectForm, githubUrl: e.target.value})}
                  placeholder="https://github.com/..."
                />
              </div>
              
              <div>
                <Label htmlFor="demoUrl">Demo URL</Label>
                <Input
                  id="demoUrl"
                  type="url"
                  value={projectForm.demoUrl}
                  onChange={(e) => setProjectForm({...projectForm, demoUrl: e.target.value})}
                  placeholder="https://..."
                />
              </div>
              
              <div>
                <Label htmlFor="documentUrl">Documentation URL</Label>
                <Input
                  id="documentUrl"
                  type="url"
                  value={projectForm.documentUrl}
                  onChange={(e) => setProjectForm({...projectForm, documentUrl: e.target.value})}
                  placeholder="https://..."
                />
              </div>
              
              <Button type="submit" className="w-full">Add Project</Button>
            </form>
          </CardContent>
        </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}