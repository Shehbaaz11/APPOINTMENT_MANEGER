import React, { useState } from "react";
import axios from 'axios'
import {toast} from 'react-toastify'

const MessageForm = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [message, setMessage] = useState("");
  const handleMessage = async (e) => {
    e.preventDefault();
    try {
  const res=await axios.post("http://localhost:4000/api/v1/message/send",{firstName,lastName,email,phoneNumber,message},{  //axios.post(...) is asynchronous → it doesn’t return the data immediately. Instead, it returns a Promise (a placeholder for the result that will arrive later).
        withCredentials:true,
        headers:{"Content-Type":"application/json"},
      });

      toast.success(res.data.message);
      setFirstName("");
      setLastName("");
      setEmail("");
      setPhoneNumber("");
      setMessage("");
    } catch (error) {
      if (error.response && error.response.data) {
        toast.error(error.response.data.message);
      } else {
        toast.error("Something went wrong: " + error.message);
      }
    }
  };

  return (
    <div className="container form-component message-form">
      <h2>Send US a Message</h2>
      <form onSubmit={handleMessage}>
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
            type="text"
            placeholder="Enter Phone Number"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
          />
        </div>
        <textarea
          name=""
          id=""
          placeholder="Enter a Message"
          rows={7}
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
          }}
        ></textarea>
        <div style={{ justifyContent: "center" }}>
          <button type="submit" style={{cursor:"pointer"}}  >Send</button>
        </div>
      </form>
    </div>
  );
};

export default MessageForm;
