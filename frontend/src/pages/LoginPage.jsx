
import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { useAuth, HOME } from "../auth/AuthContext";

export default function LoginPage() {
  const { user, login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  if (user) {
    return <Navigate to={HOME[user.role]} replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Please enter your email and password.");
      return;
    }

    setBusy(true);

    try {
      await login(email.trim(), password);
    } catch (err) {
      setError(err.message || "Login failed. Please try again.");
      setBusy(false);
    }
  };

  return (
    <div className="login-page">
      <style>{`
        * {
          box-sizing: border-box;
        }

        .login-page {
          min-height: 100vh;
          display: flex;
          font-family: Arial, sans-serif;
          background: #f4f7fc;
        }

        .login-left {
          width: 52%;
          min-height: 100vh;
          background: linear-gradient(145deg, #101f46, #1767a5);
          color: white;
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 65px;
        }

        .login-left h1 {
          font-size: 44px;
          line-height: 1.2;
          margin-bottom: 20px;
        }

        .login-left p {
          font-size: 17px;
          line-height: 1.8;
          color: #dceaff;
          max-width: 440px;
        }

        .login-icon {
          font-size: 65px;
          margin-bottom: 25px;
        }

        .login-right {
          width: 48%;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 35px;
        }

        .login-card {
          width: 100%;
          max-width: 410px;
          background: white;
          padding: 42px;
          border-radius: 18px;
          box-shadow: 0 12px 40px rgba(20, 45, 90, 0.09);
        }

        .login-card h2 {
          color: #14264a;
          font-size: 30px;
          margin: 0 0 10px;
        }

        .login-subtitle {
          color: #7b879b;
          margin-bottom: 30px;
          line-height: 1.5;
        }

        .login-card label {
          display: block;
          color: #263957;
          font-size: 14px;
          font-weight: 600;
          margin-bottom: 9px;
        }

        .login-card input {
          width: 100%;
          padding: 14px;
          border: 1px solid #dce3ed;
          border-radius: 9px;
          margin-bottom: 21px;
          font-size: 15px;
          outline: none;
        }

        .login-card input:focus {
          border-color: #2879c7;
          box-shadow: 0 0 0 3px rgba(40, 121, 199, 0.1);
        }

        .password-wrap {
          position: relative;
        }

        .password-wrap input {
          padding-right: 75px;
        }

        .password-toggle {
          position: absolute;
          right: 12px;
          top: 13px;
          border: none;
          background: none;
          color: #2879c7;
          cursor: pointer;
          font-size: 13px;
        }

        .login-button {
          width: 100%;
          padding: 15px;
          background: #1767a5;
          border: none;
          border-radius: 9px;
          color: white;
          font-size: 16px;
          font-weight: bold;
          cursor: pointer;
          margin-top: 5px;
        }

        .login-button:hover {
          background: #10558e;
        }

        .login-button:disabled {
          opacity: 0.65;
          cursor: not-allowed;
        }

        .login-error {
          background: #fff0f0;
          color: #c62828;
          padding: 12px;
          border-radius: 8px;
          font-size: 14px;
          margin-bottom: 20px;
        }

        .login-footer {
          text-align: center;
          margin-top: 25px;
          color: #7b879b;
          font-size: 14px;
        }

        .login-footer a {
          color: #1767a5;
          font-weight: bold;
          text-decoration: none;
        }

        @media (max-width: 800px) {
          .login-left {
            display: none;
          }

          .login-right {
            width: 100%;
            min-height: 100vh;
            padding: 20px;
          }

          .login-card {
            padding: 30px 24px;
          }
        }
      `}</style>

      <section className="login-left">
        <div className="login-icon">✚</div>
        <h1>Your Health,<br />Our Priority.</h1>
        <p>
          Welcome to MediSlot. Manage your appointments,
          connect with doctors, and take control of your
          healthcare journey in one place.
        </p>
      </section>

      <section className="login-right">
        <div className="login-card">
          <h2>Welcome Back</h2>
          <p className="login-subtitle">
            Sign in to continue to your MediSlot account.
          </p>

          <form onSubmit={handleSubmit}>
            {error && (
              <div className="login-error" role="alert">
                {error}
              </div>
            )}

            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              placeholder="Enter your email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <label htmlFor="password">Password</label>
            <div className="password-wrap">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            <button
              className="login-button"
              type="submit"
              disabled={busy}
            >
              {busy ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <div className="login-footer">
            New to MediSlot?{" "}
            <Link to="/register">Create an account</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
