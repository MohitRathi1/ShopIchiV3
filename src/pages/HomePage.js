import React, { useEffect, useState } from 'react';
import getAccessToken from '../services/getToken'; // adjust path

const HomePage = () => {
  const [loginStatus, setLoginStatus] = useState('Checking login status...');

  useEffect(() => {
    async function checkLogin() {
      try {
        const accessToken = await getAccessToken();

        if (accessToken) {

        try{
          console.log("User is logged in",accessToken);
          setLoginStatus("Welcome,");
        }catch(error){
          console.error("Error occurred while logging in", error);
        }
        } else {
          console.log("User is not logged in");
          setLoginStatus("User is not logged in");
        }
      } catch (error) {
        console.error("Error occurred while checking login status", error);
        setLoginStatus("Error checking login status");
      }
    }

    checkLogin();
  }, []);

  return (
    <div>
      <p>Welcome to the Home Page</p>
      <p>{loginStatus}</p>
    </div>
  );
};

export default HomePage;
