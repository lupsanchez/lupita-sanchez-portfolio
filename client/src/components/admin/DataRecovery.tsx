import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { queryClient } from "@/lib/queryClient";

export default function DataRecovery() {
  const { toast } = useToast();
  const [jsonData, setJsonData] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleBulkImport = async () => {
    setIsLoading(true);
    try {
      const data = JSON.parse(jsonData);
      
      // Import courses
      if (data.courses && Array.isArray(data.courses)) {
        for (const course of data.courses) {
          const response = await fetch("/api/courses", {
            method: "POST",
            body: JSON.stringify(course),
            headers: { "Content-Type": "application/json" }
          });
          if (!response.ok) {
            console.error(`Failed to import course: ${course.title}`);
          }
        }
      }

      // Import projects
      if (data.projects && Array.isArray(data.projects)) {
        for (const project of data.projects) {
          const response = await fetch("/api/projects", {
            method: "POST",
            body: JSON.stringify(project),
            headers: { "Content-Type": "application/json" }
          });
          if (!response.ok) {
            console.error(`Failed to import project: ${project.name}`);
          }
        }
      }

      queryClient.invalidateQueries({ queryKey: ["/api/courses"] });
      queryClient.invalidateQueries({ queryKey: ["/api/projects"] });
      
      toast({ title: "Data imported successfully!" });
      setJsonData("");
    } catch (error) {
      console.error("Import error:", error);
      toast({ 
        title: "Import failed", 
        description: "Please check your JSON format", 
        variant: "destructive" 
      });
    } finally {
      setIsLoading(false);
    }
  };

  const sampleFormat = {
    courses: [
      {
        id: "cst-338",
        title: "CST 338: Software Design",
        credits: 4,
        term: "Fall 2023 - Term B",
        description: "Object-oriented programming principles and design patterns",
        status: "completed",
        learningOutcomes: [
          "Master object-oriented programming concepts",
          "Apply design patterns to solve problems"
        ],
        skills: ["Java", "OOP", "Design Patterns"]
      }
    ],
    projects: [
      {
        courseId: "cst-338",
        name: "Card Game Simulator",
        description: "Object-oriented card game implementation",
        technologies: ["Java", "OOP", "Design Patterns"],
        videoUrl: "",
        githubUrl: "",
        demoUrl: "",
        documentUrl: ""
      }
    ]
  };

  return (
    <div className="container mx-auto p-6 space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>Data Recovery & Bulk Import</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-gray-600">
            If you have your course data in JSON format (from a database export or backup), 
            you can import it here to restore your portfolio.
          </p>
          
          <div>
            <Label htmlFor="jsonData">JSON Data</Label>
            <Textarea
              id="jsonData"
              value={jsonData}
              onChange={(e) => setJsonData(e.target.value)}
              placeholder="Paste your course and project data in JSON format here..."
              className="min-h-[300px] font-mono text-sm"
            />
          </div>
          
          <Button 
            onClick={handleBulkImport} 
            disabled={!jsonData.trim() || isLoading}
            className="w-full"
          >
            {isLoading ? "Importing..." : "Import Data"}
          </Button>
          
          <div className="mt-6">
            <Label>Expected JSON Format:</Label>
            <pre className="bg-gray-100 p-4 rounded mt-2 text-sm overflow-x-auto">
              {JSON.stringify(sampleFormat, null, 2)}
            </pre>
          </div>
          
          <div className="border-t pt-4">
            <h3 className="font-semibold mb-2">Data Recovery Options:</h3>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• If you have a database backup, export your courses and projects tables to JSON</li>
              <li>• Check your browser's local storage or any previous exports</li>
              <li>• Use the individual forms above to manually re-enter your course information</li>
              <li>• Contact your database provider for data recovery assistance</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}