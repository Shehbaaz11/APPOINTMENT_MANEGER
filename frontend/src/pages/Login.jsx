import React, { useContext, useState } from "react";
import { Context } from "../main";
import { Link, Navigate, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

const Login = () => {
  const { isAuthenticated, setIsAuthenticated } = useContext(Context);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const navigate = useNavigate();
  const handlelogin = async (e) => {
    e.preventDefault();
    try {
      const response = await axios
        .post(
          "http://localhost:4000/api/v1/user/login",
          { email, password, confirmPassword, role: "Patient" },
          {
            withCredentials: true,
            headers: { "Content-Type": "application/json" },
          }
        )
        toast.success(response.data.message);
        setIsAuthenticated(true);
        navigate("/");

    } catch (error) {
      toast.error(error.response.data.message)
    }
  };

  if (isAuthenticated) {
    return <Navigate to={"/"} />;
  }

  return (
    <div className="container form-component login-form">
      <h2>Log In</h2>
      <p>Please Login to Continue</p>
     
      <form onSubmit={handlelogin}>
        <input
          type="text"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter Email"
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter Password"
        />
        <input
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          placeholder="Enter Confirm Password"
        />
        <div
        style={{
          gap: "10px",
          justifyContent: "flex-end",
          flexDirection: "row",
        }}
      >
        <p style={{ marginBottom: 0 }}>
          Not Registered?
          <Link
            to={"/register"}
            style={{ textDecoration: "none", alignItems: "center" ,marginLeft:"10px"}}
          >
            Register Now
          </Link>
        </p>
      </div>
      <div style={{ justifyContent: "center" }}>
        <button type="submit"style={{cursor:"pointer"}} >Login</button>
      </div>
      </form>
      
    </div>
  );
};

export default Login;
