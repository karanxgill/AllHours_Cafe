import { FormEvent } from "react";

type AuthPageProps = {
  isSignup: boolean;
  loading: boolean;
  error: string;
  fieldErrors: Record<string, string>;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
};

export function AuthPage({
  isSignup,
  loading,
  error,
  fieldErrors,
  onSubmit,
}: AuthPageProps) {
  return (
    <section className="auth-container">
      <div className="auth-form">
        <h2>{isSignup ? "Create Account" : "Welcome Back"}</h2>

        {error && (
          <div className="auth-error" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={onSubmit} noValidate>
          {isSignup && (
            <Field
              label="Full Name"
              name="fullName"
              placeholder="Enter your full name"
              autoComplete="name"
              error={fieldErrors.fullName}
            />
          )}

          <Field
            label="Email Address"
            name="email"
            type="email"
            placeholder={isSignup ? "Enter your email address" : "Enter your email"}
            autoComplete="email"
            error={fieldErrors.email}
          />

          <Field
            label="Password"
            name="password"
            type="password"
            placeholder={isSignup ? "Create a password" : "Enter your password"}
            autoComplete={isSignup ? "new-password" : "current-password"}
            error={fieldErrors.password}
          />

          {isSignup ? (
            <Field
              label="Confirm Password"
              name="confirmPassword"
              type="password"
              placeholder="Confirm your password"
              autoComplete="new-password"
              error={fieldErrors.confirmPassword}
            />
          ) : (
            <div className="form-group login-options">
              <label className="remember-label">
                <input type="checkbox" name="rememberMe" /> Remember me
              </label>
            </div>
          )}

          <button type="submit" disabled={loading}>
            {loading ? "Please wait…" : isSignup ? "Create Account" : "Login"}
          </button>

          <div className="form-footer">
            {isSignup ? (
              <p>
                Already have an account? <a href="/login">Login here</a>
              </p>
            ) : (
              <p>
                Don't have an account? <a href="/signup">Sign up here</a>
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  placeholder,
  type = "text",
  autoComplete,
  error,
}: {
  label: string;
  name: string;
  placeholder: string;
  type?: string;
  autoComplete: string;
  error?: string;
}) {
  const errorId = `${name}-error`;

  return (
    <div className="form-group">
      <label htmlFor={name}>{label}</label>
      <input
        className="form-control"
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        autoComplete={autoComplete}
        required
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
      />
      {error && (
        <span className="text-danger" id={errorId}>
          {error}
        </span>
      )}
    </div>
  );
}
