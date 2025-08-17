import React from 'react'
import { BrowserRouter as Router,Routes,Route } from 'react-router-dom'
import Navbar from './Components/Navbar'
import Home from './Components/Home'
import AddEmployees from './Components/AddEmployees'
import EmployeeList from './Components/EmployeeList'
import UpdateEmployee from './Components/UpdateEmployee'
import SingleEmployee from './Components/SingleEmployee'

const App = () => {
  return (
    <div>
      <Router>
        <Navbar/>
        <Routes>
          <Route path = '/' element = {<Home/>}/>
          <Route path='AddEmployees' element = {<AddEmployees/>}/>
          <Route path='EmployeeList' element = {<EmployeeList/>}/>
          <Route path='/emp/:id' element = {<SingleEmployee/>}/>
          <Route path='/update' element = {<UpdateEmployee/>}/>
        </Routes>
      </Router>
    </div>
  )
}

export default App
