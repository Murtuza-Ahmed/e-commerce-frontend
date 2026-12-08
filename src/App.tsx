import { Toaster as Sonner } from "@/components/ui";
import { TooltipProvider } from "@/components/ui";
import { QueryClientProvider } from "@tanstack/react-query";
import { createQueryClient } from "@/lib";
import { BrowserRouter, Routes, Route, useLocation } from "react-router";
import { HelmetProvider } from "react-helmet-async";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { Layout } from "@/components/layout";
import { StaffRoute, useAuthStore } from "@/features/account";
import { Suspense, useEffect } from "react";
import { ProductGridSkeleton } from "@/components/ui";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { adminRoutes, notFoundRoute, storefrontRoutes } from "@/routes";
import { AdminLayout } from "@/routes/screens";

const queryClient = createQueryClient();

function PageLoader() {
  return (
    <div className="container py-12">
      <ProductGridSkeleton count={4} />
    </div>
  );
}

// React Router v7 keeps the scroll position across navigations
// (startTransition renders without the v6 height-collapse that used to
// clamp scroll to the top). Restore the v6 landing behavior: every
// route change starts at the top of the page.
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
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
              <ScrollToTop />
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
                      ),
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
