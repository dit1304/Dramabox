import { Switch, Route, Redirect } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Browse from "@/pages/Browse";
import Watch from "@/pages/Watch";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/">
        <Browse mode="foryou" />
      </Route>
      <Route path="/new">
        <Browse mode="new" />
      </Route>
      <Route path="/rank">
        <Browse mode="rank" />
      </Route>
      <Route path="/search">
        <Browse mode="search" />
      </Route>
      <Route path="/watch/:bookId" component={Watch} />
      
      {/* 404 Route */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="dark"> {/* Force dark mode class */}
          <Router />
          <Toaster />
        </div>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
