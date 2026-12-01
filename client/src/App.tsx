import Portfolio from "@/components/portfolio/Portfolio";
import AdminPanel from "@/components/admin/AdminPanel";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Route, Switch } from "wouter";

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="min-h-screen flex flex-col">
          <Toaster />
          <Switch>
            <Route path="/admin" component={AdminPanel} />
            <Route path="/courses/:courseId">
              {(params) => <Portfolio courseId={params.courseId} />}
            </Route>
            <Route path="/projects/:projectId">
              {(params) => <Portfolio projectId={params.projectId} />}
            </Route>
            <Route path="/" component={Portfolio} />
          </Switch>
        </div>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
