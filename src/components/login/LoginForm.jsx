import { useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { useAuth } from "./useAuth";
// no CSS import. The group adds shared CSS later;
// the classNames below are kept so there is something to style.

// A form where an existing user logs in with userName and userPassword.
// The check against localStorage happens in AuthProvider (login function);
// this component only handles the inputs, the error message and where to go
// after a successful login.
//
// It is a "controlled form": every input's value lives in React state, and
// onChange updates that state on every keystroke.
// ---------------------------------------------------------------------------
export default function LoginForm() {
  const { login } = useAuth();

  // useNavigate gives us a function that changes page from code
  // (instead of the user clicking a <Link>).
  const navigate = useNavigate();

  // useLocation tells us about the current URL, including any "state" that
  // was passed along when someone was sent here.
  // In step 4, the protected My Page sends visitors who are not logged in
  // to /login with state: { from: "/my-page" }. After login we send them
  // back to where they wanted to go.
  // The ?. ("optional chaining") avoids a crash when there is no state,
  // and ?? gives a default value when the left side is null/undefined.
  const location = useLocation();
  const redirectTo = location.state?.from ?? "/my-page";

  const [userName, setUserName] = useState("");
  const [userPassword, setUserPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  function handleSubmit(event) {
    // Stop the browser from reloading the page on submit.
    event.preventDefault();

    // login returns { success: true } or { success: false, message }.
    const result = login(userName, userPassword);

    if (result.success) {
      // Logged in! Go to the target page.
      // replace: true swaps the login page in the browser history, so the
      // Back button does not take the user back to the login form.
      navigate(redirectTo, { replace: true });
    } else {
      // Wrong name or password: show the message from AuthProvider
      // and empty the password field so the user can type it again.
      setErrorMessage(result.message);
      setUserPassword("");
    }
  }

  return (
    // noValidate: use our own messages instead of the browser's popups.
    <form className="auth-form" onSubmit={handleSubmit} noValidate>
      <div className="auth-field">
        {/* The ids start with "login-" so they never clash with the
            register form's ids, even if both were on the same page.
            htmlFor + id connects the label to its input (click the label
            and the input gets focus; screen readers read the label). */}
        <label htmlFor="login-userName">Username</label>
        <input
          id="login-userName"
          type="text"
          autoComplete="username"
          value={userName}
          onChange={(event) => setUserName(event.target.value)}
          required
        />
      </div>

      <div className="auth-field">
        <label htmlFor="login-userPassword">Password</label>
        <input
          id="login-userPassword"
          type="password"
          // "current-password" (not "new-password" as in RegisterForm) lets
          // the browser fill in a saved password.
          autoComplete="current-password"
          value={userPassword}
          onChange={(event) => setUserPassword(event.target.value)}
          required
        />
      </div>

      {errorMessage && (
        // role="alert" makes screen readers announce the error right away.
        <p className="auth-message auth-message-error" role="alert">
          {errorMessage}
        </p>
      )}

      <button type="submit" className="auth-submit">
        Sign in
      </button>
    </form>
  );
}
