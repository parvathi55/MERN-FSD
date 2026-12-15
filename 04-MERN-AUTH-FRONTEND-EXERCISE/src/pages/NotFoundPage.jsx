
import { Link } from "react-router";

function NotFoundPage() {
  return (
    <main className="auth-container">
      <section className="auth-card">
        <h1>404 - Page Not Found</h1>
        <p>The page you are looking for does not exist.</p>
        <Link to="/login">Go to Login</Link>
      </section>
    </main>
  );
}

export default NotFoundPage;
