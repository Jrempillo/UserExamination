import React, { useState, useEffect } from "react";
import { auth } from "../../Firebase/Firebase";
import { signOut } from "firebase/auth";
import { useNavigate, Routes, Route } from "react-router-dom";

// Redux Imports
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../../Redux/userSlice";

import Header from "../../Components/Header/Header";
import Sidebar from "../../Components/Sidebar/Sidebar";
import Home from "../../Components/MainContent/MainContent";
import Footer from "../../components/Footer/Footer";

function Dashboard() {
  const navigate = useNavigate();
  const dispatch = useDispatch();


  const user = useSelector((state) => state.user.currentUser);

  const [quote, setQuote] = useState({ text: "Loading...", author: "" });

  useEffect(() => {
    const fetchQuote = async () => {
      try {
        const response = await fetch(
          "https://api.allorigins.win/get?url=" +
            encodeURIComponent("https://zenquotes.io/api/today"),
        );
        const data = await response.json();
        const finalData = JSON.parse(data.contents);
        setQuote({ text: finalData[0].q, author: finalData[0].a });
      } catch {
        setQuote({
          text: "Stay positive, work hard, make it happen.",
          author: "Unknown",
        });
      }
    };
    fetchQuote();
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      dispatch(logout());
      navigate("/login");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <div className="dashboard-wrapper">
      <Header user={user} onLogout={handleLogout} />

      <div className="dashboard-body">
        <Sidebar/>
        <main className="main-content">
          <Routes>
            <Route index element={<Home user={user} quote={quote} />} />
            <Route path="favorites" element={<h2>Your Favorite Exams</h2>} />
            <Route path="settings" element={<h2>Account Settings</h2>} />
          </Routes>
        </main>
      </div>
      <Footer />
    </div>
  );
}

export default Dashboard;
