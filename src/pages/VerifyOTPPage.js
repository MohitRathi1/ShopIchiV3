import axios from "axios";
import { useState, React } from "react";                         //use state import
import { useNavigate } from "react-router-dom";

const VerifyOTPPage = () => {
    const navigate = useNavigate();

    let [otp, setOtp] = useState(new Array(6).fill(""));

    const handleVerifyOTP = async (otp, e) => {
        otp = otp.toString().replace(/,/g, '');  // Convert array to string and remove commas
        console.log("Verifying OTP:", otp);   // Log the OTP being verified

        e.preventDefault();  // Prevent default form submission
        try {
            const response = await axios.post("http://localhost:8450/user/verifyOTP", { verificationCode: otp });
            if (response.status === 200) {
                alert("OTP verified successfully");
                console.log("OTP verified successfully:", response.data);
                localStorage.setItem("refreshToken", JSON.stringify(response.data.refreshToken));
                // Redirect to the next page or show success message
                window.location.href = "/"
            } else {
                console.log("Error verifying OTP:", response.data);
            }
        } catch (error) {
            console.error("Error verifying OTP:", error.response?.data || error.message);
        }
    }

    return (
        // <div>
        //     <h2>Verify OTP</h2>
        //     <form onSubmit={(e) => handleVerifyOTP(otp, e)}>
        //         <input
        //             type="number"
        //             placeholder="Enter OTP"
        //             value={otp}         //otp is the one-time password entered by the user and stored in the component state
        //             onChange={(e) => setOtp(e.target.value)}    //here 
        //             required
        //         />
        //         <button type="submit">Verify</button>
        //     </form>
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
                        <p className="text-center mb-4">Enter your OTP sent to your Email</p>



                        {/* verifyOTP Form */}
                        <form
                            onSubmit={(e) => handleVerifyOTP(otp, e)}
                            className="needs-validation"
                            noValidate
                            id="login-form"
                        >
                            <div className="mb-3">
                                <input
                                    type="text"
                                    // adding here css to place holder making gap between placeholder string 
                                    style={{ padding: '12px 15px', borderRadius: '10px', border: '1px solid #54b22c66' }}
                                    className="form-control"
                                    name="otp"
                                    placeholder="Enter OTP"
                                    onChange={(e) => setOtp(e.target.value)}    //here 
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

export default VerifyOTPPage;
