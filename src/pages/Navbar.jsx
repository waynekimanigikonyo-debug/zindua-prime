import { useState } from "react";
import { useUser } from "../Context/UserContext";
import { useTheme } from "../Context/ThemeContext";
import { Moon, Sun ,Menu, } from "lucide-react";

export default function Navbar() {
  const { user, setUser } = useUser();
  const { theme, toggleTheme } = useTheme();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const handleLogin = () => {
    setUser({
      name: "Kimani",
      role: "user",
      unReadNotifications: 2,
    });
  };

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-gray-50 bg-white/80 backdrop-blur-md transition-colors duration-200 dark:border-gray-800 dark:bg-gray-900/80">
      <a href="#home">Home</a>

      {/* Toggle Mobile Menu Button */}
      <button type="button" onClick={() => setIsMobileOpen(!isMobileOpen)}>
        {isMobileOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Conditionally apply class/visibility based on isMobileOpen */}
      <div className={`nav-menu ${isMobileOpen ? "is-open" : ""}`}>
        <ul>
          <li><a href="#home">Home</a></li>
          <li><a href="#contact">Contact</a></li>
          <li><a href="#about">About</a></li>
          
          {/* Safe Case Insensitive Check */}
          {user && user.role?.toLowerCase() === "admin" && (
            <li><a href="#admin">Admin Panel</a></li>
          )}
        </ul>

        <div>
          {user ? (
            <div>
              <span>
                Welcome, <strong>{user.name}</strong>
              </span>
              {user.unReadNotifications > 0 && (
                <span>{user.unReadNotifications}</span>
              )}
              <button onClick={handleLogout}>Logout</button>
            </div>
          ) : (
            <button onClick={handleLogin}>Login</button>
          )}

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle Theme"
          >
            {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
          </button>
        </div>
      </div>
    </nav>
  );
}