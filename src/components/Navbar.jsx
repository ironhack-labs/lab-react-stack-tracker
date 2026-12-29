import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <Link to="/" className="brand">
        Stack<span>Tracker</span>
      </Link>

      <span className="nav-label">
        Tech Directory
      </span>
    </nav>
  );
}

export default Navbar;