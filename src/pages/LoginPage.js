import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const LoginPage = () => {

  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault(); // Prevent form submission
    try {
      const response = await axios.post("http://localhost:8450/user/login", {
        email,
        password,
      });
      // Save token or handle login success
      setMessage("Login successful!");
      // console.log(response.data);
      // console.log(response);

      localStorage.setItem("refreshToken", response.data.refreshToken);
      window.location.href = "/"; // Redirect to dashboard
    } catch (error) {
      setMessage("Login failed: " + (error.response?.data?.message || error.message));
    }
  };

  return (
    // <div>
    //   <h2>Login</h2>
    //   <form onSubmit={handleLogin}>
    //     <input
    //       type="email"
    //       placeholder="Email"
    //       value={email}
    //       onChange={e => setEmail(e.target.value)}
    //       required
    //     />
    //     <input
    //       type="password"
    //       placeholder="Password"
    //       value={password}
    //       onChange={e => setPassword(e.target.value)}
    //       required
    //     />
    //     <button type="submit">Login</button>
    //   </form>
    //   {message && <p>{message}</p>}
    // </div>

    <div className="container-fluid">
      <div className="row min-vh-100">
        {/* Left Image Side */}
        <div className="col-lg-6 d-none d-lg-block auth-left">

        </div>

        {/* Right Form Side */}
        <div className="col-lg-6 d-flex align-items-center justify-content-center p-4 position-relative">
          {/* Back Button */}
          <button
            className="back-button"
            style={{ color: "#54B22C", background: "none", border: "none", cursor: "pointer" }}
            onClick={() => navigate(-1)}
          >
            <i className="bi bi-arrow-left"></i> Back
          </button>

          <div className="w-100 position-relative" style={{ maxWidth: '400px' }}>
            {/* Loading Overlay and Loader */}
            <div className="loading-overlay" id="loading-overlay"></div>
            <div id="wave">
              <span className="dot"></span>
              <span className="dot"></span>
              <span className="dot"></span>
            </div>

            <h2 className="fw-bold text-center mb-2" style={{ color: '#54B22C' }}>Welcome To <span style={{ color: '#FFBE00' }}>ShopIchi</span></h2>
            <p className="text-center mb-4">Sign up to continue</p>



            {/* Login Form */}
            <form
              onSubmit={handleLogin}
              className="needs-validation"
              noValidate
              id="login-form"
            >

              <div className="mb-3 position-relative">
                <input
                  type="email"
                  style={{ borderRadius: '10px', border: '1px solid #54b22c66' }}
                  className="form-control "
                  name="email"
                  value={email}
                  placeholder="Email"
                  onChange={e => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="mb-3 position-relative">
                <input
                  type="password"
                  style={{ borderRadius: '10px', border: '1px solid #54b22c66' }}
                  className="form-control "
                  name="password"
                  placeholder="Password"
                  onChange={e => setPassword(e.target.value)}
                  required
                />
              </div>
                            


              <button
                type="submit"
                className="btn w-100"
                style={{ borderRadius: '10px', backgroundColor: '#54B22C', color: '#fff' }}
              >
                Register
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;