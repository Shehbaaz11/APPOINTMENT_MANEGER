import React, { useContext, useEffect, useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Dashboard from "./components/Dashboard";
import Login from "./components/Login";
import AddNewDoctor from "./components/AddNewDoctor";
import Messages from "./components/Messages";
import Doctors from "./components/Doctors";
import DoctorDashboard from "./components/DoctorDashboard"; // keep
import { Context } from "./main";
import axios from "axios";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Sidebar from "./components/Sidebar";
import AddNewAdmin from "./components/AddNewAdmin";
import "./App.css";

const App = () => {
  const {
    isAuthenticated,
    setIsAuthenticated,
    user,
    setUser,
    userType,
    setUserType,
  } = useContext(Context);

  // const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        let response;

        // Try each role one by one (Admin → Doctor → Patient)
        try {
          response = await axios.get(
            "http://localhost:4000/api/v1/user/admin/me",
            { withCredentials: true }
          );
          setUserType("Admin");
        } catch (err1) {
          try {
            response = await axios.get(
              "http://localhost:4000/api/v1/user/doctor/me",
              { withCredentials: true }
            );
            setUserType("Doctor");
          } catch (err2) {
            response = await axios.get(
              "http://localhost:4000/api/v1/user/patient/me",
              { withCredentials: true }
            );
            setUserType("Patient");
          }
        }

        // If reached here, user is authenticated
        setIsAuthenticated(true);
        setUser(response.data.user);
      } catch (error) {
        console.log("User not authenticated");
        setIsAuthenticated(false);
        
        setUser({});
        setUserType(null);
      } finally {
        // setLoading(false);
      }
    };

    fetchUser();
  }, []);

  // if (loading) {
  //   return <div>Loading...</div>;
  // }

  return (
    <Router>
      {isAuthenticated && <Sidebar userType={userType} />}

      <Routes>
        {/* Auth Routes */}
        <Route
          path="/login"
          element={!isAuthenticated ? <Login /> : <Navigate to="/" />}
        />

        {/* Protected Routes */}
        {isAuthenticated && (
          <>
            <Route
              path="/"
              element={
                userType === "Doctor" ? (
                  <DoctorDashboard user={user} />
                ) : (
                  <Dashboard user={user} />
                )
              }
            />
            <Route
              path="/doctor/addnew"
              element={
                userType === "Admin" ? <AddNewDoctor /> : <Navigate to="/" />
              }
            />
            <Route
              path="/admin/addnew"
              element={
                userType === "Admin" ? <AddNewAdmin /> : <Navigate to="/" />
              }
            />
            <Route path="/messages" element={<Messages />} />
            <Route path="/doctors" element={<Doctors />} />
          </>
        )}

        {/* Fallback for unauthenticated users */}
        {!isAuthenticated && <Route path="*" element={<Navigate to="/login" />} />}
      </Routes>

      <ToastContainer position="top-center" />
    </Router>
  );
};

export default App;
