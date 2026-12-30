import { useContext, useState } from "react";
import { GoogleLogin } from "@react-oauth/google";
import { Helmet } from "react-helmet";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AuthContext } from "../../providers/AuthProvider";

const Login = () => {
  const { signInUser, signInGoogle } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const finishLogin = () => navigate(location.state?.from || "/", { replace: true });

  const handleLogin = async (event) => {
    event.preventDefault();
    setError("");
    setBusy(true);
    try {
      await signInUser(event.target.email.value, event.target.password.value);
      finishLogin();
    } catch (loginError) {
      setError(loginError.message);
    } finally {
      setBusy(false);
    }
  };

  const handleGoogleLogin = async (response) => {
    if (!response.credential) {
      setError("Google did not return a sign-in credential. Please try again.");
      return;
    }
    setError("");
    setBusy(true);
    try {
      await signInGoogle(response.credential);
      finishLogin();
    } catch (loginError) {
      setError(loginError.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="auth-page">
      <Helmet><title>Sign in | BD Art Gallery</title></Helmet>
      <section className="auth-card">
        <p className="eyebrow">WELCOME BACK</p>
        <h1>Sign in to your gallery</h1>
        <p className="auth-description">Pick up where your next great art discovery begins.</p>
        <form onSubmit={handleLogin} className="auth-form">
          <label htmlFor="email">Email address</label>
          <input id="email" type="email" name="email" autoComplete="email" required />
          <label htmlFor="password">Password</label>
          <input id="password" type="password" name="password" autoComplete="current-password" required />
          {error && <p className="form-error" role="alert">{error}</p>}
          <button className="button button-primary auth-submit" disabled={busy}>
            {busy ? "Signing in..." : "Sign in"}
          </button>
        </form>
        <div className="auth-divider"><span>or continue with</span></div>
        <div className="google-login">
          <GoogleLogin
            onSuccess={handleGoogleLogin}
            onError={() => setError("Google sign-in failed. Please try again.")}
            width="320"
          />
        </div>
        <p className="auth-switch">New to the gallery? <Link to="/register">Create an account</Link></p>
      </section>
    </main>
  );
};

export default Login;
