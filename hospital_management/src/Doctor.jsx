import React, { useEffect, useState } from "react";
import axios from "axios";

function Doctor() {
  const [formData, setFormData] = useState({
    name: "",
    specialization: "",
    experience: "",
    phone: "",
    available: "",
    timing: ""
  });
  const [doctorsList, setDoctorsList] = useState([]);
  const [editId, setEditId] = useState(null);
  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = () => {
    axios.get("http://localhost:3000/doctors")
      .then(res => setDoctorsList(res.data))
      .catch(err => console.log(err));
  };
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };
  const addDoctor = () => {
    axios.post("http://localhost:3000/doctors", formData)
      .then(res => {
        setDoctorsList([...doctorsList, res.data]);
        resetForm();
      });
  };
  const editDoctor = (doc) => {
    setFormData({
      name: doc.name || "",
      specialization: doc.specialization || "",
      experience: doc.experience || "",
      phone: doc.phone || "",
      available: doc.available || "",
      timing: doc.timing || ""
    });

    setEditId(doc.id);
  };
  const updateDoctor = () => {
    axios.put(`http://localhost:3000/doctors/${editId}`, formData)
      .then(res => {

        setDoctorsList(
          doctorsList.map(doc =>
            doc.id === editId ? res.data : doc
          )
        );

        setEditId(null);
        resetForm();
      });
  };
  const deleteDoctor = (id) => {
    axios.delete(`http://localhost:3000/doctors/${id}`)
      .then(() => {
        setDoctorsList(doctorsList.filter(doc => doc.id !== id));
      });
  };
  const resetForm = () => {
    setFormData({
      name: "",
      specialization: "",
      experience: "",
      phone: "",
      available: "",
      timing: ""
    });
  };

  return (
    <div>

      <h2 className="docthead">Doctor Form</h2>
      <input name="name" placeholder="Doctor Name"
        value={formData.name}
        onChange={handleChange} className="doctorform" />

      <input name="specialization" placeholder="Specialization"
        value={formData.specialization}
        onChange={handleChange} className="doctorform"/>

      <input name="experience" placeholder="Experience"
        value={formData.experience}
        onChange={handleChange}className="doctorform" />

      <input name="phone" placeholder="Phone"
        value={formData.phone}
        onChange={handleChange} className="doctorform" />

      <input name="available" placeholder="Available Days"
        value={formData.available}
        onChange={handleChange} className="doctorform"/>

      <input name="timing" placeholder="Timing"
        value={formData.timing}
        onChange={handleChange} className="doctorform"/>

      <br /><br />

      <button onClick={editId ? updateDoctor : addDoctor} className="up">
        {editId ? "Update Doctor" : "Add Doctor"}
      </button>

      <hr />
      <table border="1">
        <thead className="dochead">
          <tr>
            <th>Name</th>
            <th>Specialization</th>
            <th>Experience</th>
            <th>Phone</th>
            <th>Available</th>
            <th>Timing</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {doctorsList.map(doc => (
            <tr key={doc.id}>
              <td>{doc.name}</td>
              <td>{doc.specialization}</td>
              <td>{doc.experience}</td>
              <td>{doc.phone}</td>
              <td>{doc.available}</td>
              <td>{doc.timing}</td>

              <td>
                <button onClick={() => editDoctor(doc)} className="doc">Edit</button>
                <button onClick={() => deleteDoctor(doc.id)} className="doct">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}

export default Doctor;