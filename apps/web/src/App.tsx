import { FormEvent, useEffect, useState } from "react";
import { AboutPage } from "./AboutPage.js";
import { AdminCustomersPage } from "./AdminCustomersPage.js";
import { AdminPage } from "./AdminPage.js";
import { AuthPage } from "./AuthPage.js";
import { ContactPage } from "./ContactPage.js";
import { HomePage } from "./HomePage.js";
import { MenuPage } from "./MenuPage.js";
import { OrderConfirmationPage, CartPage, CheckoutPage } from "./OrderPages.js";
import { ProfilePage } from "./ProfilePage.js";
import { ReservationPage } from "./ReservationPage.js";
import { SiteFooter } from "./SiteFooter.js";
import { SiteHeader } from "./SiteHeader.js";
import { apiFetch } from "./api.js";

type User = { id: number; fullName: string; email: string; role: string };
type ApiError = {
  error?: { message?: string; fields?: Record<string, string[] | undefined> };
};

const AUTH_API = "/api/v1/auth";
const path = () => window.location.pathname.replace(/\/+$/, "") || "/";

function safeReturnPath(): string {
  const candidate = new URLSearchParams(window.location.search).get("returnUrl");
  return candidate?.startsWith("/") && !candidate.startsWith("//") ? candidate : "/";
}

export function App() {
  const [user, setUser] = useState<User | null>(null);
  const [authResolved, setAuthResolved] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [cartCount, setCartCount] = useState(0);
  const currentPath = path();
  const isAdminRoute = currentPath.startsWith("/admin");
  const isSignup = currentPath === "/signup";
  const isLogin = currentPath === "/login";

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0 });
    apiFetch(`${AUTH_API}/me`)
      .then((response) => response.json() as Promise<{ user: User | null }>)
      .then((body) => setUser(body.user))
      .catch(() => setUser(null))
      .finally(() => setAuthResolved(true));
  }, [currentPath]);

  useEffect(() => {
    const updateCartCount = () => {
      try {
        const cart = JSON.parse(localStorage.getItem("all-hours-cafe-cart") || "[]") as Array<{ quantity?: number }>;
        setCartCount(cart.reduce((total, line) => total + (Number(line.quantity) || 0), 0));
      } catch {
        setCartCount(0);
      }
    };
    updateCartCount();
    window.addEventListener("cafe-cart-updated", updateCartCount);
    window.addEventListener("storage", updateCartCount);
    return () => {
      window.removeEventListener("cafe-cart-updated", updateCartCount);
      window.removeEventListener("storage", updateCartCount);
    };
  }, []);

  async function submitAuth(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setFieldErrors({});
    setLoading(true);

    const form = new FormData(event.currentTarget);
    const payload = isSignup
      ? {
          fullName: String(form.get("fullName") ?? ""),
          email: String(form.get("email") ?? ""),
          password: String(form.get("password") ?? ""),
          confirmPassword: String(form.get("confirmPassword") ?? ""),
        }
      : {
          email: String(form.get("email") ?? ""),
          password: String(form.get("password") ?? ""),
          rememberMe: form.get("rememberMe") === "on",
        };

    try {
      const response = await apiFetch(`${AUTH_API}/${isSignup ? "signup" : "login"}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const body = await response.json() as { user?: User } & ApiError;

      if (!response.ok) {
        setError(body.error?.message ?? "We could not complete your request. Please try again.");
        const fields = body.error?.fields;
        if (fields) {
          setFieldErrors(Object.fromEntries(
            Object.entries(fields).flatMap(([key, messages]) =>
              messages?.[0] ? [[key, messages[0]]] : [],
            ),
          ));
        }
        return;
      }

      if (body.user) setUser(body.user);
      window.location.assign(safeReturnPath());
    } catch {
      setError("We could not reach the sign-in service. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function logout() {
    try {
      await apiFetch(`${AUTH_API}/logout`, { method: "POST" });
      setUser(null);
      window.location.assign("/");
    } catch {
      setError("We could not sign you out. Please try again.");
    }
  }

  const orderRoute = currentPath.match(/^\/orders\/(\d+)$/);
  const reservationRoute = currentPath.match(/^\/reservations\/(\d+)$/);
  const showAuthPage = isLogin || isSignup;
  const showHeader = !isAdminRoute;

  let page;
  if (currentPath.startsWith("/admin/customers")) {
    page = <AdminCustomersPage path={currentPath} />;
  } else if (isAdminRoute) {
    page = <AdminPage path={currentPath} />;
  } else if (currentPath === "/menu") {
    page = <MenuPage />;
  } else if (currentPath === "/about") {
    page = <AboutPage />;
  } else if (currentPath === "/cart") {
    page = <CartPage />;
  } else if (currentPath === "/checkout") {
    page = <CheckoutPage user={user} />;
  } else if (orderRoute) {
    page = <OrderConfirmationPage orderId={orderRoute[1]} />;
  } else if (
    currentPath === "/reservations" ||
    currentPath === "/reservations/create" ||
    reservationRoute
  ) {
    page = <ReservationPage user={user} reservationId={reservationRoute?.[1]} />;
  } else if (currentPath === "/profile") {
    page = <ProfilePage />;
  } else if (currentPath === "/contact") {
    page = <ContactPage />;
  } else if (showAuthPage) {
    page = <AuthPage isSignup={isSignup} loading={loading} error={error} fieldErrors={fieldErrors} onSubmit={submitAuth} />;
  } else {
    page = <HomePage />;
  }

  return (
    <>
      {showHeader && (
        <SiteHeader
          path={currentPath}
          user={user}
          authResolved={authResolved}
          cartCount={cartCount}
          onLogout={logout}
        />
      )}
      <main className={isAdminRoute ? "admin-app-main" : undefined}>{page}</main>
      {showHeader && <SiteFooter />}
    </>
  );
}
