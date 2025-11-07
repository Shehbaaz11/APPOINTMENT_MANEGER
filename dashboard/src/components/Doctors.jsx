import React, { useContext, useEffect, useState } from 'react'
import { Context } from "../main";
import axios from 'axios';
import { toast } from 'react-toastify';
import { Navigate } from 'react-router-dom';
const Doctors = () => {
 
const {isAuthenticated} = useContext(Context)
const [doctors,setdoctors] = useState([]);

useEffect(()=>{
  const fetch = async()=>{
    try {
      const {data} = await axios.get("http://localhost:4000/api/v1/user/doctors",
        {withCredentials:true}
       );
       setdoctors(data.doctors);
    } catch (error) {
       toast.error(error.response.data.message);
    }
  }
  fetch();
},[])
   
if(!isAuthenticated){
 return <Navigate to={"/login"} />
}

  return (
    <section className='page doctors'>
      <h1>DOCTORS</h1>
    <div className='banner'>
      {doctors && doctors.length>0 ? (
        doctors.map((doc)=>{
          return(
         <div className="card">
          <img    src={doc.docAvatar?.url || "/docHolder.jpg"}alt="doctor avatar" />
          <h4>{`${doc.firstName} ${doc.lastName}`}</h4>
          <div className='details'>
            <p>
              Email: <span>{doc.email}</span>
            </p>
            <p>
              Contact: <span>{doc.phoneNumber}</span>
            </p>
            <p>
              DOB: <span>{doc.dob.slice(0,10)}</span>
            </p>
            <p>
              Department: <span>{doc.doctorDepartment}</span>
            </p>
            <p>
              Gender: <span>{doc.gender}</span>
            </p>
          </div>
         </div>
          )
        })
      ) :(
         <h1>No Registered Doctors Founds</h1>
      )}
    </div>
    </section>

  )
}

export default Doctors