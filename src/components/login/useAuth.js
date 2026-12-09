import { useContext } from "react";
import { AuthContext } from "./AuthContext";

// useAuth
// A small custom hook that gives any component access to the login state.
//
// Usage in any component inside <AuthProvider>:
//   import { useAuth } from "../login/useAuth";   // path depends on where you are
//   const { user, isLoggedIn, register, login, logout } = useAuth();
//
//   user        -> { userName: "ida" } when logged in, otherwise null
//   isLoggedIn  -> true / false
//   register()  -> creates an account (see AuthProvider.jsx)
//   login()     -> logs in an existing account
//   logout()    -> logs out
//
// It is just a wrapper around useContext(AuthContext), plus a safety check:
// if the component is NOT inside <AuthProvider>, the context value is null
// (the default from AuthContext.js) and we throw a clear error instead of
// letting the app crash later with "cannot read properties of null".
export function useAuth() {
  const auth = useContext(AuthContext);
  if (!auth) {
    throw new Error("useAuth must be used inside an AuthProvider");
  }
  return auth;
}
