import { useState } from "react";
import { Link } from "react-router-dom";
import { authApi } from "../api/authApi";
import { AuthPanel } from "../components/auth/AuthPanel.jsx";

export function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [debugResetUrl, setDebugResetUrl] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setMessage("");
    setDebugResetUrl("");
    setIsSubmitting(true);

    try {
      const response = await authApi.forgotPassword({ email });
      setMessage(response.message);
      setDebugResetUrl(response.debugResetUrl || "");
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to process password reset.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthPanel title="Reset your password" headline="Back to your basket in a minute.">
          <p className="mb-6 leading-7 text-slate-700">Enter your account email and we&apos;ll send a reset link.</p>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="field"
              required
            />
            {error ? <p className="text-sm font-medium text-rose-600">{error}</p> : null}
            {message ? <p className="text-sm font-medium text-emerald-600">{message}</p> : null}
            {debugResetUrl ? (
              <p className="text-xs text-slate-500">
                Development reset link:{" "}
                <a href={debugResetUrl} className="font-semibold text-brand-600">
                  open reset page
                </a>
              </p>
            ) : null}
            <button type="submit" disabled={isSubmitting} className="btn-primary w-full">
              {isSubmitting ? "Sending..." : "Send reset link"}
            </button>
          </form>

          <p className="mt-6 text-sm text-slate-500">
            Back to{" "}
            <Link to="/login" className="font-semibold text-brand-600">
              sign in
            </Link>
          </p>
    </AuthPanel>
  );
}
