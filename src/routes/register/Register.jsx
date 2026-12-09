import { Link } from "react-router";
import RegisterForm from "../../components/login/RegisterForm";

// Register page (route: /register, added to main.jsx in this step)
// The page itself is simple on purpose: a heading, the RegisterForm from
// components/login, and a link to the login page. All the logic lives in
// RegisterForm and AuthProvider, so this page only handles the layout.
// no CSS import (the group adds shared CSS later).
export default function Register() {
  return (
    <section className="auth-page">
      <h1>Create account</h1>
      <RegisterForm />
      <p className="auth-switch">
        Already have an account? <Link to="/login">Sign in here</Link>.
      </p>
    </section>
  );
}
