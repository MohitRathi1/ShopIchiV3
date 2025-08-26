import React from "react";
import "../assets/css/TopBar.css"; // custom styles
import logo from "../assets/img/logo2.png"; // logo image
const TopBar = () => {
    async function handleIsLogin(){
       try{
        const token =await window.authManager.getAccessToken();
        if (!token) {
            throw new Error('Could not retrieve access token.');
        }
        if(token){
            // User is logged in
            console.log("User is logged in");
        } else {
            console.log("User is not logged in");
        }
       }catch(error){
        console.error("Error occurred while checking login status", error);
       }
    }
  return (
    <div>
      {/* Top Info Bar */}
      <div className="top-info-bar d-flex justify-content-between align-items-center px-4">
        <span >Delivery in 10 minutes</span>
        <div className="d-flex gap-4">
          <span>📍 Deliver to <b>411017</b></span>
          <span>🚚 Track your order</span>
          <span>⚡ All Offers</span>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="main-navbar d-flex align-items-center px-4 py-2">
        {/* Logo */}
        <div className="logo ">
          <img src={logo} alt="ShopIchi" className="logo-img" />
        </div>

        {/* Search */}
        <div className="search-bar flex-grow-1 mx-4 "> 
          <input
            type="text"
            className="form-control"
            placeholder="🔍 Search essentials, groceries and more..."
          />
        </div>

        {/* Login + Cart */}
        <div className="d-flex align-items-center gap-4">
          <span onClick={handleIsLogin}>👤 Login</span>
          <span>🛒 Cart</span>
        </div>
      </nav>

      {/* Category Bar */}
      <div className="category-bar d-flex justify-content-center gap-4 py-2">
        <span>Fruits & Vegetables </span>
        <span>Dairy & Breakfasts </span>
        <span>Egg, Meat & Fish </span>
        <span>Bath & Body </span>
        <span>Cold Drinks & Juices </span>
        <span>Snacks & Munchies </span>
        <span>Icy Delights </span>
        <span>Icy Delights </span>
      </div>
    </div>
  );
};

export default TopBar;
