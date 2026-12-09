// LOGIN: this whole file is NEW content (replaces the group's stub
// "return <h1>Login</h1>"). Updated after the fix/about merge: the empty
// CSS module import was removed from the stub on dev, so it is gone here too.
import { Link } from "react-router";
import LoginForm from "../../components/login/LoginForm";
import { useAuth } from "../../components/login/useAuth";

// ---------------------------------------------------------------------------
// Login page (route: /login, already registered in main.jsx by the group)
// ---------------------------------------------------------------------------
// Shows the LoginForm, or a short message if the visitor is already logged
// in (no point in logging in twice).
// Ported from Knappen's pages/Login.jsx: texts in English, paths changed
// (/logga-in -> /login, /registrera -> /register, /mina-sidor -> /my-page),
// and the Knappen-only CSS classes (btn, page, ...) removed.
export default function Login() {
  const { user, isLoggedIn, logout } = useAuth();

  // Early return: if already logged in, render this instead of the form.
  if (isLoggedIn) {
    return (
      <section className="auth-page">
        <h1>Sign in</h1>
        <p>
          You are already signed in as <strong>{user.userName}</strong>.
        </p>
        <div className="auth-actions">
          <Link to="/my-page">Go to My Page</Link>
          {/* type="button" so it never acts as a form submit button. */}
          <button type="button" onClick={logout}>
            Sign out
          </button>
        </div>
      </section>
    );
  }

  // Not logged in: show the form.
  return (
    <section className="auth-page">
      <h1>Sign in</h1>
      <LoginForm />
      <p className="auth-switch">
        {/* /register is added in step 3; until then this link shows an
            empty page. */}
        No account yet? <Link to="/register">Create one here</Link>.
      </p>
    </section>
  );
}
