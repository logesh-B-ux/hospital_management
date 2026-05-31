
import Addpatients from './Addpatients'
import './App.css'
import Appointment from './Appointment'
import Home from './Home'
import Patients from './Patients'
import { BrowserRouter, Routes,Route} from 'react-router-dom'
import Navbar from './Navbar/Navbar'
import Doctor from './Doctor'

function App() {

  return (
    <>
      <BrowserRouter>
         <Navbar/>
         <Routes>
            <Route path='/' element={<Home/>}/>
            <Route path='/Patients' element={<Patients/>}/>
            <Route path='/Appointment' element={<Appointment/>}/>
            <Route path='/Addpatients' element={<Addpatients/>}/>
            <Route path='/Doctor' element={<Doctor/>}/>
         </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
