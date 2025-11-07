import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaHome, FaUserMd, FaSignOutAlt, FaEnvelope, FaUserPlus, FaBars } from "react-icons/fa";
import { MdAddModerator } from "react-icons/md";
import axios from "axios";
import { toast } from "react-toastify";
import { Context } from "../main";

const Sidebar = ({ userType }) => {
  const [show, setShow] = useState(false);
  const navigate = useNavigate();
  const { 
    setIsAuthenticated, 
    setUser,
    setUserType} = useContext(Context)

  const handleLogout = async () => {
    try {
      let endpoint = "";
      
      if (userType === "Admin") {
        endpoint = "http://localhost:4000/api/v1/user/admin/logout";
      } else if (userType === "Doctor") {
        endpoint = "http://localhost:4000/api/v1/user/doctor/logout";
      } else {
        endpoint = "http://localhost:4000/api/v1/user/patient/logout";
      }

      await axios.get(endpoint, { withCredentials: true });
      setIsAuthenticated(false);
      setUser({});
      setUserType(null);
    
      toast.success("Logged out successfully");
      navigate("/login");
    
    } catch (error) {
      toast.error(error.response?.data?.message || "Logout failed");
    }
  };

  return (
    <>
      <div className="wrapper" onClick={() => setShow(!show)}>
        <FaBars className="hamburger" />
      </div>
      <div className={`sidebar ${show ? "show" : ""}`}>
        <div className="links">
          <Link to="/" onClick={() => setShow(false)}>
            <FaHome />
          </Link>
          
          {/* Show admin-only options only for admin */}
          {userType === 'Admin' && (
            <>
              <Link to="/doctor/addnew" onClick={() => setShow(false)}>
                <FaUserPlus />
              </Link>
              <Link to="/admin/addnew" onClick={() => setShow(false)}>
              <MdAddModerator/>
              </Link>
            </>
          )}
          
          {/* Show doctors link for both admin and doctor */}
          {(userType === 'Admin' || userType === 'Doctor') && (
            <Link to="/doctors" onClick={() => setShow(false)}>
              <FaUserMd />
            </Link>
          )}
          
          <Link to="/messages" onClick={() => setShow(false)}>
            <FaEnvelope />
          </Link>
          
          <div onClick={handleLogout} style={{ cursor: "pointer" }}>
            <FaSignOutAlt />
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;














// import React, { useContext, useState } from "react";
// import { TiHome } from "react-icons/ti";
// import { RiLogoutBoxFill } from "react-icons/ri";
// import { AiFillMessage } from "react-icons/ai";
// import { GiHamburgerMenu } from "react-icons/gi";
// import { FaUserDoctor } from "react-icons/fa6";
// import { MdAddModerator } from "react-icons/md";
// import { IoPersonAddSharp } from "react-icons/io5";
// import axios from "axios";
// import { toast } from "react-toastify";
// import { Context } from "../main";
// import { useNavigate } from "react-router-dom";

// const Sidebar = () => {
//   const [show, setShow] = useState(false);

//   const { isAuthenticated, setIsAuthenticated } = useContext(Context);

//   const handleLogout = async () => {
//     await axios
//       .get("http://localhost:4000/api/v1/user/admin/logout", {
//         withCredentials: true,
//       })
//       .then((res) => {
//         toast.success(res.data.message);
//         setIsAuthenticated(false);
//       })
//       .catch((err) => {
//         toast.error(err.response.data.message);
//       });
//   };

//   const navigateTo = useNavigate();

//   const gotoHomePage = () => {
//     navigateTo("/");
//     setShow(!show);
//   };
//   const gotoDoctorsPage = () => {
//     navigateTo("/doctors");
//     setShow(!show);
//   };
//   const gotoMessagesPage = () => {
//     navigateTo("/messages");
//     setShow(!show);
//   };
//   const gotoAddNewDoctor = () => {
//     navigateTo("/doctor/addnew");
//     setShow(!show);
//   };
//   const gotoAddNewAdmin = () => {
//     navigateTo("/admin/addnew");
//     setShow(!show);
//   };

//   return (
//     <>
//       <nav
//         style={!isAuthenticated ? { display: "none" } : { display: "flex" }}
//         className={show ? "show sidebar" : "sidebar"}
//       >
//         <div className="links">
//           <TiHome onClick={gotoHomePage} />
//           <FaUserDoctor onClick={gotoDoctorsPage} />
//           <MdAddModerator onClick={gotoAddNewAdmin} />

          
//           <IoPersonAddSharp onClick={gotoAddNewDoctor} />
//           <AiFillMessage onClick={gotoMessagesPage} />
//           <RiLogoutBoxFill onClick={handleLogout} />
//         </div>
//       </nav>
//       <div
//         className="wrapper"
//         style={!isAuthenticated ? { display: "none" } : { display: "flex" }}
//       >
//         <GiHamburgerMenu className="hamburger" onClick={() => setShow(!show)} />
//       </div>
//     </>
//   );
// };

// export default Sidebar;