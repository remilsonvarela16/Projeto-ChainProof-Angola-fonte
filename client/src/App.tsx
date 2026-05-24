import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import DashboardLayout from "./components/DashboardLayout";
import Dashboard from "./pages/Dashboard";
import Documentos from "./pages/Documentos";
import Relatorios from "./pages/Relatorios";
import DetalheDocumento from "./pages/DetalheDocumento";
import Utilizadores from "./pages/Utilizadores";
import Configuracoes from "./pages/Configuracoes";
import LoginPublico from "./pages/LoginPublico";
import Suporte from "./pages/Suporte";
import { Analytics } from "@vercel/analytics/react";

function Router() {
  // make sure to consider if you need authentication for certain routes
  return (
    <Switch>
      <Route path={"/login"} component={LoginPublico} />
      <Route
        path={"/"}
        component={() => (
          <DashboardLayout>
            <Dashboard />
          </DashboardLayout>
        )}
      />
      <Route
        path={"/documentos"}
        component={() => (
          <DashboardLayout>
            <Documentos />
          </DashboardLayout>
        )}
      />
      <Route
        path={"/documentos/:id"}
        component={() => (
          <DashboardLayout>
            <DetalheDocumento />
          </DashboardLayout>
        )}
      />
      <Route
        path={"/verificacao"}
        component={() => (
          <DashboardLayout>
            <div className="p-8">Verificação - Em desenvolvimento</div>
          </DashboardLayout>
        )}
      />
      <Route
        path={"/relatorios"}
        component={() => (
          <DashboardLayout>
            <Relatorios />
          </DashboardLayout>
        )}
      />
      <Route
        path={"/utilizadores"}
        component={() => (
          <DashboardLayout>
            <Utilizadores />
          </DashboardLayout>
        )}
      />
      <Route
        path={"/configuracoes"}
        component={() => (
          <DashboardLayout>
            <Configuracoes />
          </DashboardLayout>
        )}
      />
      <Route
        path={"/suporte"}
        component={() => (
          <DashboardLayout>
            <Suporte />
          </DashboardLayout>
        )}
      />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="dark"
        // switchable
      >
        <TooltipProvider>
          <Toaster />
          <Router />
          <Analytics />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
