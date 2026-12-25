
import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";


const Auth = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const isSignup = location.pathname === "/signup";

  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Authentication backend yahan connect hoga.
    console.log("Form Data:", formData);
  };

  return (
    <div className="auth-page">

      <div className="auth-container">

        {/* Left Side Image */}

        <div className="auth-image">
          <div className="auth-image-content">
            <h1>Welcome to MegaMart</h1>
            <p>
              Shop smarter, live better.
              Discover amazing deals on your
              favorite products.
            </p>
          </div>
        </div>


        {/* Right Side Form */}

        <div className="auth-form-section">

          <div className="auth-form-wrapper">

            <Link to="/" className="auth-logo">
              MegaMart
            </Link>

            <h2>
              {isSignup ? "Create Account" : "Welcome Back!"}
            </h2>

            <p className="auth-subtitle">
              {isSignup
                ? "Create your account to get started."
                : "Login to continue shopping with us."}
            </p>


            <form onSubmit={handleSubmit}>

              {/* Name Field */}

              {isSignup && (
                <div className="auth-input-group">
                  <label>Full Name</label>

                  <input
                    type="text"
                    name="name"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
              )}


              {/* Email Field */}

              <div className="auth-input-group">
                <label>Email Address</label>

                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>


              {/* Password Field */}

              <div className="auth-input-group">
                <label>Password</label>

                <div className="password-wrapper">

                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    minLength={6}
                    required
                  />

                  <button
                    type="button"
                    className="show-password"
                    onClick={() =>
                      setShowPassword(!showPassword)
                    }
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>

                </div>
              </div>


              {/* Forgot Password */}

              {!isSignup && (
                <div className="forgot-password">
                  <Link to="/forgot-password">
                    Forgot Password?
                  </Link>
                </div>
              )}


              {/* Submit Button */}

              <button type="submit" className="auth-submit-btn">
                {isSignup ? "Create Account" : "Login"}
              </button>

            </form>


            {/* Switch Login / Signup */}

            <div className="auth-switch">

              {isSignup ? (
                <p>
                  Already have an account?

                  <Link to="/login">
                    Login
                  </Link>
                </p>
              ) : (
                <p>
                  Don't have an account?

                  <Link to="/signup">
                    Sign Up
                  </Link>
                </p>
              )}

            </div>


            <div className="auth-back-home">
              <Link to="/">
                ← Back to Home
              </Link>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Auth;
