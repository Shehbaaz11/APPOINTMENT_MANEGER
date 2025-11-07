import React, { useContext, useEffect, useState } from "react";
import { Context } from "../main";
import { Navigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { GoCheckCircleFill } from "react-icons/go";
import { AiFillCloseCircle } from "react-icons/ai";

const Dashboard = () => {
  const { isAuthenticated, user } = useContext(Context);
  const [appointments, setAppointments] = useState([]);
  const [doctors, setdoctors] = useState([]);

  useEffect(() => {
    const fetchAppointment = async () => {
      try {
        const { data } = await axios.get(
          "http://localhost:4000/api/v1/appointment/getall/appointment",
          { withCredentials: true }
        );
        setAppointments(data.allAppointment);
      } catch (error) {
        setAppointments([]);
        // Optional: You might not want to show an error if there are just no appointments.
        // toast.error(error.response.data.message);
      }
    };
    fetchAppointment();
  }, []);

  console.log(appointments);

  useEffect(() => {
    const fetchDoctor = async () => {
      const { data } = await axios.get(
        "http://localhost:4000/api/v1/user/doctors",
        {
          withCredentials: true,
        }
      );
      setdoctors(data.doctors);
      console.log("yeh response hai" + data.doctors.length);
    };
    fetchDoctor();
  }, []);

  const handleUpdateStatus = async (appointmentId, status) => {
    try {
      const { data } = await axios.put(
        `http://localhost:4000/api/v1/appointment/update/appointment/${appointmentId}`,
        { status },
        {
          withCredentials: true,
        }
      );
      setAppointments((prevAppointment) =>
        prevAppointment.map((appointment) =>
          appointment._id === appointmentId
            ? { ...appointment, status }
            : appointment
        )
      );
      toast.success(data.message);
    } catch (error) {
      toast.error(error.response.data.message);
    }
  };

  if (!isAuthenticated) {
    return <Navigate to={"/login"} />;
  }

  return (
    <>
      <section className="dashboard page">
        <div className="banner">
          <div className="firstBox">
            <img src="/doc.png" alt="docImg" />
            <div className="content">
              <div>
                <p>Hello ,</p>
                <h5>{user && `${user.firstName} ${user.lastName}`}</h5>
              </div>
              <p>
                Welcome back! Ready to review today’s appointments and
                Overseeing system activities, managing doctor schedules, and
                ensuring the platform runs smoothly for all users.
              </p>
            </div>
          </div>
          <div className="secondBox">
            <p>Total Appointments</p>
            <h3>{appointments && appointments.length}</h3>
          </div>
          <div className="thirdBox">
            <p>Registered Doctors</p>
            <h3>{doctors.length}</h3>
          </div>
        </div>
        <div className="banner">
          <h5>APPOINTMENTS</h5>
          <table>
            <thead>
              <tr>
                <th>Patient</th>
                <th>Date</th>
                <th>Doctor</th>
                <th>Department</th>
                <th>Status</th>
                <th >Visited Before</th>
              </tr>
            </thead>
            <tbody>
              {appointments && appointments.length > 0 ? (
                appointments.map((appointment) => (
                  <tr key={appointment._id}>
                    <td>{`${appointment.firstName} ${appointment.lastName}`}</td>
                    <td>{appointment.appointment_date.substring(0, 16)}</td>
                    <td>{`${appointment.doctor.firstName} ${appointment.doctor.lastName}`}</td>
                    <td>{appointment.department}</td>
                    <td>
                      {appointment.status == "Completed" ? (
                        <p style={{ color: "green" }}>Completed</p>
                      ) : (
                        <select
                          name=""
                          id=""
                          value={appointment.status}
                          onChange={(e) =>
                            handleUpdateStatus(appointment._id, e.target.value)
                          }
                          className={
                            appointment.status === "Pending"
                              ? "value-pending"
                              : appointment.status === "Accepted"
                              ? "value-accepted"
                              : appointment.status === "Completed"
                              ? "value-Completed"
                              : "value-rejected"
                          }
                        >
                          {/* {appointment.status == "Completed" ? (
                            <option
                              className="value-Completed"
                              value="Completed"
                            >
                              Completed
                            </option>
                          ) : ( */}
                            <>
                              <option className="value-pending" value="Pending">
                                Pending
                              </option>
                              <option
                                className="value-rejected"
                                value="Rejected"
                              >
                                Rejected
                              </option>
                              <option
                                className="value-accepted"
                                value="Accepted"
                              >
                                Accepted
                              </option>
                            </>
                          {/* )} */}
                          {/* 
                        {appointment.status == "Completed" && (
                          <option className="value-Completed" value="Completed">
                            Completed
                          </option>
                        )} */}
                        </select>
                      )}
                    </td>
                    <td>
                      {appointment.hasVisited === true ? (
                        <GoCheckCircleFill className="green" />
                      ) : (
                        <AiFillCloseCircle className="red" style={{marginLeft:"3rem"}} />
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="no-appointments">
                    No Appointments Found!
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
};

export default Dashboard;
