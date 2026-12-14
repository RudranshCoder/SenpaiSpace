import { Suspense, lazy } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import { LibraryProvider } from "@/contexts/LibraryContext";
import { ToastContextProvider } from "@/contexts/ToastContext";
import { AuthProvider } from "@/contexts/AuthContext";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Loader2 } from "lucide-react";

const LoadingFallback = () => (
  <div className="flex items-center justify-center min-h-[60vh]">
    <Loader2 className="h-6 w-6 animate-spin text-primary" />
  </div>
);

const HomePage = lazy(() => import("@/pages/HomePage"));
const CatalogPage = lazy(() => import("@/pages/CatalogPage"));
const DetailsPage = lazy(() => import("@/pages/DetailsPage"));
const LibraryPage = lazy(() => import("@/pages/LibraryPage"));
const ProfilePage = lazy(() => import("@/pages/ProfilePage"));
const NotFoundPage = lazy(() => import("@/pages/NotFoundPage"));
const AuthPage = lazy(() => import("@/pages/AuthPage"));

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ToastContextProvider>
        <AuthProvider>
          <LibraryProvider>
            <div className="flex min-h-screen flex-col bg-background text-foreground">
              <Navbar />
              <div className="flex-1">
                <Suspense fallback={<LoadingFallback />}>
                  <Routes>
                    {/* Public routes */}
                    <Route path="/login" element={<AuthPage />} />
                    <Route path="/" element={<HomePage />} />
                    <Route path="/browse" element={<CatalogPage />} />
                    <Route path="/anime" element={<CatalogPage />} />
                    <Route path="/manga" element={<CatalogPage />} />
                    <Route path="/manhwa" element={<CatalogPage />} />
                    <Route path="/manhua" element={<CatalogPage />} />
                    <Route path="/novels" element={<CatalogPage />} />
                    <Route path="/search" element={<CatalogPage />} />
                    <Route path="/genres" element={<Navigate to="/browse" replace />} />
                    <Route path="/genre/:genre" element={<CatalogPage />} />
                    <Route path="/:type/:id" element={<DetailsPage />} />
                    <Route path="*" element={<NotFoundPage />} />

                    {/* Protected routes */}
                    <Route element={<ProtectedRoute />}>
                      <Route path="/library" element={<LibraryPage />} />
                      <Route path="/profile" element={<ProfilePage />} />
                    </Route>
                  </Routes>
                </Suspense>
              </div>
              <Footer />
            </div>
          </LibraryProvider>
        </AuthProvider>
      </ToastContextProvider>
    </MotionConfig>
  );
}
