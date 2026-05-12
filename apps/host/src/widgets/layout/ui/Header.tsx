import { Link, useLocation } from "react-router-dom";

const navLinks = [
  { to: "/", label: "Dashboard" },
  { to: "/auth", label: "Auth Module" },
] as const;

/**
 * Header Widget
 * FSD Layer: widgets/layout
 *
 * Persistent navigation bar with glassmorphism effect.
 */
export function Header() {
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50 border-b border-surface-800/50 bg-surface-950/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 no-underline">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-primary-500 to-secondary-500 text-sm font-bold text-white shadow-glow">
            MF
          </div>
          <span className="text-lg font-semibold tracking-tight text-surface-50">
            MFE Orchestrator
          </span>
        </Link>

        {/* Navigation */}
        <nav className="flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`
                  rounded-lg px-4 py-2 text-sm font-medium no-underline transition-all duration-200
                  ${
                    isActive
                      ? "bg-primary-500/15 text-primary-300"
                      : "text-surface-400 hover:bg-surface-800/60 hover:text-surface-200"
                  }
                `}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
