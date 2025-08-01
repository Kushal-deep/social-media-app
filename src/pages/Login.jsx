import React from 'react'
import { userLogin } from '../services/auth'
import { useState } from 'react'
import { toast } from 'react-toastify'
import { saveToLocalStorage } from '../helpers/localstorage'
import { useNavigate } from 'react-router-dom'
import { UseAuth } from '../components/context/AuthContext'
import { FaEye, FaEyeSlash } from 'react-icons/fa';


const Login = () => {
  
  
  const initialValues={
          email:"",
          password:""
  }
      const [Login,setLogin]=useState(initialValues)
      const [isLoading,setIsLoading]=useState(false)
      const [showpassword,setShowpassword]=useState(false)

      const togglePasswordVisibility = () => {
  setShowpassword(prev => !prev);
};

      const {setUser}=UseAuth()

      const navigate=useNavigate();
  
      const handleChange = (e) =>{
          const{name,value}=e.target
          setLogin((prev)=>{
              return{
                  ...prev,
                  [name]:value
              }
          })
  
      }
      
      const handlesubmit = async (e)=>{
          e.preventDefault()
          if(!Login.email || !Login.password){
              toast.error("please enter all required fields!")
              return;
          }
          
  
  
          try {
            setIsLoading(true)
              const response=await userLogin(Login)
              console.log("response",response);
              
              if(!response?.data?.success){
              toast.error(response?.data?.message)
                  return;
              }
              toast.success(response?.data?.message)
              setLogin(initialValues)
              

              saveToLocalStorage(response?.data?.data?.token)
              setIsLoading(false)
              setUser({
                name:response?.data?.data?.name,
                email:response?.data?.data?.email
              })

              navigate('/home')
  
              
          } catch (error) {
              console.error("error",error)
              toast.error("Something went wrong!!")
              
          }
  
  
  
  
  
  
  
  
  
  
      }
  
  
    return (
    
    <div className="min-h-screen w-full flex items-center justify-center px-4 bg-[#321b15]">
  <div className="w-full sm:max-w-md max-w-md bg-[#ECE5D8] p-8 rounded-xl shadow-md">
    <h2 className="text-xl sm:text-2xl font-semibold text-center mb-6">Login Form</h2>

    <form onSubmit={handlesubmit} className="flex flex-col gap-3 sm:gap-4">
      <div className="flex flex-col">
        <label htmlFor="email" className="mb-1 text-sm font-medium text-gray-700">
          Email
        </label>
        <input
          type="email"
          name="email"
          id="email"
          value={Login.email}
          onChange={handleChange}
          placeholder="Enter your email"
          className="px-3 py-2 border rounded-md outline-none focus:ring-2 focus:ring-[#321b15]"
        />
      </div>

      <div className="flex flex-col">
        <label htmlFor="password" className="mb-1 text-sm font-medium text-gray-700">
          Password
        </label>

     




      <div className="relative w-full">
          <input
         type={showpassword ? 'text' : 'password'}
          name="password"
          id="password"
          value={Login.password}
          onChange={handleChange}
          placeholder="Enter your password"
          className="border px-3 py-2 pr-10 w-full rounded  outline-none focus:ring-2 focus:ring-[#321b15]"
          
        />
       <button 
    type="button"
     onClick={togglePasswordVisibility}
    className="absolute px-2 py-1 right-3 top-1/2 transform -translate-y-1/2 text-gray-600 focus:outline-none"
  >
    {showpassword ? <FaEyeSlash /> : <FaEye />}
  </button>
      </div>



      </div>
      <div className="text-sm sm:text-base text-blue-700 mt-2 text-center">
  Here for the First Time? <a href="/signup" className="underline">Sign Up</a>
</div>


      {/* <span className='text-blue-700'>Here for the First Time?<a href="/signup" alt='/'> SignUp</a></span> */}

      <button
        type="submit"
        disabled={isLoading}
        className="bg-[#321b15] hover:bg-[#392e2b] w-full text-sm sm:text-base text-white py-2 rounded-md transition duration-200"
      >
        {isLoading ? 'Submitting...' : 'Login'}
        
      </button>
      
    </form>
    
  </div>
</div>

    )
  }

export default Login;