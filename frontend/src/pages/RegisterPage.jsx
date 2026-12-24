import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { authApi } from "../api/authApi";
import { AuthPanel } from "../components/auth/AuthPanel.jsx";
import { GoogleSignInButton } from "../components/auth/GoogleSignInButton";
import { useAuth } from "../hooks/useAuth";
import { getPostLoginRoute } from "../routes/ProtectedRoute.jsx";

export function RegisterPage() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const { login } = useAuth();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });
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
      const response = await authApi.register(form);
      login(response);
      navigate(getPostLoginRoute(response.user, state?.from));
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to create account.");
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
    <AuthPanel title="Create an account" headline="One account. Every order, tracked to the door.">
      <GoogleSignInButton onSuccess={handleGoogleSuccess} onError={handleGoogleError} text="signup_with" />

      <form onSubmit={handleSubmit} className="space-y-4">
        <label className="block text-sm font-semibold text-ink">
          Full name
          <input
            name="name"
            type="text"
            autoComplete="name"
            value={form.name}
            onChange={handleChange}
            className="field mt-1.5 font-normal"
            required
          />
        </label>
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
          Password, at least 8 characters
          <input
            name="password"
            type="password"
            autoComplete="new-password"
            value={form.password}
            onChange={handleChange}
            className="field mt-1.5 font-normal"
            required
            minLength={8}
          />
        </label>
        {error ? <p role="alert" className="text-sm font-medium text-rose-700">{error}</p> : null}
        <button type="submit" disabled={isSubmitting} className="btn-primary w-full">
          {isSubmitting ? "Creating account..." : "Create account"}
        </button>
      </form>

      <p className="mt-6 text-sm text-slate-700">
        Already have an account?{" "}
        <Link to="/login" state={state} className="font-semibold text-ink underline">
          Sign in
        </Link>
      </p>
    </AuthPanel>
  );
}
