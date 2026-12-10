import { Navigate, useLocation } from "react-router";
import { useAuth } from "./useAuth";

// ProtectedRoute
// A "guard" component: wrap something in it to make it visible only to logged-in users.
// - Logged in:     it simply renders its children (whatever is inside it).
// - Not logged in: it renders <Navigate>, which immediately sends the visitor
//                  to /login instead.
//
// `children` is a special React prop: it is whatever you put between the
// opening and closing tags, here <MyPageContent />.
//
export default function ProtectedRoute({ children }) {
  const { isLoggedIn } = useAuth();
  const location = useLocation();

  if (!isLoggedIn) {
    return (
      <Navigate
        to="/login"
        // replace: the protected URL is replaced in the history, so pressing
        // Back after the redirect does not bounce the user here again.
        replace
        // state is passed along to the login page. LoginForm reads
        // location.state.from and sends the user back here after login.
        state={{ from: location.pathname }}
      />
    );
  }

  return children;
}
