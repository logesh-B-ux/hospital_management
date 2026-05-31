import axios from 'axios';
import React, { useState } from 'react'

function Addpatients() {

  const[patients,setPatients]=useState([]);
  const[name,setName]=useState([]);
  const[phone,setPhone]=useState([]);
  const[age,setAge]=useState([]);
  const[gender,setGender]=useState([]);
  const[disease,setDisease]=useState([]);

  function addpatient(){
    const newpatient={
      name:name,
      phone:phone,
      age:age,
      gender:gender,
      disease:disease
    };
    setPatients([...patients,newpatient]);
    

    axios.post(" http://127.0.0.1:5000/Addpatients",newpatient)
    .then(res=>{alert(res.data.message);
      setName("");
      setAge("");
      setPhone("");
      setGender("");
      setDisease("");
    })
    .catch((err)=>console.log("Submission Error:",err));
  }

  

  return (
    <div>
      <div className='addpat'>
        <h1>Add Patients</h1>
        <label>Patient Name</label>
        <input type="text" placeholder='Eg Logesh.B' value={patients.name} onChange={(e)=>setName(e.target.value)} className='patinput' />
        <br />
        <label>Patient Age</label>
        <input type="text" placeholder='Eg 24' value={patients.age} onChange={(e)=>setAge(e.target.value)} className='patinput' />
        <br />
        <label>Phone Number</label>
        <input type="tel" placeholder='Eg 7418146042' value={patients.phone} onChange={(e)=>setPhone(e.target.value)} className='patinput' />
        <br />
        <label>Gender</label>
        <input type="text" placeholder='gender' value={patients.gender} onChange={(e)=>setGender(e.target.value)} className='patinput'/>
        <br />
        <label>Disease</label>
        <input type="text" placeholder='Eg fever' value={patients.disease} onChange={(e)=>setDisease(e.target.value)} className='patinput'/>
        <button onClick={addpatient} className='patbutton'>Add Patients</button>
      </div>
    </div>
  )
}

export default Addpatients