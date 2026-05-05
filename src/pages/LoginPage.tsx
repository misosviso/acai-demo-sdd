import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";

// user-auth.LOGIN.1 - email and password inputs
// user-auth.LOGIN.2 - Forgot Password link
// user-auth.LOGIN.3 - on success, navigate to team overview
// user-auth.AUTH.1 - generic error message, no info leakage
export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (res.ok) {
        // user-auth.LOGIN.3
        navigate("/team");
      } else {
        // user-auth.AUTH.1 - generic message regardless of reason
        setError("Invalid email or password.");
      }
    } catch {
      setError("Invalid email or password.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="login-container">
      <form onSubmit={handleSubmit} className="login-form">
        <h1>Sign In</h1>

        {error && <p className="error">{error}</p>}

        {/* user-auth.LOGIN.1 */}
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          autoComplete="email"
        />

        <label htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          autoComplete="current-password"
        />

        <button type="submit" disabled={loading}>
          {loading ? "Signing in..." : "Sign In"}
        </button>

        {/* user-auth.LOGIN.2 */}
        <a href="/forgot-password" className="forgot-link">
          Forgot Password?
        </a>
      </form>
    </div>
  );
}
