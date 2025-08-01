import React, { useEffect } from 'react'
import { getAuthToken } from '../helpers/localstorage'
import { Navigate, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

const WithAuth = ({children}) => {

       
        // const navigate=useNavigate()

        // useEffect(() => {

        //      const token=getAuthToken();
        //    if(!token){
        //     navigate('/login')

        //    }
        
         
        // }, [])
        const token=getAuthToken();
        if(!token){
            return <Navigate to='/login' replace></Navigate>
        }
        



  return <div>
    <div className="top">
       <Navbar/>
    </div>
    <div className="bottom">
      {children}
    </div>
  </div>
}

export default WithAuth