import React from "react";
import "./Navbar.css";
import { NavLink, Link } from "react-router-dom";
import { useSelector } from "react-redux";
import Avatar from 'react-avatar'

const Navbar = () => {
  const user = useSelector((state) => state.user.user);
  return (
    <div>
      <nav className="navbar">
        <a href="/" className="navbar-logo">
          ✈️ FlightDeck360
        </a>

        <div className="navlinks-container">
          <div className="navbar-links">
            <NavLink to={"/home"}>Home</NavLink>
          </div>

          {user ? ( <div className="dashboard">
  <Link to="/dashboard">
    {/* Welcome, <span className="user-name">{user.name}</span> */}
    
<Avatar color={Avatar.getRandomColor(user.name, ['red', 'green', 'blue'])} name={user.name} fgColor="#fff"
  textSizeRatio={2} size="40"
  round />

  </Link>
</div> ) : <div className="navbar-auth">
            <NavLink to={"/login"}>Login</NavLink>
            <NavLink to={"/register"}>Sign Up</NavLink>
          </div> }
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
