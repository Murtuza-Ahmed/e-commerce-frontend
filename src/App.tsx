import { Toaster as Sonner } from "@/components/ui";
import { TooltipProvider } from "@/components/ui";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { Layout } from "@/components/layout";
import { StaffRoute } from "@/components/auth";
import { useAuthStore } from "@/store";
import { Suspense, useEffect } from "react";
import { ProductGridSkeleton } from "@/components/ui";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { adminRoutes, notFoundRoute, storefrontRoutes } from "@/routes";
import { AdminLayout } from "@/routes/screens";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,
      retry: 2,
      refetchOnWindowFocus: false,
    },
  },
});

function PageLoader() {
  return (
    <div className="container py-12">
      <ProductGridSkeleton count={4} />
    </div>
  );
}

const App = () => {
  const initialize = useAuthStore((s) => s.initialize);

  useEffect(() => {
    initialize();
  }, [initialize]);

  return (
    <ErrorBoundary>
      <HelmetProvider>
        <QueryClientProvider client={queryClient}>
          <TooltipProvider>
            <Sonner />
            <Analytics />
            <SpeedInsights />
            <BrowserRouter>
              <Suspense fallback={<PageLoader />}>
                <Routes>
                  {/* Customer routes (src/routes: storefrontRoutes) */}
                  <Route element={<Layout />}>
                    {storefrontRoutes.map((route) => (
                      <Route key={route.path} path={route.path} element={route.element} />
                    ))}
                  </Route>

                  {/* Admin routes — staff only (src/routes: adminRoutes) */}
                  <Route
                    path="/admin"
                    element={
                      <StaffRoute>
                        <AdminLayout />
                      </StaffRoute>
                    }
                  >
                    {adminRoutes.map((route) =>
                      route.index ? (
                        <Route key="index" index element={route.element} />
                      ) : (
                        <Route key={route.path} path={route.path} element={route.element} />
                      )
                    )}
                  </Route>

                  <Route path={notFoundRoute.path} element={notFoundRoute.element} />
                </Routes>
              </Suspense>
            </BrowserRouter>
          </TooltipProvider>
        </QueryClientProvider>
      </HelmetProvider>
    </ErrorBoundary>
  );
};

export default App;
