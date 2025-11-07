import React, { useContext, useState } from "react";
import { Context } from "../main";
import { useNavigate, Navigate, Link } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

// firstName,
// lastName,
// email,
// phoneNumber,
// nic,
// dob,
// gender,
// password,
// role,
const Register = () => {
  const { isAuthenticated, setIsAuthenticated } = useContext(Context);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [nic, setNic] = useState("");
  const [dob, setDob] = useState("");
  const [gender, setGender] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault(); 
    try {
      const res = await axios.post(
        "http://localhost:4000/api/v1/user/patient/register",
        {
          firstName,
          lastName,
          email,
          phoneNumber,
          nic,
          dob,
          gender,
          password,
          role :"Patient",
        },
        {
          withCredentials: true,
          headers: {
           "Content-Type": "application/json"
          },
        }
      );
      toast.success(res.data.message);
      setIsAuthenticated(true);
       navigate("/");
    } catch (error) {
      toast.error(error.response.data.message);
    }
  };

  if(isAuthenticated){
    return <Navigate to={"/"}/>
  }





  return (
    <div className="container form-component register-form">
      <h2 style={{
          marginLeft:"26rem"
        }} >Sign Up</h2>
      <p style={{
          marginLeft:"23rem",
          marginBottom:"2rem"
          
        }}>Please Sign Up to Continue</p>
      
      <form onSubmit={handleRegister}>
        <div>
          <input
            type="text"
            placeholder="Enter First Name"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
          />
          <input
            type="text"
            placeholder="Enter Last Name"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
          />
        </div>

        <div>
          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="number"
            placeholder="Enter Phone Number"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
          />
        </div>

        <div>
          <input
            type="number"
            placeholder="Enter NIC Number"
            value={nic}
            onChange={(e) => setNic(e.target.value)}
          />
          <input
            type="date"
            placeholder="Enter Date of Birth"
            value={dob}
            onChange={(e) => setDob(e.target.value)}
          />
        </div>

        <div>
          <select
            type="text"
            placeholder="Enter Gender"
            value={gender}
            onChange={(e) => setGender(e.target.value)}
          >
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>
          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <div
        style={{
          gap: "10px",
          justifyContent: "flex-end",
          flexDirection: "row",
        }}
      >
        <p style={{ marginBottom: 0 ,marginRight:"20rem"}}>
          Already Registered?
          <Link 
            to={"/login"}
            style={{ textDecoration: "none", alignItems: "center", marginLeft:"10px" }}
          >
            Login Now
          </Link>
        </p>
      </div>
      <div style={{ justifyContent: "center" }}>
        <button type="submit" style={{cursor:"pointer"}}>Register</button>
      </div>
      </form>
    </div>
  );
};

export default Register;
