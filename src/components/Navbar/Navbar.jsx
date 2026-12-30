import { useContext, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { AuthContext } from "../../providers/AuthProvider";
import userDefaultPic from "../../assets/user.png";

const Navbar = () => {
  const { user, logOut } = useContext(AuthContext);
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="site-nav">
        <Link to="/" className="brand" onClick={closeMenu}>
          <img src="/BD%20Art%20icon.png" alt="" />
          <span>BD <strong>Art Gallery</strong></span>
        </Link>
        <button
          className="mobile-menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
        </button>
        <nav className={`site-links ${menuOpen ? "is-open" : ""}`} aria-label="Main navigation">
          <NavLink to="/" end onClick={closeMenu}>Home</NavLink>
          <NavLink to="/allItems" onClick={closeMenu}>Explore art</NavLink>
          {user && (
            <>
              <NavLink to="/addItem" onClick={closeMenu}>Share your art</NavLink>
              <NavLink to="/myItem" onClick={closeMenu}>My collection</NavLink>
            </>
          )}
          {user ? (
            <div className="nav-account">
              <img src={user.photoURL || userDefaultPic} alt="" />
              <span>{user.displayName || user.email}</span>
              <button type="button" className="nav-signout" onClick={() => { logOut(); closeMenu(); }}>
                Sign out
              </button>
            </div>
          ) : (
            <div className="nav-auth">
              <Link to="/login" className="nav-login" onClick={closeMenu}>Sign in</Link>
              <Link to="/register" className="button button-primary nav-register" onClick={closeMenu}>Join the gallery</Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
