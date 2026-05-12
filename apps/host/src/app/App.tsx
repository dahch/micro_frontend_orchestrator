import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Layout } from "@/widgets/layout/ui/Layout";
import { HomePage } from "@/pages/home/ui/HomePage";
import { AuthPage } from "@/pages/auth/ui/AuthPage";

/**
 * Root Application Component
 * FSD Layer: app/
 *
 * Responsible for:
 * - Global providers (Router, Theme, etc.)
 * - Route definitions
 * - Layout composition
 */
export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/auth" element={<AuthPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
