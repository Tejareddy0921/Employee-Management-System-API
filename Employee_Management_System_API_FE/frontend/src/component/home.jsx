import { Link } from "react-router-dom";
import "../styles/home.css";

function Home() {
  const isLoggedIn = Boolean(localStorage.getItem("access_token"));

  return (
    <main className="home">
      <section className="home-hero" aria-labelledby="home-title">
        <p className="home-eyebrow">Employee Management System</p>
        <h1 id="home-title">Manage your workforce with confidence.</h1>
        <p className="home-description">
          Keep employee information organized, accurate, and easy to access
          from one central workspace.
        </p>

        <div className="home-actions">
          {isLoggedIn ? (
            <Link className="home-primary-action" to="/employees">
              View employees
            </Link>
          ) : (
            <Link className="home-primary-action" to="/login">
              Login to continue
            </Link>
          )}
        </div>
      </section>
    </main>
  );
}

export default Home;
