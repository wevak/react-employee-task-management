import axios from "axios";
import { useState } from "react";
import { NavLink, useNavigate } from "react-router";

const LoginForm = () => {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleSubmit =  async (e) => {
    e.preventDefault();
    
    try {
      const response = await axios.post("http://localhost:8080/api/login", {
        username,
        password
      });

      const token = response.data.token;

      localStorage.setItem("token", token);

      if(response.data.role === "ROLE_ADMIN") {
        navigate("/admin/dashboard");
      } else if(response.data.role === "ROLE_EMPLOYEE") {
        navigate("/customer/dashboard");
      }
    } catch (error) {
      console.error("Login failed:", error.response ? error.response.data : error.message);
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-4">
          <div className="card shadow border-0">
            <div className="card-body p-4">
              <h3 className="card-title text-center mb-4">Login Form</h3>
              <form onSubmit={handleSubmit}>
                
                <div className="mb-3">
                  <label htmlFor="email" className="form-label">Username</label>
                  <input
                    type="text" 
                    className="form-control" 
                    id="username" 
                    name="username"
                    placeholder=""
                    value={username}
                    onChange={e => setUsername(e.target.value)}
                    required 
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="password" className="form-label">Password</label>
                  <input 
                    type="password" 
                    className="form-control" 
                    id="password" 
                    name="password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    required 
                  />
                </div>

                <p className="text-center mt-3 text-muted">
                  Doesn't have an account, please <NavLink to={"/register"} className={"text-decoration-none"}>Register</NavLink>
                </p>

                <div className="d-grid">
                  <button type="submit" className="btn btn-primary btn-lg">
                    Sign In
                  </button>
                </div>

              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;