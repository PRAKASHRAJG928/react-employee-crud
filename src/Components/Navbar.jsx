import React from 'react'
import './Style.css'

import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav>
        <div className='nav_container'>
            <div>
                <h1>
                    <Link to = "/">Logo</Link>
                </h1>
            </div>
            <div className='nav_list'>
                <ul>
                    <li>
                        <Link to="./AddEmployees">AddEmployees</Link>
                    </li>
                    <li>
                        <Link to="./EmployeeList">EmployeeList</Link>
                    </li>
                </ul>
            </div>
        </div>
    </nav>
  )
}

export default Navbar
