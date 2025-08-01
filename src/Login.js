import React from 'react';
import './login.css';

const Login = () => {
  return (
    <div className="login-container">
      <h2>Login Page</h2>
      <input type="text" placeholder="Username" /><br /><br />
      <input type="password" placeholder="Password" /><br /><br />
      <button>Login</button>
    </div>
  );
};

export default Login;
