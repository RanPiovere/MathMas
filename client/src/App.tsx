import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import NotFound from "@/pages/not-found";
import DerivativePage from "@/pages/DerivativePage";
import IntegralPage from "@/pages/IntegralPage";
import MatrixPage from "@/pages/MatrixPage";
import ComplexPage from "@/pages/ComplexPage";
import LimitPage from "@/pages/LimitPage";
import DifferentialPage from "@/pages/DifferentialPage";

function Router() {
  return (
    <Switch>
      <Route path="/" component={DerivativePage} />
      <Route path="/integral" component={IntegralPage} />
      <Route path="/matrix" component={MatrixPage} />
      <Route path="/complex" component={ComplexPage} />
      <Route path="/limit" component={LimitPage} />
      <Route path="/differential" component={DifferentialPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

export default function App() {
  const style = {
    "--sidebar-width": "16rem",
    "--sidebar-width-icon": "3rem",
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <SidebarProvider style={style as React.CSSProperties}>
          <div className="flex h-screen w-full">
            <AppSidebar />
            <div className="flex flex-col flex-1">
              <header className="flex items-center justify-between p-4 border-b sticky top-0 bg-background z-10">
                <SidebarTrigger data-testid="button-sidebar-toggle" />
              </header>
              <main className="flex-1 overflow-auto p-6">
                <Router />
              </main>
            </div>
          </div>
        </SidebarProvider>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}
