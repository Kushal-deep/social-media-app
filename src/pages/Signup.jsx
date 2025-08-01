import axios from 'axios'
import React, { useState } from 'react'
import { toast } from 'react-toastify'
import { userSignup } from '../services/auth'
import { saveToLocalStorage } from '../helpers/localstorage'
import { UseAuth } from '../components/context/AuthContext'
import { FaEye, FaEyeSlash } from 'react-icons/fa';

const Signup = () => {



const initialValues={
     name:"",
        email:"",
        password:""
}

const [showpassword,setShowpassword]=useState(false)

   const togglePasswordVisibility = () => {
  setShowpassword(prev => !prev);
};
    const [signup,setSignup]=useState(initialValues)
 

    const {user,setUser}=UseAuth()

    const handleChange = (e) =>{
        const{name,value}=e.target
        setSignup((prev)=>{
            return{
                ...prev,
                [name]:value
            }
        })

    }
    
    const handlesubmit = async (e)=>{
        e.preventDefault()
        if(!signup.name || !signup.email || !signup.password){
            toast.error("please enter all required fields!")
            return;
        }
        console.log(signup)


        try {
            const response=await userSignup(signup)
            console.log("response",response);
            
            if(!response?.data?.success){
                toast.error(response?.data?.data?.message)
                return;
            }
            toast.success(response?.data?.message)
            setSignup(initialValues)
                setUser({
                name:response?.data?.data?.name,
                email:response?.data?.data?.email
              })


            saveToLocalStorage(response?.data?.token)

            
        } catch (error) {
            console.error("error",error)
            toast.error("Something went wrong!!")
            
        }



    }


  return (
 


    <div className="h-screen w-full flex items-center justify-center bg-[#321b15]">
   <div className="w-full max-w-md bg-[#ECE5D8] p-8 sm:p-10 mx-4 rounded-xl shadow-md">
    <h2 className="text-xl sm:text-2xl font-semibold text-center mb-6">Signup Form</h2>

    <form className="flex flex-col gap-4" onSubmit={handlesubmit}>
      <div className="flex flex-col">
        <label htmlFor="name" className="mb-1 text-sm font-medium text-gray-700">
          Name
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={signup.name}
          onChange={handleChange}
          placeholder="Enter your name"
          className="px-3 py-2 border rounded-md outline-none focus:ring-2 focus:ring-[#321b15]"
        />
      </div>

      <div className="flex flex-col">
        <label htmlFor="email" className="mb-1 text-sm font-medium text-gray-700">
          Email
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={signup.email}
          onChange={handleChange}
          placeholder="Enter your email"
          className="px-3 py-2 border rounded-md outline-none focus:ring-2 focus:ring-[#321b15]"
        />
      </div>

      <div className="flex flex-col">
        <label htmlFor="password" className="mb-1 text-sm font-medium text-gray-700">
          Password
        </label>

           <div className="relative w-full min-w-0">
                   <input
                  type={showpassword ? 'text' : 'password'}
                   name="password"
                   id="password"
                   value={signup.password}
                   onChange={handleChange}
                   placeholder="Enter your password"
                   className="border px-3 py-2 pr-10 w-full rounded  outline-none focus:ring-2 focus:ring-[#321b15]"
                   
                 />
                <button 
             type="button"
              onClick={togglePasswordVisibility}
             className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-600 focus:outline-none"
           >
             {showpassword ? <FaEyeSlash /> : <FaEye />}
           </button>
               </div>



   
       
      </div>
      {/* <span className='text-blue-700'>Already a User?<a href='/login'>Login</a></span> */}
      <div className="text-sm text-blue-700">
   Already a User? <a className="underline" href="/login">Login</a>
 </div>

      <button
        type="submit"
        className="bg-[#321b15] hover:bg-[#392e2b] cursor-pointer text-white py-2 rounded-md w-full transition duration-200"
      >
        Signup
      </button>
    </form>
  </div>
</div>

  )
}

export default Signup;



