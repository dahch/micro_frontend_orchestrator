import { Outlet } from "react-router-dom";
import { Header } from "./Header";

/**
 * Layout Widget
 * FSD Layer: widgets/layout
 *
 * The main application shell that wraps all pages.
 * Provides the persistent header and content area.
 */
export function Layout() {
  return (
    <div className="flex min-h-dvh flex-col">
      <Header />
      <main className="flex flex-1 flex-col">
        <Outlet />
      </main>
    </div>
  );
}
