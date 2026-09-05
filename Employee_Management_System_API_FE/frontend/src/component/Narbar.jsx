import { Link } from "react-router-dom";
import "../styles/Narbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">

        {/* Logo */}
        <div className="navbar-logo">
          <Link to="/">
            Employee Management
          </Link>
        </div>

        {/* Navigation Links */}
        <div className="navbar-links">

          <Link to="/">
            Home
          </Link>

          <Link to="/employees">
            Employees
          </Link>

          <Link to="/register">
            Register
          </Link>

          <Link to="/login">
            Login
          </Link>

          <button className="logout-btn">
            Logout
          </button>

        </div>

      </div>
    </nav>
  );
}

export default Navbar;
