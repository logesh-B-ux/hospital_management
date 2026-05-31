import axios from 'axios';
import React, { useEffect, useState } from 'react'

function Patients() {

  const[patientslist,setPatientslist]=useState([]);
  const[search,setSearch]=useState([]);

  useEffect(()=>{
    axios.get("http://127.0.0.1:5000/Patients")
    .then(res=>setPatientslist(res.data))
    .catch(err=>console.log(err));
  },[])

  function searchphone(){
    axios.get(`http://127.0.0.1:5000/search/${search}`)
    .then((res)=>{
      if(res.data.message){
        alert("Patient not found ");
      }
      else{
        setPatientslist([res.data]);
      }
    })
    .catch(err=>console.log(err));
  }

  function deletepat(id){
    axios.delete(`http://127.0.0.1:5000/delete/${id}`)
    .then(res=>{
      if(res.message){
        alert("deleted");
      }
      setPatientslist(patientslist.filter(patientslist=>patientslist.id!=id));
    })
    .catch(err=>console.log(err));
  }


  return (
    <div>
      <h1 className='patdetail'>Patients Details</h1>
      <div>
        <input type="tel" placeholder='Search by phone number' value={search.phone} onChange={(e)=>setSearch(e.target.value)} className='searchbutt' />
        <button onClick={searchphone} className='sphone'>search</button>
        <table border='1'>
          <thead className='pathead'>
            <tr>
              <th>Name</th>
              <th>Phone</th>
              <th>Age</th>
              <th>Gender</th>
              <th>Disease</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {patientslist.map((pat)=>(
              <tr key={pat.id}>
                <td>{pat.name}</td>
                <td>{pat.phone}</td>
                <td>{pat.age}</td>
                <td>{pat.gender}</td>
                <td>{pat.disease}</td>
                <td><button className='editpat'>Edit</button>
                <button onClick={(id)=>(deletepat(pat.id))} className='delpat'>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Patients