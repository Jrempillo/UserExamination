import React from "react";
import "./MainContent.css";

const Home = ({ user, quote }) => {

  const userAvatar =
    user?.photo ||
    `https://ui-avatars.com/api/?name=${user?.name || "User"}&background=random`;

  return (
    <>
      <div className="profile-card">
        <img src={userAvatar} alt="User Profile" className="profile-img" />
        
        <h3>Welcome, {user?.name || "Scholar"}! 👋</h3>
        <p className="user-email">{user?.email}</p>
      </div>

      <div className="quote-section">
        <blockquote>
          “{quote.text}”<footer>— {quote.author || "Unknown"}</footer>
        </blockquote>
      </div>
    </>
  );
};

export default Home;
