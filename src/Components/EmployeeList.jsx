import axios from "axios";
import  { useEffect, useState } from 'react'
import { useNavigate } from "react-router-dom";
import "../App.css"

const EmployeeList = () => {
    let [state, setState] = useState([]);
    let navigate = useNavigate()

    let getEmployees = async () => {
        let { data } = await axios.get('http://localhost:3000/employees')
        console.log(data)
        setState(data)
    }

    useEffect(() => {
        getEmployees()
    }, [])

    let ViewEmployee = (eid) => {
        navigate(`/emp/${eid}`)
    }
    let UpdateEmployee = (eid) => {
        localStorage.setItem('eid', eid)
        navigate("/update")
    }

    let deleteEmployee = async (eid) => {
        await axios.delete(`http://localhost:3000/employees/${eid}`)
        getEmployees()
    }
    return (
        <div className='cards_container'>
            {state.map((ele, index) => {
                return (<div key={index} className='cards'>
                    <h2 style={{ color: "blue" }}>Fname : {ele.fn}</h2>
                    <h3>Email : {ele.email}</h3>
                    <div className='btn_group' >
                        <button className='view_btn' onClick={() => ViewEmployee(ele.id)}>view</button>
                        <button className='update_btn' onClick={() => UpdateEmployee(ele.id)}>update</button>
                        <button className='delete_btn' onClick={() => deleteEmployee(ele.id)}>delete</button>
                    </div>

                </div>)
            })}

        </div>
    )
}

export default EmployeeList

