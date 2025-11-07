import React from "react";
import { Link } from "react-router-dom";
import {FaPhone,FaLocationArrow} from 'react-icons/fa'
import {MdEmail} from 'react-icons/md'

const Footer = () => {
  const hours = [
    {
      id: 1,
      day: "Mon - Fri",
      time: "9:00 AM - 11:00 PM",
    },
    {
      id: 2,
      day: "Sat- Sun",
      time: "10:00 AM - 12:00 PM",
    },
   
  ];

  return (
    <>
      <footer className={"container"}>
        <hr />

        <div className="content">
          <div>
            <img src="/logo.png" alt="logo" className="logo-img" />
          </div>

          <div>
            <h4>Quick Links</h4>
            <ul>
              <Link to={"/"}>Home</Link>
              <Link to={"/appointment"}>Appointment</Link>
              <Link to={"/about"}>About</Link>
            </ul>
          </div>


        
        <div>
          <h4>Timing</h4>
          {hours.map((element) => 

             (
              <ul>
                <li key={element.id}>
                <span >{element.day}</span>
                <span style={{marginTop:"20px"}} >{element.time}</span>
                  </li>
              </ul>
            
            )
          )}
        </div>
        <div>
          <h4>Contact</h4>

          <div>
            <FaPhone/>
            <span>999-999-999</span>
          </div>

          <div>
            <MdEmail/>
            <span>zeecare@gmail.com</span>
          </div>

          <div>
            <FaLocationArrow/>
            <span>Mumbai,India</span>
          </div>

        </div>

        </div>
      </footer>
    </>
  );
};

export default Footer;
