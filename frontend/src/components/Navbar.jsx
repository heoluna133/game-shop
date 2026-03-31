import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar({
  setSearch = () => {},
  cart = [],
  wishlist = [],
  user = null,
  logout,
}) {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  let currentUser = user;
  if (!currentUser) {
    try {
      currentUser = JSON.parse(localStorage.getItem("user")) || null;
    } catch {
      currentUser = null;
    }
  }

  const displayName =
    currentUser?.username || currentUser?.name || currentUser?.email || "User";

  const handleLogout = () => {
    if (logout) logout();
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setMenuOpen(false);
    navigate("/login");
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="navbar">
      <div className="nav-left">
        <Link to="/" className="logo-link">
          <h2 className="logo">GameShop</h2>
        </Link>

        <input
          className="search"
          placeholder="Search game..."
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="nav-right">
        <Link to="/cart" className="nav-link">
          Cart ({cart.length})
        </Link>

        {currentUser ? (
          <div className="user-menu" ref={menuRef}>
            <button
              type="button"
              className={`user-menu-btn ${menuOpen ? "active" : ""}`}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <span className="user-name">Hi, {displayName}</span>
              <span className={`dropdown-arrow ${menuOpen ? "rotate" : ""}`}>
                ▼
              </span>
            </button>

            {menuOpen && (
              <div className="user-dropdown">
                <Link
                  to="/wishlist"
                  className="dropdown-item"
                  onClick={() => setMenuOpen(false)}
                >
                  Wishlist ({wishlist.length})
                </Link>

                {currentUser?.role === "admin" && (
                  <Link
                    to="/admin"
                    className="dropdown-item"
                    onClick={() => setMenuOpen(false)}
                  >
                    Admin
                  </Link>
                )}

                <button
                  type="button"
                  className="dropdown-item logout-dropdown-btn"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        ) : (
          <>
            <Link to="/login" className="nav-link">
              Login
            </Link>
            <Link to="/register" className="nav-link">
              Register
            </Link>
          </>
        )}
      </div>
    </div>
  );
}

export default Navbar;