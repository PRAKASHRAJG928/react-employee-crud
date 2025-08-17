import axios from 'axios';
import {useEffect , useState } from 'react'
import { useParams} from 'react-router-dom';
import './Style.css'

const SingleEmployee = () => {
    let [state, setState] = useState({});

        let {id} = useParams()
        
            

        
        const getEmployee = async ()=>{
            let {data} = await axios.get(`http://localhost:3000/employees/${id}`);
            console.log(data)
            setState(data);
            
        }
      

        useEffect(()=>{
            getEmployee()
        },[])
    
  return (
    <div className='cards_container'>
        <div className='cards'>
            <h2>{state.fname}</h2>
            <h2>{state.lname}</h2>
            <h2>{state.email}</h2>
            <h2>{state.mobile}</h2>
        </div>

    </div>
  )
}

export default SingleEmployee