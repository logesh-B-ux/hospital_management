import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="whole">
      <Link to="/"className="nav">Home</Link>
      <Link to="/Patients" className="nav">Patients Details</Link>
      <Link to="/Addpatients" className="nav">Add Patients</Link>
      <Link to="/Appointment" className="nav">Add Appointment</Link>
       <Link to="/Doctor" className="nav">Doctors Details</Link>
    </nav>
  );
}


export default Navbar;