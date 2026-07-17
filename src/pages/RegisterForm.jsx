import axios from "axios";
import { useState } from "react";
import { NavLink, useNavigate } from "react-router";

const RegisterForm = () => {
	const navigate = useNavigate();

  const [user, setUser] = useState({
    username: '',
    email: '',
    password: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser({
      ...user,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    axios.post("http://localhost:8080/api/register", user);

    // console.log('User Data:', user);
		navigate("/login")
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-5">
          <div className="card shadow border-0">
            <div className="card-body p-5">
              <h2 className="text-center mb-4">Create Account</h2>
              <form onSubmit={handleSubmit}>
                
                {/* Username Field */}
                <div className="mb-3">
                  <label className="form-label">Username</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    name="username"
                    placeholder="johndoe123"
                    value={user.username}
                    onChange={handleChange}
                    required 
                  />
                </div>

                {/* Email Field */}
                <div className="mb-3">
                  <label className="form-label">Email address</label>
                  <input 
                    type="email" 
                    className="form-control" 
                    name="email"
                    placeholder="email@example.com"
                    value={user.email}
                    onChange={handleChange}
                    required 
                  />
                </div>

                {/* Password Field */}
                <div className="mb-3">
                  <label className="form-label">Password</label>
                  <input 
                    type="password" 
                    className="form-control" 
                    name="password"
                    placeholder="Enter a strong password"
                    value={user.password}
                    onChange={handleChange}
                    required 
                  />
                </div>

                <div className="d-grid mt-4">
                  <button type="submit" className="btn btn-success btn-lg">
                    Register
                  </button>
                </div>

                <p className="text-center mt-3 text-muted">
                  Already have an account? <NavLink to={"/login"} className="text-decoration-none">Login</NavLink>
                </p>

              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterForm;