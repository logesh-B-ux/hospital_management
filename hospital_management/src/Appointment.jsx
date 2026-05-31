import React, { useEffect, useState } from "react";
import axios from "axios";

const API = "http://127.0.0.1:5000";

function Appointment() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    doctor: "",
    appointment_datetime: "",
  });

  const [appointments, setAppointments] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [searchPhone, setSearchPhone] = useState("");

  const doctors = [
    "Dr Harish",
    "Dr Saravanan",
    "Dr Kumar",
    "Dr Priya",
    "Dr Arjun",
  ];

  // Load all appointments
  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = () => {
    axios.get(`${API}/appointments`)
      .then((res) => {
        setAppointments(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (new Date(form.appointment_datetime) <= new Date()) {
      alert("Please select future date & time");
      return;
    }

    if (editingId) {
      axios.put(`${API}/update/${editingId}`, form)
        .then(() => {
          setEditingId(null);
          resetForm();
          fetchAppointments();
        })
        .catch((err) => console.log(err));
    } else {
      axios.post(`${API}/add-appointment`, form)
        .then(() => {
          resetForm();
          fetchAppointments();
        })
        .catch((err) => console.log(err));
    }
  };

  const handleDelete = (id) => {
    console.log("deleting id:",id);
    axios.delete(`${API}/deleteappoint/${id}`)
      .then(() => {
        fetchAppointments();
      })
      .catch((err) => console.log(err));
  };

  const handleEdit = (appt) => {

  const dateObj = new Date(appt.appointment_datetime);

  const year = dateObj.getFullYear();
  const month = String(dateObj.getMonth() + 1).padStart(2, "0");
  const day = String(dateObj.getDate()).padStart(2, "0");
  const hours = String(dateObj.getHours()).padStart(2, "0");
  const minutes = String(dateObj.getMinutes()).padStart(2, "0");

  const formattedDate = `${year}-${month}-${day}T${hours}:${minutes}`;

  setForm({
    name: appt.name,
    phone: appt.phone,
    doctor: appt.doctor,
    appointment_datetime: formattedDate,
  });

  setEditingId(appt.id);

};

  const handleSearch = () => {
    if (!searchPhone) {
      fetchAppointments();
      return;
    }

    axios.get(`${API}/searchphone/${searchPhone}`)
      .then((res) => {
        setAppointments(res.data);
      })
      .catch((err) => console.log(err));
  };

  const resetForm = () => {
    setForm({
      name: "",
      phone: "",
      doctor: "",
      appointment_datetime: "",
    });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Add Appointment</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Patient Name"
          value={form.name}
          onChange={handleChange}
          className="nameapp"
          required
        />

        <input
          type="text"
          name="phone"
          placeholder="Phone Number"
          value={form.phone}
          onChange={handleChange}
          className="nameapp"
          required
        />

        <select
          name="doctor"
          value={form.doctor}
          onChange={handleChange}
          required
           className="nameapp"
        >
          <option value="">Select Doctor</option>
          {doctors.map((doc, index) => (
            <option key={index} value={doc}>
              {doc}
            </option>
          ))}
        </select>

        <input
          type="datetime-local"
          name="appointment_datetime"
          value={form.appointment_datetime}
          onChange={handleChange}
          className="nameapp"
          required
        />

        <button type="submit" className="upadd">
          {editingId ? "Update" : "Add"}
        </button>
      </form>

      <h3>Search by Phone</h3>
      <input
        type="text"
        placeholder="Enter phone number"
        value={searchPhone}
        onChange={(e) => setSearchPhone(e.target.value)}
        className="nameapp"
      />
      <button onClick={handleSearch} className="upadd">Search</button>

      <h2>Appointments List</h2>

      <table border="1" cellPadding="10">
        <thead className="apptable">
          <tr>
            <th>Name</th>
            <th>Phone</th>
            <th>Doctor</th>
            <th>Date & Time</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {appointments.map((appt) => (
            <tr key={appt.id}>
              <td>{appt.name}</td>
              <td>{appt.phone}</td>
              <td>{appt.doctor}</td>
              <td>
                {new Date(appt.appointment_datetime).toLocaleString()}
              </td>
              <td>
                <button onClick={() => handleEdit(appt)} className="upadd">Edit</button>
                <button
                  className="upadd"
                  onClick={() => handleDelete(appt.id)}
                  style={{ background: "red", color: "white" }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Appointment;