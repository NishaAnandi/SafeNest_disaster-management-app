import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { authAPI } from '../services/api';
import { FiUser, FiLock, FiEye, FiEyeOff, FiArrowRight } from 'react-icons/fi';
import './SignIn.css';

const SignIn = () => {
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await authAPI.login(formData);
      const { token, ...userData } = response.data;
      login(userData, token);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-visual">
          <div className="visual-content">
            <Link to="/" className="auth-logo">
              <div className="logo-icon">
                <svg viewBox="0 0 40 40" fill="none" xmlns="[w3.org](http://www.w3.org/2000/svg)">
                  <circle cx="20" cy="20" r="18" fill="white" />
                  <path d="M20 8L28 24H12L20 8Z" fill="url(#authGradient)" />
                  <path d="M14 26H26V30H14V26Z" fill="url(#authGradient)" />
                  <defs>
                    <linearGradient id="authGradient" x1="0" y1="0" x2="40" y2="40">
                      <stop stopColor="#4a9eca" />
                      <stop offset="1" stopColor="#68b984" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              <span>Safe<span className="highlight">NEST</span></span>
            </Link>
            <h2>Welcome Back!</h2>
            <p>Sign in to access your dashboard, manage alerts, and connect with the community.</p>
            <div className="visual-features">
              <div className="feature-item">
                <span className="feature-icon">🛡️</span>
                <span>Real-time disaster alerts</span>
              </div>
              <div className="feature-item">
                <span className="feature-icon">🤝</span>
                <span>Volunteer network access</span>
              </div>
              <div className="feature-item">
                <span className="feature-icon">📋</span>
                <span>Digital identity card</span>
              </div>
            </div>
          </div>
        </div>

        <div className="auth-form-container">
          <div className="auth-form-wrapper">
            <div className="auth-header">
              <h1>Sign In</h1>
              <p>Enter your credentials to continue</p>
            </div>

            {error && <div className="auth-error">{error}</div>}

            <form onSubmit={handleSubmit} className="auth-form">
              <div className="form-group">
                <label>Username</label>
                <div className="input-wrapper">
                  <FiUser className="input-icon" />
                  <input
                    type="text"
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    placeholder="Enter your username"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Password</label>
                <div className="input-wrapper">
                  <FiLock className="input-icon" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    required
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <FiEyeOff /> : <FiEye />}
                  </button>
                </div>
              </div>

              <div className="form-options">
                <label className="remember-me">
                  <input type="checkbox" />
                  <span>Remember me</span>
                </label>
                <a href="#" className="forgot-password">Forgot Password?</a>
              </div>

              <button type="submit" className="auth-submit" disabled={loading}>
                {loading ? (
                  <span className="loading-spinner"></span>
                ) : (
                  <>
                    Login <FiArrowRight />
                  </>
                )}
              </button>
            </form>

            <div className="auth-footer">
              <p>Don't have an account? <Link to="/signup">Sign Up</Link></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignIn;
