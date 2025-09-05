import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import './Dashboard.css'; // Import external CSS
import axios from 'axios';
import { LogOut } from 'lucide-react';
import { toast, ToastContainer } from 'react-toastify';
import { removeUser } from '../../store/userSlice';

const Dashboard = () => {
  const user = useSelector((state) => state.user.user);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  console.log(user.name);
  
  // If not logged in
  if (!user || !user.name) {
    return (
      <div className="dashboard-container">
        <p>You are not logged in.</p>
        <Link to="/login" className="btn-login">Log In</Link>
      </div>
    );
  }
  const handleDeleteAccount = async () => {
    window.confirm("Sure to Delete????")
        try {
                const email = user.email;
                console.log(email);
                
                const res = await axios.delete(`${import.meta.env.VITE_API_URL}/api/users/delete-user`, {data: {email}});

                localStorage.removeItem("token");
                dispatch(removeUser(user.id));
                toast.warning("Account Deleted.");
                
        } catch (error) {
                console.log(error);
                
        }
  }

  const handleLogout = () => {

        localStorage.removeItem("token");
        toast.warning("You are logged out.");
        dispatch(removeUser());
        setTimeout(() => {
                navigate('/login')
        }, 2000);
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-card">
        <header className="dashboard-header">
          <h1>Dashboard</h1>
          <p className="welcome-text">
            Welcome back, <span className="user-name">{user.name}</span>!
          </p>
        </header>

        <div className="dashboard-links">
          <Link to="/bookings" className="dashboard-link">
            📅 My Bookings
          </Link>
          <Link to="/change-password" className="dashboard-link">
            🔐 Change Password
          </Link>
          <button to="/delete-account" onClick={handleDeleteAccount} className="dashboard-link danger-link">
            🗑️ Delete Account
          </button>
          <button onClick={handleLogout} className='dashboard-link danger-link logout-btn'> <LogOut /> Log Out</button>
        </div>

        <footer className="dashboard-footer">
          <small>Secure • FlightDeck 360</small>
        </footer>
      </div>
      <ToastContainer />
    </div>
  );
};

export default Dashboard;