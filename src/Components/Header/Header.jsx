import { useState } from "react";
import "./Header.css";

const Header = ({ user, onLogout }) => {
  const [open, setOpen] = useState(false);

  const avatarUrl =
    user?.photo || `https://ui-avatars.com/api/?name=${user?.name || "User"}`;

  return (
    <header className="dash-header">
      <div className="logo">
        USER<span>examination</span>
      </div>

      <div className="header-right">
        <img
          src={avatarUrl}
          alt="profile"
          className="nav-profile-img"
          onClick={() => setOpen(!open)}
        />

        {open && (
          <div className="profile-dropdown">
            <div className="dropdown-info">
            </div>
            <button onClick={onLogout} className="dropdown-item">
              <i className="fas fa-sign-out-alt"></i> Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
