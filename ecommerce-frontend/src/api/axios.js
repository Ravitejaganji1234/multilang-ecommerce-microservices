// import axios from "axios";
// import { jwtDecode } from "jwt-decode";

// const instance = axios.create({
//   baseURL: "http://localhost:8085/api",
// });

// instance.interceptors.request.use((config) => {
//   const token = localStorage.getItem("token");

//   if (token) {
//     config.headers.Authorization = `Bearer ${token}`;

//     const decoded = jwtDecode(token);
//     config.headers["X-User-Id"] = decoded.user_id;
//   }

//   return config;
// });

// export default instance;

import axios from "axios";
import { jwtDecode } from "jwt-decode";

const instance = axios.create({
  baseURL: "http://localhost:8085/api",
});

instance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      try {
        const decoded = jwtDecode(token);

        config.headers.Authorization = `Bearer ${token}`;
        config.headers["X-User-Id"] = decoded.user_id;
      } catch (err) {
        console.log("Invalid token. Clearing...");
        localStorage.removeItem("token");
      }
    }

    return config;
  },
  (error) => Promise.reject(error)
);

export default instance;
