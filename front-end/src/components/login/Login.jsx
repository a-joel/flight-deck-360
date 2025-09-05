import React, { useState } from 'react'
import './Login.css'
import { Link, useNavigate } from 'react-router-dom';
import {toast, ToastContainer} from 'react-toastify';
import {useDispatch} from 'react-redux'
import axios from 'axios';
import { addUser } from '../../store/userSlice';
function Login() {

  const [form, setForm] = useState({
    email: '',
    password: ''
  });

  const handleChange = (e) => {
    setForm({
      ...form, [e.target.name]: e.target.value
    });
  }
  
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();

    const { email, password } = form;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // ✅ Validation
    if (!email || !emailRegex.test(email)) {
      toast.error('Please enter a valid email');
      return;
    }

    if (!password || password.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }

    try {
      const res = await axios.post(`${import.meta.env.VITE_API_URL}/api/users/auth/login`, form);

      localStorage.setItem("token", res.data.token);
      const user = res.data.user;
      console.log("User is:", user.name);

      dispatch(addUser({user}));
      
      toast.success(`${user.name} is logged in succesfully`, {
        position: 'top-center',
        pauseOnHover: true,
        closeOnClick: true,
        autoClose: 3000,
        hideProgressBar: true
      });


       setTimeout(() => {
  navigate('/dashboard');
}, 3000);


    } catch (error) {
      toast.error(`Login Failed. Please try again later.${error.message}`, {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: true,
        pauseOnHover: true,
        closeOnClick: true
      });
    }
  }
  
  return (
        <>
  <div className="main-signin-container">

      {/* ✅ Add onSubmit */}
      <form className='form' onSubmit={handleSubmit}>
      <h2 className='heading'>Sign In</h2>
        <p className="account">Use your account</p>
        <div className="hr"></div>
        <div>
          <input
          
className='input'
            type="email"
            name="email"
            placeholder="Enter Email"
            value={form.email}
            onChange={handleChange}
          />
        </div>

        <div>
          <input
          className='input'
            type="password"
            name="password"
            placeholder="Enter Password"
            value={form.password}
            onChange={handleChange}
          />
          <p className='password-change'><Link to={'/change-password'}> Forgot password?</Link></p> 
        </div>

        <p className="signup-link">New to shopmore? <Link to={'/register'}>Create an account</Link></p>

        {/* ✅ Submit Button */}
        <button className='submit-btn' type="submit">Login</button>
      </form>
      {/* ✅ Required: ToastContainer to render toasts */}
      <ToastContainer />
    </div>

    </>
  );
}

export default Login;
