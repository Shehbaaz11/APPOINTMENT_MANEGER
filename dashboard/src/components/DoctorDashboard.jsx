import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import { Context } from "../main";
import { toast } from "react-toastify";
import { Navigate, useNavigate } from "react-router-dom";

const DoctorDashboard = () => {
  const [appointments, setAppointments] = useState([]);
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [feedbackForm, setFeedbackForm] = useState({
    diagnosis: "",
    prescription: "",
    followUpDate: "",
    remarks: "",
  });
  const navigate = useNavigate();
  const { user, setIsAuthenticated, isAuthenticated, setUserType, setUser } =
    useContext(Context);

  // const fetchDoctor = async () =>{
  //   try {
  //     const response = await axios.get("http://localhost:4000/api/v1/user/doctor/me",{
  //       withCredentials:true,
  //     })
  //     setIsAuthenticated(true);
  //     setUser(response.data.user);
  //     setUserType("Doctor");
  //     console.log("Fetch doctor :-",response)

  //   } catch (error) {
  //     console.error("Error fetching doctor data:", error);
  //     // Only redirect if it's definitely an auth error
  //     if (error.response?.status === 401) {
  //       setIsAuthenticated(false);
  //       setUser({});
  //       setUserType(null);
  //     }
  //   }
  // }

  // if(!isAuthenticated){
  //   console.log("Redirecting to login - not authenticated");
  //   return <Navigate to="/login" replace/>
  // }

  const fetchDoctorAppointments = async () => {
    try {
      const response = await axios.get(
        "http://localhost:4000/api/v1/appointment/doctor/appointments",
        { withCredentials: true }
      );
      setAppointments(response.data.appointments);
    } catch (error) {
      toast.error("Error fetching appointments");
    }
  };

  const handleCompleteAppointment = async (appointmentId) => {
    // Validate required fields
    if (!feedbackForm.diagnosis.trim() || !feedbackForm.prescription.trim()) {
      toast.error("Diagnosis and Prescription are required fields");
      return;
    }

    try {
      // Format the data properly
      const formattedData = {
        diagnosis: feedbackForm.diagnosis.trim(),
        prescription: feedbackForm.prescription.trim(),
        followUpDate: feedbackForm.followUpDate || null,
        remarks: feedbackForm.remarks.trim() || "",
      };

      console.log("Sending formatted data:", formattedData);

      const response = await axios.put(
        `http://localhost:4000/api/v1/appointment/doctor/appointment/${appointmentId}/complete`,
        formattedData,
        {
          withCredentials: true,
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      toast.success(response.data.message);
      setSelectedAppointment(null);
      setFeedbackForm({
        diagnosis: "",
        prescription: "",
        followUpDate: "",
        remarks: "",
      });
      fetchDoctorAppointments();
    } catch (error) {
      console.log("Full error:", error);
      console.log("Error response:", error.response?.data);

      // Show specific error message from backend
      if (error.response?.data?.message) {
        toast.error(error.response.data.message);
      } else {
        toast.error("Error completing appointment");
      }
    }
  };

  const handleInputChange = (e) => {
    setFeedbackForm({
      ...feedbackForm,
      [e.target.name]: e.target.value,
    });
  };

  useEffect(() => {
    // fetchDoctor();
    fetchDoctorAppointments();
  }, []);

  return (
    <div className="page">
      <div className="container">
        <div className="dashboard">
          <h1
            style={{
              color: "#3939d9f2",
              marginBottom: "30px",
              fontSize: "2.3rem",
            }}
          >
            Doctor Dashboard
          </h1>

          {/* Welcome Banner */}
          <div
            className="banner"
            style={{
              background: "#b5b5ff",
              borderRadius: "20px",
              padding: "20px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
              <div style={{ flex: 1 ,marginLeft:"12rem"}}>
                <div style={{ display: "flex", flexDirection: "column",}}>
              {user?.docAvatar?.url && (
  <img
    src={user.docAvatar.url}
    alt="Doctor Avatar"
    style={{
      width: "200px",
      height: "200px",
      borderRadius: "60%",
      objectFit: "cover",
      marginBottom: "10px",
      border: "3px solid #3939d9f2"
    }}
  />
)} </div>
                <h2 style={{ color: "#111", marginBottom: "10px" }}>
                  Welcome, Dr. {user?.firstName} {user?.lastName}
                </h2>
                <p style={{ color: "#333", fontSize: "18px" }}>
                  Department: {user?.doctorDepartment}
                </p>
              </div>
              <div
                style={{
                  background: "#3939d9f2",
                  color: "white",
                  padding: "15px 25px",
                  borderRadius: "10px",
                  marginRight:"10rem"
                }}
              >
                <p style={{ fontSize: "20px", fontWeight: "600" }}>
                  Total Appointments
                </p>
                <h3 style={{ fontSize: "34px", fontWeight: "700" }}>
                  {appointments.length}
                </h3>
              </div>
            </div>
          </div>

          {/* Appointments Table */}
          <div
            className="banner"
            style={{
              background: "#fff",
              borderRadius: "20px",
              padding: "40px",
            }}
          >
            <h3
              style={{ marginBottom: "20px", color: "#111", fontSize: "24px" }}
            >
              My Appointments
            </h3>

            {appointments.length === 0 ? (
              <p
                style={{ textAlign: "center", color: "#666", fontSize: "18px" }}
              >
                No appointments scheduled yet.
              </p>
            ) : (
              <table style={{ width: "100%", color: "#111", fontSize: "18px" }}>
                <thead>
                  <tr>
                    <th style={{ padding: "12px 0", textAlign: "left" }}>
                      Patient
                    </th>
                    <th style={{ padding: "12px 0", textAlign: "left" }}>
                      Date
                    </th>
                    <th style={{ padding: "12px 0", textAlign: "left" }}>
                      Department
                    </th>
                    <th style={{ padding: "12px 0", textAlign: "left" }}>
                      Status
                    </th>
                    <th style={{ padding: "12px 0", textAlign: "center" }}>
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {appointments.map((appointment) => (
                    <tr key={appointment._id}>
                      <td style={{ padding: "12px 0" }}>
                        {appointment.patientId?.firstName}{" "}
                        {appointment.patientId?.lastName}
                      </td>
                      <td style={{ padding: "12px 0" }}>
                        {appointment.appointment_date}
                      </td>
                      <td style={{ padding: "12px 0" }}>
                        {appointment.department}
                      </td>
                      <td style={{ padding: "12px 0" }}>
                        <span
                          className={`value-${appointment.status.toLowerCase()}`}
                        >
                          {appointment.status}
                        </span>
                      </td>
                      <td style={{ padding: "12px 0", textAlign: "center" }}>
                        {appointment.status === "Accepted" ? (
                          <button
                            onClick={() =>
                              setSelectedAppointment(appointment._id)
                            }
                            style={{
                              padding: "8px 16px",
                              backgroundColor: "#16a34a",
                              color: "white",
                              border: "none",
                              borderRadius: "5px",
                              cursor: "pointer",
                              fontSize: "16px",
                            }}
                          >
                           Mark as Completed
                          </button>
                        ) : appointment.status === "Pending" ? (
                          <p
                            style={{
                              padding: "8px 16px",
                              color: "red",
                              borderRadius: "5px",
                              fontSize: "16px",
                            }}
                          >
                            Appointment has not approved yet
                          </p>
                        ) : (
                          " "
                        )}

                        {appointment.status === "Completed" && (
                          <span style={{ color: "#16a34a", fontWeight: "600" }}>
                            Completed
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          {/* Feedback Modal */}
          {selectedAppointment && (
            <div
              style={{
                position: "fixed",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: "rgba(0,0,0,0.5)",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                zIndex: 1000,
              }}
            >
              <div
                style={{
                  background: "white",
                  padding: "40px",
                  borderRadius: "20px",
                  width: "90%",
                  maxWidth: "600px",
                  maxHeight: "90vh",
                  overflowY: "auto",
                }}
              >
                <h3 style={{ color: "#3939d9f2", marginBottom: "20px" }}>
                  Complete Appointment - Provide Feedback
                </h3>

                <form
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "20px",
                  }}
                >
                  <div>
                    <label
                      style={{
                        display: "block",
                        marginBottom: "8px",
                        fontWeight: "600",
                      }}
                    >
                      Diagnosis *
                    </label>
                    <textarea
                      name="diagnosis"
                      value={feedbackForm.diagnosis}
                      onChange={handleInputChange}
                      placeholder="Enter diagnosis..."
                      style={{
                        width: "100%",
                        padding: "12px",
                        border: "1px solid #ccc",
                        borderRadius: "5px",
                        fontSize: "16px",
                        minHeight: "80px",
                      }}
                      required
                    />
                  </div>

                  <div>
                    <label
                      style={{
                        display: "block",
                        marginBottom: "8px",
                        fontWeight: "600",
                      }}
                    >
                      Prescription *
                    </label>
                    <textarea
                      name="prescription"
                      value={feedbackForm.prescription}
                      onChange={handleInputChange}
                      placeholder="Enter prescription details..."
                      style={{
                        width: "100%",
                        padding: "12px",
                        border: "1px solid #ccc",
                        borderRadius: "5px",
                        fontSize: "16px",
                        minHeight: "80px",
                      }}
                      required
                    />
                  </div>

                  <div>
                    <label
                      style={{
                        display: "block",
                        marginBottom: "8px",
                        fontWeight: "600",
                      }}
                    >
                      Follow-up Date
                    </label>
                    <input
                      type="date"
                      name="followUpDate"
                      value={feedbackForm.followUpDate}
                      onChange={handleInputChange}
                      style={{
                        width: "100%",
                        padding: "12px",
                        border: "1px solid #ccc",
                        borderRadius: "5px",
                        fontSize: "16px",
                      }}
                    />
                  </div>

                  <div>
                    <label
                      style={{
                        display: "block",
                        marginBottom: "8px",
                        fontWeight: "600",
                      }}
                    >
                      Remarks
                    </label>
                    <textarea
                      name="remarks"
                      value={feedbackForm.remarks}
                      onChange={handleInputChange}
                      placeholder="Additional remarks..."
                      style={{
                        width: "100%",
                        padding: "12px",
                        border: "1px solid #ccc",
                        borderRadius: "5px",
                        fontSize: "16px",
                        minHeight: "60px",
                      }}
                    />
                  </div>

                  <div
                    style={{
                      display: "flex",
                      gap: "15px",
                      justifyContent: "flex-end",
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedAppointment(null)}
                      style={{
                        padding: "10px 20px",
                        backgroundColor: "#6b7280",
                        color: "white",
                        border: "none",
                        borderRadius: "5px",
                        cursor: "pointer",
                        fontSize: "16px",
                      }}
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        handleCompleteAppointment(selectedAppointment)
                      }
                      style={{
                        padding: "10px 20px",
                        backgroundColor: "#3939d9f2",
                        color: "white",
                        border: "none",
                        borderRadius: "5px",
                        cursor: "pointer",
                        fontSize: "16px",
                      }}
                    >
                      Submit Feedback
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DoctorDashboard;
