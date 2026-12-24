import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { authApi } from "../api/authApi";
import { AuthPanel } from "../components/auth/AuthPanel.jsx";
import { GoogleSignInButton } from "../components/auth/GoogleSignInButton";
import { useAuth } from "../hooks/useAuth";
import { getPostLoginRoute } from "../routes/ProtectedRoute.jsx";

export function LoginPage() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const { login } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event) => {
    setForm((current) => ({
      ...current,
      [event.target.name]: event.target.value
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      const response = await authApi.login(form);
      login(response);
      navigate(getPostLoginRoute(response.user, state?.from));
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to sign in.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGoogleSuccess = (response) => {
    setError("");
    login(response);
    navigate(getPostLoginRoute(response.user, state?.from));
  };

  const handleGoogleError = (requestError) => {
    setError(requestError.response?.data?.message || "Unable to continue with Google.");
  };

  return (
    <AuthPanel title="Sign in" headline="Your basket is right where you left it.">
      <GoogleSignInButton onSuccess={handleGoogleSuccess} onError={handleGoogleError} />

      <form onSubmit={handleSubmit} className="space-y-4">
        <label className="block text-sm font-semibold text-ink">
          Email
          <input
            name="email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={handleChange}
            className="field mt-1.5 font-normal"
            required
          />
        </label>
        <label className="block text-sm font-semibold text-ink">
          Password
          <input
            name="password"
            type="password"
            autoComplete="current-password"
            value={form.password}
            onChange={handleChange}
            className="field mt-1.5 font-normal"
            required
          />
        </label>
        {error ? <p role="alert" className="text-sm font-medium text-rose-700">{error}</p> : null}
        <button type="submit" disabled={isSubmitting} className="btn-primary w-full">
          {isSubmitting ? "Signing in..." : "Sign in"}
        </button>
      </form>

      <div className="mt-6 flex flex-wrap justify-between gap-x-6 gap-y-2 text-sm text-slate-700">
        <p>
          New here?{" "}
          <Link to="/register" state={state} className="font-semibold text-ink underline">
            Create an account
          </Link>
        </p>
        <Link to="/forgot-password" className="font-semibold text-ink underline">
          Forgot your password?
        </Link>
      </div>
    </AuthPanel>
  );
}
