import { Link, NavLink } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        <span className="brand-icon">🔎</span>
        CampusFind
      </Link>

      <div className="nav-links">
        <NavLink to="/">Dashboard</NavLink>
        <NavLink to="/report">Report Item</NavLink>
        <NavLink to="/browse">Browse Items</NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
