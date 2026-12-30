import { useState } from "react";

type User = { fullName: string; role: string };

type SiteHeaderProps = {
  path: string;
  user: User | null;
  authResolved: boolean;
  cartCount: number;
  onLogout: () => void;
};

export function SiteHeader({
  path,
  user,
  authResolved,
  cartCount,
  onLogout,
}: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const isLogin = path === "/login";
  const isSignup = path === "/signup";
  const menuClass = menuOpen ? " show" : "";

  return (
    <header>
      <nav
        className={`navbar${menuOpen ? " menu-open" : ""}`}
        aria-label="Main navigation"
      >
        <button
          className="mobile-menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span aria-hidden="true">{menuOpen ? "×" : "☰"}</span>
        </button>

        <div className={`nav-left${menuClass}`}>
          <NavLink href="/" path={path}>
            Home
          </NavLink>
          <NavLink href="/menu" path={path}>
            Menu
          </NavLink>
          <NavLink href="/reservations" path={path} active={path.startsWith("/reservations")}>
            Reservations
          </NavLink>
        </div>

        <div className="nav-center">
          <a className="logo-link" href="/" aria-label="All Hours Cafe home">
            <img src="/images/logo.png" alt="All Hours Cafe" className="logo-img" />
          </a>
        </div>

        <div className={`nav-right${menuClass}`}>
          <NavLink href="/about" path={path}>
            About
          </NavLink>
          <NavLink href="/contact" path={path}>
            Contact
          </NavLink>
          <div className="cart-wrapper">
            <a
              className={`cart-link${path === "/cart" ? " active" : ""}`}
              href="/cart"
              aria-label={`Shopping cart, ${cartCount} items`}
              aria-current={path === "/cart" ? "page" : undefined}
            >
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <path d="M3 4h2l2.2 10.1a2 2 0 0 0 2 1.6h8.6a2 2 0 0 0 1.9-1.4L22 8H6" />
                <circle cx="10" cy="20" r="1.4" />
                <circle cx="18" cy="20" r="1.4" />
              </svg>
              <span className="cart-count">{cartCount}</span>
            </a>
          </div>
          {!authResolved ? (
            <span className="auth-links-placeholder" aria-hidden="true" />
          ) : user ? (
            <div className="auth-links signed-in-links">
              <a className="nav-link" href="/profile">
                Hi, {user.fullName.split(" ")[0]}
              </a>
              {["Admin", "SuperAdmin"].includes(user.role) && (
                <a className="nav-link" href="/admin">
                  Admin
                </a>
              )}
              <button type="button" className="logout-link" onClick={onLogout}>
                Log out
              </button>
            </div>
          ) : (
            <div className="auth-links">
              <NavLink href="/login" path={path} active={isLogin}>
                Log in
              </NavLink>
              <a
                className={`nav-link signup-link${isSignup ? " active" : ""}`}
                href="/signup"
                aria-current={isSignup ? "page" : undefined}
              >
                Sign up
              </a>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}

function NavLink({
  href,
  path,
  active,
  children,
}: {
  href: string;
  path: string;
  active?: boolean;
  children: string;
}) {
  const isActive = active ?? path === href;
  return (
    <a
      className={`nav-link${isActive ? " active" : ""}`}
      href={href}
      aria-current={isActive ? "page" : undefined}
    >
      {children}
    </a>
  );
}
