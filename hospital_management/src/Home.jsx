import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="container">
      <div className="card">
        <h1> Welcome to Hospital Management System</h1>
        <p>Manage Patients, Doctors and Appointments easily and efficiently.</p>
        <button className="hbutton"><Link to='/patients' className="get">Get Started</Link></button>
      </div>
    </div>
  );
}

export default Home;