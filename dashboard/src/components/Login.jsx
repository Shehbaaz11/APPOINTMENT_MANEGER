import React, { useContext, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { Context } from "../main";
import axios from "axios";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [role, setRole] = useState("Admin"); // Add role state

  const { isAuthenticated, setIsAuthenticated, user, setUser, setUserType } = useContext(Context);

  const navigateTo = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        "http://localhost:4000/api/v1/user/login",
        { email, password, confirmPassword, role },
        {
          withCredentials: true,
          headers: { "Content-Type": "application/json" },
        }

      );
      // console.log("Response after login :-",response);
      toast.success(response.data.message);
      setIsAuthenticated(true);
      setUser(response.data.user);
      setUserType(role);

      // setTimeout(() => {
      //   navigateTo("/");
      // }, 100);
      

      navigateTo("/");
      setEmail("");
      setPassword("");
      setConfirmPassword("");
      
    } catch (error) {
      toast.error(error.response.data.message);
    }
  };

  if (isAuthenticated) {
    return <Navigate to={"/"} />;
  }

  return (
    <>
      <section className="container form-component">
        <img src="/logo.png" alt="logo" className="logo" />
        <h1 className="form-title">WELCOME TO ZEECARE</h1>
        
        {/* Role Selection */}
        <div style={{ marginBottom: "20px", textAlign: "center" }}>
          <button
            type="button"
            onClick={() => setRole("Admin")}
            style={{
              padding: "10px 20px",
              margin: "0 5px",
              backgroundColor: role === "Admin" ? "#3939d9f2" : "#ccc",
              color: role === "Admin" ? "white" : "black",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
              fontSize: "16px"
            }}
          >
            Admin Login
          </button>
          <button
            type="button"
            onClick={() => setRole("Doctor")}
            style={{
              padding: "10px 20px",
              margin: "0 5px",
              backgroundColor: role === "Doctor" ? "#3939d9f2" : "#ccc",
              color: role === "Doctor" ? "white" : "black",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
              fontSize: "16px"
            }}
          >
            Doctor Login
          </button>
        </div>

        <p>
          {role === "Admin" 
            ? "Only Admins Are Allowed To Access These Resources!" 
            : "Doctor Login Portal"
          }
        </p>
        
        <form onSubmit={handleLogin}>
          <input
            type="text"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <input
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
          <div style={{ justifyContent: "center", alignItems: "center" }}>
            <button type="submit">Login as {role}</button>
          </div>
        </form>
      </section>
    </>
  );
};

export default Login;




























// import React, { useContext, useState } from "react";
// import { Navigate, useNavigate } from "react-router-dom";
// import { toast } from "react-toastify";
// import { Context } from "../main";
// import axios from "axios";

// const Login = () => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [confirmPassword, setConfirmPassword] = useState("");

//   const { isAuthenticated, setIsAuthenticated ,userType,user,setUser,setUserType } = useContext(Context);

//   const navigateTo = useNavigate();

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     try {
//       await axios
//         .post(
//           "http://localhost:4000/api/v1/user/login",
//           { email, password, confirmPassword, role: "Admin" },
//           {
//             withCredentials: true,
//             headers: { "Content-Type": "application/json" },
//           }
//         )
//         .then((res) => {
//           toast.success(res.data.message);
//           setIsAuthenticated(true);
//           navigateTo("/");
//           setEmail("");
//           setPassword("");
//           setConfirmPassword("");
//         });
//     } catch (error) {
//       toast.error(error.response.data.message);
//     }
//   };

//   if (isAuthenticated) {
//     return <Navigate to={"/"} />;
//   }

//   return (
//     <>
//       <section className="container form-component">
//         <img src="/logo.png" alt="logo" className="logo" />
//         <h1 className="form-title">WELCOME TO ZEECARE</h1>
//         <p>Only Admins Are Allowed To Access These Resources!</p>
//         <form onSubmit={handleLogin}>
//           <input
//             type="text"
//             placeholder="Email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//           />
//           <input
//             type="password"
//             placeholder="Password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//           />
//           <input
//             type="password"
//             placeholder="Confirm Password"
//             value={confirmPassword}
//             onChange={(e) => setConfirmPassword(e.target.value)}
//           />
//           <div style={{ justifyContent: "center", alignItems: "center" }}>
//             <button type="submit">Login</button>
//           </div>
//         </form>
//       </section>
//     </>
//   );
// };

// export default Login;