import axios from 'axios';
import { useState } from 'react'
import './Style.css'

const AddEmployees = () => {
  let [formData, setFormData] = useState({
    fname: "",
    lname: "",
    email: "",
    mobile: "",
    address: "",
    pwd: "",
    cpwd: ""
  })
  let handleChange = (e) => {
    let { name, value } = e.target;
    setFormData({ ...formData, [name]: value })
  }
  let AddEmployees = async (e) => {
    e.preventDefault();
    let sendData = await axios.post('http://localhost:3000/employees', formData);
    console.log(formData)
    setFormData({
      fname: "",
      lname: "",
      email: "",
      mobile: "",
      address: "",
      pwd: "",
      cpwd: ""
    })
  }

  let { fname, lname, email, mobile, address, pwd, cpwd } = formData

  return (
    <div className='form_container'>
      <form action="" onSubmit={AddEmployees}>
        <div>
          <h1>SignUp Form</h1>
        </div>
        <div>
          <input type="text" name='fname' value={fname} placeholder='Enter Your FirstName' onChange={handleChange} />
        </div>
        <div>
          <input type="text" name='lname' value={lname} placeholder='Enter Your LastName' onChange={handleChange} />
        </div>
        <div>
          <input type="email" name='email' value={email} placeholder='Enter Your Email' onChange={handleChange} />
        </div>
        <div>
          <input type="tel" name='mobile' value={mobile} placeholder='Enter Your MobileNumber' onChange={handleChange} />
        </div>
        <div>
          <textarea name="address" value={address} placeholder='Enter Your Address' id="" rows={8} cols={20}></textarea>
        </div>
        <div>
          <input type="password" name='pwd' value={pwd} placeholder='Enter Your Password' onChange={handleChange} />
        </div>
        <div>
          <input type="password" name='cpwd' value={cpwd} placeholder='Enter Your ConfirmPassword' onChange={handleChange} />
        </div>

        <div>
          <button type='submit'>Submit</button>

          <button type='reset'>Cancel</button>
        </div>

      </form>
    </div>
  )
}

export default AddEmployees
