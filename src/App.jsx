import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Signup from './pages/Signup'
import { Route, Routes } from 'react-router-dom'
import {ToastContainer} from 'react-toastify'
import Login from './pages/Login'
import Home from './pages/Home'
import WithAuth from './hoc/WithAuth'
import CreatePost from './pages/CreatePost'
import UserProfile from './pages/UserProfile'
import { getAuthToken } from './helpers/localstorage'
import { getUserInfo } from './services/user'
import { UseAuth } from './components/context/AuthContext'
import { useLocation } from 'react-router-dom';
import { Navigate } from 'react-router-dom'

const WithoutAuth = ({ children }) => {
  const { user } = UseAuth();
  if (user) {
    return <Navigate to="/home" replace />;
  }
  return children;
}; 

function App() {
  const [count, setCount] = useState(0)

  const {setUser}=UseAuth()
   const fetchLoggedInUserInfo=async()=>{
              const token=getAuthToken();
              
                  const {data}=await getUserInfo(token)
                  console.log("data",data)
                  if(data.success){
                     setUser({
                name:data?.data?.user?.name,
                email:data?.data?.user?.email,
                userId:data?.data?.user?._id
              })
  
                  }
                  
               
  
          }
          useEffect(()=>{
            fetchLoggedInUserInfo()
          },[])
  

  return (
    <>

     
    <Routes>
      <Route path="/home" element={<WithAuth><Home/></WithAuth>}></Route>  
       <Route path="/" element={<Navigate to="/login" />} />/




        {/* <Route path="/home" element={<WithAuth><Home/></WithAuth>}></Route>   */}

      <Route path="/signup" element={<WithoutAuth><Signup/></WithoutAuth>}></Route>      
      <Route path="/login" element={<WithoutAuth><Login/></WithoutAuth>}></Route>
      <Route path="/create-post" element={<WithAuth><CreatePost/></WithAuth>}></Route>
      <Route path="/edit-post/:id" element={<WithAuth><CreatePost/></WithAuth>}></Route>
      <Route path="/user-profile" element={<WithAuth><UserProfile/></WithAuth>}></Route>
      

      <Route path="/my-posts" element={<WithAuth><Home/></WithAuth>}></Route>  

    </Routes>
  
    
  <ToastContainer/>
    
    </>
  )
}

export default App
