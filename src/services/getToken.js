import axios from "axios";

async function getAccessToken() {
  try {
    const refreshToken = localStorage.getItem("refreshToken");

    if (!refreshToken) {
      console.warn("No refresh token found in localStorage.");
      return null;
    }

    const response = await axios.post("http://localhost:8450/user/refreshToken", {
      refreshToken: refreshToken,
    });

    if (response.status === 200 && response.data) {
      const { NewAccessToken, NewRefreshToken } = response.data;

      if (NewRefreshToken) {
        localStorage.setItem("refreshToken", NewRefreshToken);
      }

      return NewAccessToken;
    } else {
      console.warn("Unexpected response while refreshing token", response.data);
      return null;
    }
  } catch (error) {
    console.error("Error occurred while refreshing token", error);
    return null;
  }
}

export default getAccessToken;
