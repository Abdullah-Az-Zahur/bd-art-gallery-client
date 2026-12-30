import { useContext, useState } from "react";
import { GoogleLogin } from "@react-oauth/google";
import { Helmet } from "react-helmet";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../../providers/AuthProvider";

const Register = () => {
  const { creatUser, signInGoogle } = useContext(AuthContext);
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const handleRegister = async (event) => {
    event.preventDefault();
    const form = event.target;
    const password = form.password.value;
    if (password.length < 8) {
      setError("Password must be at least 8 characters long.");
      return;
    }

    setError("");
    setBusy(true);
    try {
      await creatUser(form.name.value, form.email.value, password, form.photo.value);
      navigate("/", { replace: true });
    } catch (registerError) {
      setError(registerError.message);
    } finally {
      setBusy(false);
    }
  };

  const handleGoogleRegister = async (response) => {
    if (!response.credential) {
      setError("Google did not return a sign-in credential. Please try again.");
      return;
    }
    setError("");
    setBusy(true);
    try {
      await signInGoogle(response.credential);
      navigate("/", { replace: true });
    } catch (registerError) {
      setError(registerError.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="auth-page">
      <Helmet><title>Create account | BD Art Gallery</title></Helmet>
      <section className="auth-card">
        <p className="eyebrow">JOIN THE COLLECTION</p>
        <h1>Create your account</h1>
        <p className="auth-description">Save your collection and share your own work with the community.</p>
        <form onSubmit={handleRegister} className="auth-form">
          <label htmlFor="name">Name</label>
          <input id="name" type="text" name="name" autoComplete="name" required />
          <label htmlFor="register-email">Email address</label>
          <input id="register-email" type="email" name="email" autoComplete="email" required />
          <label htmlFor="photo">Profile photo URL <span>(optional)</span></label>
          <input id="photo" type="url" name="photo" />
          <label htmlFor="register-password">Password</label>
          <input id="register-password" type="password" name="password" autoComplete="new-password" minLength="8" required />
          {error && <p className="form-error" role="alert">{error}</p>}
          <button className="button button-primary auth-submit" disabled={busy}>
            {busy ? "Creating account..." : "Create account"}
          </button>
        </form>
        <div className="auth-divider"><span>or sign up with</span></div>
        <div className="google-login">
          <GoogleLogin
            onSuccess={handleGoogleRegister}
            onError={() => setError("Google sign-in failed. Please try again.")}
            width="320"
          />
        </div>
        <p className="auth-switch">Already have an account? <Link to="/login">Sign in</Link></p>
      </section>
    </main>
  );
};

export default Register;
