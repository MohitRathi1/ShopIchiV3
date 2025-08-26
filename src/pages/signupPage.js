import axios from "axios";
import React from "react";
import "../assets/css/signup.css";
import { useNavigate } from "react-router-dom";

const RegisterPage = () => {
    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();

        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData.entries());
    
        const userData = {
            name: data.name,       // now works ✅
            email: data.email,
            password: data.password,
            age: data.age
        };

        // console.log("User data to be sent:", userData);

        try {
            const response = await axios.post("http://localhost:8450/user/signup", userData, {
                headers: {
                    "Content-Type": "application/json"
                }
            });
            if (response.status === 201 || response.status === 200) {
                console.log("User registered successfully:", response.data);
                //redirect to login or home page

                window.location.href = "/verifyOTP";
            }else{
                console.log("Error registering user:", response.data);
            }
        } catch (error) {
            console.error("Error registering user:", error.response?.data || error.message);
        }
    };

    return (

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
              onSubmit={handleRegister}
              className="needs-validation"
              noValidate
              id="login-form"
            >
                <div className="mb-3">
                <input
                  type="text"
                  style={{ borderRadius: '5px', border: '1px solid #54b22c66' }}
                  className="form-control"
                  name="name"
                  placeholder="User name"
                  required
                />
              
              </div>
                
              <div className="mb-3">
                <input
                  type="email"
                  style={{ borderRadius: '10px', border: '1px solid #54b22c66'}}
                  className="form-control"
                  name="email"
                  placeholder="Email"
                  required
                />
              
              </div>

              <div className="mb-3">
                <input
                  type="number"
                  style={{ borderRadius: '10px' , border: '1px solid #54b22c66' }}
                  className="form-control"
                  name="age"
                  placeholder="Age"
                  required
                />
              
              </div>

              <div className="mb-3 position-relative">
                <input
                  type="password"
                  style={{ borderRadius: '10px', border: '1px solid #54b22c66'}}
                  className="form-control "
                  name="password"
                  placeholder="Password"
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

export default RegisterPage;
