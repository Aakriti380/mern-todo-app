import { Link, useNavigate } from "react-router-dom";
import "../style/navbar.css";

function Navbar() {

  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="navbar">

      <div className="logo">To Do App</div>

      <ul className="nav-links">

        {!token ? (
          <>
            <li>
              <Link to="/login">Login</Link>
            </li>

            <li>
              <Link to="/signup">Signup</Link>
            </li>
          </>
        ) : (
          <>
            <li>
              <Link to="/">List</Link>
            </li>

            <li>
              <Link to="/add">Add Task</Link>
            </li>

            <li>
              <button
                className="logout-btn"
                onClick={logout}
              >
                Logout
              </button>
            </li>
          </>
        )}

      </ul>

    </nav>
  );
}

export default Navbar;
