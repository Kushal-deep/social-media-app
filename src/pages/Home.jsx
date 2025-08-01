import React, { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import { getPost } from '../services/Post'
import { getAuthToken } from '../helpers/localstorage'
import PostCard from '../components/PostCard'
import { getMyPost } from '../services/Post'

const Home = () => {

      const [posts,setPosts]=useState([])
      const [loading,setLoading]=useState(false)

      const fetcherFunction= window.location.href.includes('/my-posts')?getMyPost:getPost

      const handleFetchPost= async ()=>{

        setLoading(true)
        try {
          const token =getAuthToken()
          const {data}= await fetcherFunction(token)

          if(data.success){
            setPosts(data.data)
          }
        } catch (error) {
          console.error("error",error)
          
        }finally{
          setLoading(false);
        }


      }

      useEffect(()=>{
handleFetchPost();
      },[fetcherFunction])


      if(!loading && posts && posts.length===0){
        return (
  <div className="h-screen flex items-center justify-center text-center text-gray-700">
    No posts found
  </div>
)

      }

      if(loading)return<div>Loading.....</div>

  return (
    <div>
       
       <div className="post-list flex flex-col justify-center items-center px-4 sm:px-8 md:px-12 lg:px-24">
          {/* {JSON.stringify(posts)} */}
          {posts?.map((post)=>(
            <PostCard post={post} key={post._id} refech={handleFetchPost}/>
          ))

          }

        </div>
    </div>
  )
}

export default Home