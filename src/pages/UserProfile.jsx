import React, { useEffect, useState } from 'react'
import { getAuthToken } from '../helpers/localstorage'
import { toast } from 'react-toastify'
import { getUserInfo, updateUser } from '../services/user'

const UserProfile = () => {
        const [profile,setProfile]=useState({
            name:'',
            email:'',
            
        })

        const handleNameChange=(e)=>{
            setProfile({
                ...profile,
                name:e.target.value
            })
        }

        const fetchLoggedInUserInfo=async()=>{
            const token=getAuthToken();
            try {
                const {data}=await getUserInfo(token)
                console.log("data",data)
                if(data.success){
                    setProfile({
                ...profile,
                name:data.data.user.name,
                email:data.data.user.email,
                
            })

                }
                
            } catch (error) {
                toast.error("something went wrong!")
                
            }

        }



        useEffect(()=>{
            fetchLoggedInUserInfo()
        },[])

        const handleUpdateUser=async()=>{
            const token=getAuthToken();
            try {
                const {data}=await updateUser({name:profile.name},token)
                console.log("data",data)
                if(data.success){
              toast.success(data.message)
              await fetchLoggedInUserInfo()

                }
                
            } catch (error) {
                toast.error("something went wrong!")
                
            }

        }








  return (




<div className="bg-[#ECE5D8] p-4 rounded-lg shadow-md w-full max-w-md mx-auto mt-4">
  <div className="flex flex-col gap-3">
    <label className="text-[#321b15] font-medium">Name</label>
    <input
      type="text"
      name="name"
      value={profile.name}
      onChange={handleNameChange}
      className="w-full px-4 py-2 border border-[#ccc] rounded-md focus:outline-none focus:ring-2 focus:ring-[#321b15] text-[#321b15] bg-white"
    />

    <label className="text-[#321b15] font-medium">Email</label>
    <input
      type="text"
      name="email"
      value={profile.email}
      disabled
      className="w-full px-4 py-2 border border-[#ccc] rounded-md focus:outline-none focus:ring-2 focus:ring-[#321b15] text-[#321b15] bg-white"
    />

    <button
      onClick={handleUpdateUser}
      className="bg-[#321b15] text-white px-4 py-2 rounded-md hover:bg-[#4e3933] transition w-full"
    >
      Update
    </button>
  </div>
</div>


  )
}

export default UserProfile