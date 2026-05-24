import "./index.css";
import { useState, useCallback } from "preact/hooks";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Sidebar, TopNav } from "./components/layout";
import { DashboardPage } from "./pages/dashboard";
import { OnboardingPage } from "./pages/onboarding";
import { ApiDataPage } from "./pages/api-data";
import { TransactionPage } from "./pages/transaction";

const queryClient = new QueryClient();

export function App() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const toggleSidebar = useCallback(() => setSidebarCollapsed((prev) => !prev), []);

  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <div className="grid-bg relative min-h-screen">
          <div className="pointer-events-none fixed inset-0 overflow-hidden">
            <div className="absolute -left-40 -top-40 h-96 w-96 animate-float rounded-full bg-primary/5 blur-3xl" />
            <div
              className="absolute -bottom-40 -right-40 h-96 w-96 animate-float rounded-full bg-cyan/5 blur-3xl"
              style={{ animationDelay: "3s" }}
            />
          </div>
          <Sidebar collapsed={sidebarCollapsed} onToggle={toggleSidebar} />
          <TopNav />
          <main
            className={`relative min-h-screen px-4 py-8 transition-all duration-300 sm:px-6 md:ml-60 ${
              sidebarCollapsed ? "md:ml-[72px]" : "md:ml-60"
            }`}
          >
            <div className="mx-auto max-w-6xl">
              <Routes>
                <Route path="/" element={<DashboardPage />} />
                <Route path="/onboarding" element={<OnboardingPage />} />
                <Route path="/api" element={<ApiDataPage />} />
                <Route path="/transaction" element={<TransactionPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </div>
          </main>
        </div>
      </BrowserRouter>
    </QueryClientProvider>
  );
}
