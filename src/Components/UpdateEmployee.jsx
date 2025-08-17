import {useEffect , useState} from 'react';
import axios from "axios"
import "./Style.css"

const UpdateEmploye = () => {

    let [getEmp , setEmp] = useState({})

    let getEmployee = async() => {
        let {data} = await axios.get(`http://localhost:3000/employees/${localStorage.getItem('eid')}`)
        console.log(data)
        setEmp(data)
    }

    let handleChange = () => {
        let {name , value} = e.target;
        setEmp({...getEmp, [name]: value})
    }
    let updateEmployeeData = async() => {
        let data = await axios.put(`http://localhost:3000/employees/${localStorage.getItem('eid')}`)
    }

    useEffect(() => {
        getEmployee()
    },[])

    let {fname , lname , email , address , pwd , cpwd , pno} = getEmp;

    return (
       <div className='form_container'>
            <form action="" onSubmit={updateEmployeeData}>
                <div>
                    <h1>SignUp Form</h1>
                </div>
                <div>
                    <input type="text" name='fname' value={fname} placeholder='Enter your FirstName' onChange={handleChange}/>
                </div>
                <div>
                    <input type="text" name='lname' value={lname} placeholder='Enter your lastName' onChange={handleChange}/>
                </div>
                <div>
                    <input type="email" name='email' value={email} placeholder='Enter your Email' onChange={handleChange}/>
                </div>
                <div>
                    <input type="tel" name='mobile' value={pno} placeholder='Enter your Number' onChange={handleChange}/>
                </div>
                <div>
                    <input type="password" name='pwd' value={pwd} placeholder='Enter your password' onChange={handleChange}/>
                </div>
                <div>
                    <input type="password" name='cpwd' value={cpwd} placeholder='Confirm your password' onChange={handleChange}/>
                </div>
                <div>
                    <textarea name="address" id="address" value={address} onChange={handleChange} rows={10} cols={30}></textarea>
                </div>
                <div>
                    <button type='submit' className='submit'>Submit</button>
                    <button type='reset' className='reset'>Cancel</button>
                </div>
            </form>
        </div>
    );
}

export default UpdateEmploye;