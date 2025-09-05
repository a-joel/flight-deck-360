import axios from 'axios';
import React, { useState } from 'react';
import './ChangePassword.css'
import { toast, ToastContainer } from 'react-toastify';
import { Navigate, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

const ChangePassword = () => {
  const email = useSelector((state) => state.user.user.email);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [user, setUser] = useState(null);
  const [password, setPassword] = useState({
    newPassword: '',
    confirmPassword: '' // ✅ Fixed typo
  });
console.log(email);

  const navigate = useNavigate();

  // Handle email form submission
  const handleEmailSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setUser(null);

    try {
      const res = await axios.post(`${import.meta.env.VITE_API_URL}/api/users/check-email`, { email });
      setUser(res.data.user);
    } catch (err) {
      if (err.response) {
        setError(err.response.data.message || 'User not found');
      } else if (err.request) {
        setError('No response from server. Check your connection.');
      } else {
        setError('Request failed');
      }
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Handle password input change
  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPassword((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle password form submission
  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const { newPassword, confirmPassword } = password;

    if (newPassword !== confirmPassword) {
      setError("Passwords don't match");
      return;
    }

    if (newPassword.length < 6) {
      setError("Password must be at least 6 characters long");
      return;
    }

    try {
      setLoading(true);
      // ✅ Send reset request to backend
      await axios.post("http://localhost:5000/api/users/reset-password", {
        email,
        newPassword
      });

      toast.success("Password changed!");
      setTimeout(() => {
        navigate('/login');
      }, 2000);
      setPassword({ newPassword: '', confirmPassword: '' });
      // Optionally: redirect to login
    } catch (err) {
      setError(err.response?.data?.message || "Failed to reset password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="change-password-container">
      <h2>Reset Your Password</h2>

      {/* Step 1: Check Email */}
      {!user ? (
        <form onSubmit={handleEmailSubmit}>
          <div>
            <p>{email}</p>
          </div>
          {error && <p style={{ color: 'red' }}>{error}</p>}
          <button type="submit" disabled={loading}>
            {loading ? 'Checking...' : 'Submit'}
          </button>
        </form>
      ) : (
        /* Step 2: Reset Password */
        <div style={{ marginTop: '20px', padding: '15px', backgroundColor: '#f0f8ff', borderRadius: '8px' }}>
          <h3>Reset Password</h3>
          <p><strong>Email:</strong> {user.email}</p>
          <p>✅ Account found! Please set a new password.</p>

          <form onSubmit={handlePasswordSubmit}>
            <div>
              <input
                type="password"
                name="newPassword"
                placeholder="New Password"
                value={password.newPassword}
                onChange={handlePasswordChange}
                style={{ margin: '8px 0', padding: '8px', width: '100%' }}
              />
            </div>
            <div>
              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm Password"
                value={password.confirmPassword}
                onChange={handlePasswordChange}
                style={{ margin: '8px 0', padding: '8px', width: '100%' }}
              />
            </div>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            <button type="submit" disabled={loading}>
              {loading ? 'Updating...' : 'Change Password'}
            </button>
          </form>
        </div>
      )}
      <ToastContainer />
    </div>
  );
};

export default ChangePassword;