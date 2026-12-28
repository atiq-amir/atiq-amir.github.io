import { useEffect, useRef, useState } from "react";
import "./css/Navbar.css";

const LINKS = ["Home", "About", "Skills", "Education", "Experience", "Projects", "Contact"];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => {
    setMenuOpen(false);
    track.current.classList.remove("lit");
  };
  const track = useRef(null);

  // Slide the highlight under whichever link is hovered or focused.
  const glide = ({ currentTarget: link }) => {
    const { style, offsetWidth, offsetHeight } = track.current;
    // Top and bottom matter in the small-screen menu, where links are stacked.
    style.setProperty("--t", `${link.offsetTop}px`);
    style.setProperty("--b", `${offsetHeight - link.offsetTop - link.offsetHeight}px`);
    style.setProperty("--l", `${link.offsetLeft}px`);
    style.setProperty("--r", `${offsetWidth - link.offsetLeft - link.offsetWidth}px`);
    // Apply the position before switching the glide on, so a fresh highlight
    // appears in place instead of morphing from its hidden shape.
    void track.current.offsetWidth;
    track.current.classList.add("lit");
  };
  const rest = () => track.current.classList.remove("lit");

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (event) => event.key === "Escape" && setMenuOpen(false);
    // The full-screen menu only exists on narrow screens.
    const wide = window.matchMedia("(min-width: 1141px)");
    const onWide = () => wide.matches && setMenuOpen(false);
    const root = document.documentElement;
    root.style.overflowY = "hidden";
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      root.style.overflowY = "";
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [menuOpen]);

  return (
    <header className="navbar">
      <div className="navbar-inner wrap">
        <button
          type="button"
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-controls="site-nav"
        >
          {menuOpen ? "Close" : "Menu"}
        </button>

        <nav id="site-nav" className={`navbar-links ${menuOpen ? "open" : ""}`}>
          <div className="nav-track" ref={track} onPointerLeave={rest} onBlur={rest}>
            <span className="nav-pill" aria-hidden="true" />
            {LINKS.map((link, i) => (
              <a key={link} href={`#${link.toLowerCase()}`} onClick={closeMenu} onPointerEnter={glide} onFocus={glide} style={{ "--n": i }}>
                {link}
              </a>
            ))}
          </div>
          <a href="/CV.pdf?v=2" target="_blank" rel="noopener noreferrer" className="navbar-cv" onClick={closeMenu} style={{ "--n": LINKS.length }}>
            View CV
          </a>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
