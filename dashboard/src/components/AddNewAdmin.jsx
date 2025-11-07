import React, { useContext, useState } from 'react'
import { Context } from '../main';
import { Navigate, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import axios from 'axios';

const AddNewAdmin = () => {

  const { isAuthenticated } = useContext(Context);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [nic, setNic] = useState("");
  const [dob, setDob] = useState("");
  const [gender, setGender] = useState("");
  const [password, setPassword] = useState("");

  const navigateTo = useNavigate();


  const handleAddNewAdmin = async (e) => {
    e.preventDefault(); 
    try {
      const res = await axios.post(
        "http://localhost:4000/api/v1/user/admin/addnew",
        {
          firstName,
          lastName,
          email,
          phoneNumber,
          nic,
          dob,
          gender,
          password,
        },
        {
          withCredentials: true,
          headers: {
           "Content-Type": "application/json"
          },
        }
      )
      toast.success(res.data.message);
       navigateTo("/");     //used inside handlers and  comes under react hook concepts
    } catch (error) {
      console.log(error)
      toast.error(error?.response?.data?.message);
    }
  };

  if(!isAuthenticated){
    return <Navigate to={"/login"}/>   //comes under jsx 
  }



  return (
   <>
    <section className='page'>
    <section className="container form-component add-admin-form">
      <img  style={{marginTop:"-70px",marginBottom:"20px"}}        src="/logo.png" alt="/logo" className='logo' />
      <h1 className='form-title'>ADD NEW ADMIN SECTION</h1>
      
      <form onSubmit={handleAddNewAdmin}>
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
       
      <div style={{ justifyContent: "center" }}>
        <button type="submit" style={{cursor:"pointer",marginTop:"18px"}}>ADD NEW ADMIN</button>
      </div>
      </form>
    </section>
    </section>
   </>
  )
}

export default AddNewAdmin