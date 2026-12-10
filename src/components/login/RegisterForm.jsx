import { useState } from "react";
import { Link } from "react-router";
import { useAuth } from "./useAuth";
// no CSS import. The group adds shared CSS later;
// the classNames below are kept so there is something to style.

// RegisterForm
// A form where a visitor creates an account with a userName and a
// userPassword. The actual saving happens in AuthProvider (register function);
// this component only handles the inputs and shows the result.
//
// It is a "controlled form": each input's value lives in React state, and
// every keystroke updates that state through onChange. That way the component
// always knows what is typed, and can clear the fields after a success.
//
// The form is self-contained: it does not need any props, so it can be
// dropped into any page inside <AuthProvider> (we use it in
// routes/register/Register.jsx).

export default function RegisterForm() {
  // Get the register function from the auth context.
  const { register } = useAuth();

  // One piece of state per input field.
  const [userName, setUserName] = useState("");
  const [userPassword, setUserPassword] = useState("");

  // Feedback to show under the form. Only one of them is set at a time.
  const [errorMessage, setErrorMessage] = useState("");
  const [isRegistered, setIsRegistered] = useState(false);

  // Runs when the form is submitted (button click OR pressing Enter).
  function handleSubmit(event) {
    // Stop the browser's default behaviour, which would reload the page.
    event.preventDefault();

    // register returns { success: true } or { success: false, message }.
    const result = register(userName, userPassword);

    if (result.success) {
      // Account created: clear the fields and show the success message.
      setErrorMessage("");
      setIsRegistered(true);
      setUserName("");
      setUserPassword("");
    } else {
      // Something was wrong (empty field or name taken): show why.
      // The message text comes from AuthProvider (in English).
      setIsRegistered(false);
      setErrorMessage(result.message);
    }
  }

  return (
    // noValidate turns off the browser's own popup bubbles for "required",
    // so our own error message is shown instead.
    <form className="auth-form" onSubmit={handleSubmit} noValidate>
      {/* htmlFor on the label must match the input's id. Then clicking the
          label focuses the input, and screen readers read the label. */}
      <div className="auth-field">
        <label htmlFor="register-userName">Username</label>
        <input
          id="register-userName"
          type="text"
          // autoComplete helps password managers understand the form.
          autoComplete="username"
          value={userName}
          onChange={(event) => setUserName(event.target.value)}
          required
        />
      </div>

      <div className="auth-field">
        <label htmlFor="register-userPassword">Password</label>
        <input
          id="register-userPassword"
          // type="password" hides the characters while typing.
          type="password"
          // "new-password" tells the browser this is a NEW password, so it
          // may offer to generate one instead of filling in an old one.
          autoComplete="new-password"
          value={userPassword}
          onChange={(event) => setUserPassword(event.target.value)}
          required
        />
      </div>

      {/* Conditional rendering: `condition && <element>` only renders the
          element when the condition is true (a non-empty string counts). */}
      {errorMessage && (
        // role="alert" makes screen readers announce the error right away.
        <p className="auth-message auth-message-error" role="alert">
          {errorMessage}
        </p>
      )}

      {isRegistered && (
        // role="status" is the polite version: announced when the reader
        // has finished what it is currently saying.
        <p className="auth-message auth-message-success" role="status">
          Your account has been created! You can now{" "}
          <Link to="/login">sign in</Link>.
        </p>
      )}
      <button type="submit" className="auth-submit">
        Create account
      </button>
    </form>
  );
}
