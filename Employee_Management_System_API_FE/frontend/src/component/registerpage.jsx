import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/login.css";

const API_BASE_URL = (import.meta.env.VITE_API_URL || "http://localhost:8000").replace(/\/$/, "");

function RegisterPage() {
  const navigate = useNavigate();
  const [details, setDetails] = useState({ name: "", age: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const updateField = (event) => {
    const { name, value } = event.target;
    setDetails((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    const age = Number(details.age);
    if (!Number.isInteger(age) || age <= 0) {
      setError("Enter a valid age.");
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch(`${API_BASE_URL}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...details, age }),
      });
      const payload = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(typeof payload?.detail === "string" ? payload.detail : "Unable to create your account.");
      }

      navigate("/login", { replace: true });
    } catch (requestError) {
      setError(requestError instanceof TypeError ? "Cannot reach the server. Make sure the API is running." : requestError.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="login-page">
      <section className="login-card" aria-labelledby="register-title">
        <div className="brand-mark" aria-hidden="true">EM</div>
        <p className="eyebrow">Employee management system</p>
        <h1 id="register-title">Create your account</h1>
        <p className="intro">Register to get started with your workspace.</p>

        <form className="login-form" onSubmit={handleSubmit}>
          <label htmlFor="name">Full name</label>
          <input id="name" name="name" value={details.name} onChange={updateField} autoComplete="name" required />

          <label htmlFor="age">Age</label>
          <input id="age" name="age" type="number" min="1" value={details.age} onChange={updateField} required />

          <label htmlFor="email">Email address</label>
          <input id="email" name="email" type="email" value={details.email} onChange={updateField} autoComplete="email" required />

          <label htmlFor="password">Password</label>
          <input id="password" name="password" type="password" value={details.password} onChange={updateField} autoComplete="new-password" required />

          {error && <p className="form-status error" role="alert">{error}</p>}
          <button type="submit" disabled={isSubmitting}>{isSubmitting ? "Creating account…" : "Create account"}</button>
          <p className="signup-prompt">Already have an account? <Link to="/login">Sign in</Link></p>
        </form>
      </section>
    </main>
  );
}

export default RegisterPage;
