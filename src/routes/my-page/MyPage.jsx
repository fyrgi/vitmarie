// LOGIN: this whole file is NEW content (replaces the group's stub
// "return <h1>My Page</h1>"). Updated after the fix/about merge: the empty
// CSS module import was removed from the stub on dev, so it is gone here too.
import { startTransition } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "../../components/login/useAuth";
import ProtectedRoute from "../../components/login/ProtectedRoute";
import Favorites from "../../components/favorites/Favorites";

// ---------------------------------------------------------------------------
// My Page (route: /my-page, already registered in main.jsx by the group)
// ---------------------------------------------------------------------------
// Only reachable when logged in. Ported from Knappen's pages/MyPage.jsx.
//
// CHANGED from Knappen:
// - English texts and English mock data.
// - NO cart section. Another group member builds the cart; when it is done,
//   a cart summary can be added where the TODO comment is below.
// - The page guards ITSELF with <ProtectedRoute> (see MyPage at the bottom),
//   so main.jsx does not need to change for this page.
// - No CSS import of our own (the group adds shared CSS later).
// ---------------------------------------------------------------------------

// Mock personal info, the same for every user. Only the username is real
// (from the auth context), because register only asks for a username and a
// password. Kept outside the component because it never changes (no need to
// recreate it on every render).
const mockInfo = {
  fullName: "Alex Andersson",
  email: "alex.andersson@example.com",
  phone: "070-123 45 67",
  address: "Storgatan 12, 123 45 Stockholm",
  memberSince: "2026",
};

// The actual page content. It is NOT exported: it is only ever rendered
// inside <ProtectedRoute> (see MyPage below), so here `user` is never null
// and we can safely read user.userName.
function MyPageContent() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    // We want to end up on the start page after signing out.
    // Problem: React Router runs page changes as a low-priority "transition",
    // while logout() is a normal (high-priority) state update. React would
    // render the logout first, while we are still on /my-page, and then
    // ProtectedRoute would send us to /login instead of the start page.
    // Solution: put BOTH updates in the same startTransition, so React
    // applies them together in one render: new page AND logged out.
    startTransition(() => {
      navigate("/");
      logout();
    });
  }

  return (
    <section className="my-page">
      <h1>My Page</h1>
      <p className="my-page__welcome">
        Welcome, <strong>{user.userName}</strong>!
      </p>

      {/* <section> + aria-labelledby: screen readers announce the section
          with its heading's text. The id must match the h2's id. */}
      <section className="my-page__section" aria-labelledby="my-info-title">
        <h2 id="my-info-title">My details</h2>
        {/* A description list (<dl>) is the semantic HTML element for
            label/value pairs: <dt> is the label, <dd> is the value.
            The <div> around each pair is allowed inside <dl> and makes
            each row easy to style later. */}
        <dl className="my-page__info">
          <div className="my-page__info-row">
            <dt>Username</dt>
            <dd>{user.userName}</dd>
          </div>
          <div className="my-page__info-row">
            <dt>Name</dt>
            <dd>{mockInfo.fullName}</dd>
          </div>
          <div className="my-page__info-row">
            <dt>Email</dt>
            <dd>{mockInfo.email}</dd>
          </div>
          <div className="my-page__info-row">
            <dt>Phone</dt>
            <dd>{mockInfo.phone}</dd>
          </div>
          <div className="my-page__info-row">
            <dt>Address</dt>
            <dd>{mockInfo.address}</dd>
          </div>
          <div className="my-page__info-row">
            <dt>Member since</dt>
            <dd>{mockInfo.memberSince}</dd>
          </div>
        </dl>
        <p className="my-page__note">
          The details above are made up, except for your username.
        </p>
        {/* type="button" so it never acts as a form submit button. */}
        <button type="button" className="my-page__logout" onClick={handleLogout}>
          Sign out
        </button>
      </section>

      <Favorites />

      {/* TODO (cart): when the cart is done, a cart summary can go here.
          Agree with the cart developer on which component to import. */}
    </section>
  );
}

// The exported page: the guard wraps the content.
// Not logged in -> ProtectedRoute redirects to /login (and back here after
// login). Logged in -> MyPageContent is shown.
export default function MyPage() {
  return (
    <ProtectedRoute>
      <MyPageContent />
    </ProtectedRoute>
  );
}
