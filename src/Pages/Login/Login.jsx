import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";
import { useDispatch } from "react-redux"; 
import { login } from "../../Redux/userSlice"; 

// Image Imports
import fbLogo from "../../assets/facebook.png";
import googleLogo from "../../assets/google.png";
import appleLogo from "../../assets/apple.png";
import Footer from "../../components/Footer/Footer";

// Firebase Imports
import {
  auth,
  googleProvider,
  facebookProvider,
  appleProvider,
} from "../../Firebase/Firebase.js";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
} from "firebase/auth";

function Login({ setIsRightPanelActive, isRightPanelActive }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  const navigate = useNavigate();
  const dispatch = useDispatch(); 

  const handleAuthSuccess = (user) => {
    const userData = {
      name: user.displayName || name, 
      email: user.email,
      photo: user.photoURL,
    };

    
    dispatch(login(userData));

    
    localStorage.setItem("user", JSON.stringify(userData));

    
    navigate("/dashboard");
  };

  const handleSignUp = async (e) => {
    e.preventDefault();
    try {
      await createUserWithEmailAndPassword(auth, email, password);

      
      setIsRightPanelActive(false);

      alert("Account created successfully. Please sign in.");
    } catch (error) {
      alert(error.message);
    }
  };


  const handleSignIn = async (e) => {
    e.preventDefault();
    try {
      const result = await signInWithEmailAndPassword(auth, email, password);
      handleAuthSuccess(result.user);
    } catch (error) {
      alert(error.message);
    }
  };

  const handleSocialLogin = async (provider) => {
    try {
      const result = await signInWithPopup(auth, provider);
      handleAuthSuccess(result.user);
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="login-page-wrapper">
      <div
        className={`container ${isRightPanelActive ? "right-panel-active" : ""}`}
        id="container"
      >
        {/* SIGN UP CONTAINER */}
        <div className="form-container sign-up-container">
          <form onSubmit={handleSignUp}>
            <h1>Create Account</h1>
            <div className="social-container">
              <button
                type="button"
                className="social-btn"
                onClick={() => handleSocialLogin(facebookProvider)}
              >
                <img src={fbLogo} alt="Facebook" />
              </button>
              <button
                type="button"
                className="social-btn"
                onClick={() => handleSocialLogin(googleProvider)}
              >
                <img src={googleLogo} alt="Google" />
              </button>
              <button
                type="button"
                className="social-btn"
                onClick={() => handleSocialLogin(appleProvider)}
              >
                <img src={appleLogo} alt="Apple" />
              </button>
            </div>
            <span>or use your email for registration</span>
            <input
              type="text"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <input
              type="email"
              placeholder="Email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              type="password"
              placeholder="Password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button type="submit">Sign Up</button>
            <p
              className="mobile-toggle"
              onClick={() => setIsRightPanelActive(false)}
            >
              Already have an account? Sign In
            </p>
          </form>
        </div>

        {/* SIGN IN CONTAINER */}
        <div className="form-container sign-in-container">
          <form onSubmit={handleSignIn}>
            <h1>Sign in</h1>
            <div className="social-container">
              <button
                type="button"
                className="social-btn"
                onClick={() => handleSocialLogin(facebookProvider)}
              >
                <img src={fbLogo} alt="Facebook" />
              </button>
              <button
                type="button"
                className="social-btn"
                onClick={() => handleSocialLogin(googleProvider)}
              >
                <img src={googleLogo} alt="Google" />
              </button>
              <button
                type="button"
                className="social-btn"
                onClick={() => handleSocialLogin(appleProvider)}
              >
                <img src={appleLogo} alt="Apple" />
              </button>
            </div>
            <span>or use your account</span>
            <input
              type="email"
              placeholder="Email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              type="password"
              placeholder="Password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <a href="#">Forgot your password?</a>
            <button type="submit">Sign In</button>
            <p
              className="mobile-toggle"
              onClick={() => setIsRightPanelActive(true)}
            >
              Don't have an account? Sign Up
            </p>
          </form>
        </div>

        {/* OVERLAY SECTION (Desktop Only) */}
        <div className="overlay-container">
          <div className="overlay">
            <div className="overlay-panel overlay-left">
              <h1>Welcome Back!</h1>
              <p>
                To keep connected with us please login with your personal info
              </p>
              <button
                className="multo"
                onClick={() => setIsRightPanelActive(false)}
              >
                Sign In
              </button>
            </div>
            <div className="overlay-panel overlay-right">
              <h1>Hello, Friend!</h1>
              <p>Enter your personal details and start journey with us</p>
              <button
                className="ghost"
                onClick={() => setIsRightPanelActive(true)}
              >
                Sign Up
              </button>
            </div>
          </div>
          
        </div>
        
      </div>
        <Footer />
    </div>
  );
}

export default Login;
