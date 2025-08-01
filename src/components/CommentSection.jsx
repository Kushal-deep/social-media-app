import React, { useEffect, useState } from 'react'
import { FaTrash } from 'react-icons/fa'
import { toast } from 'react-toastify'
import { getAuthToken } from '../helpers/localstorage'
import { addComment, deleteComment } from '../services/comment'

const CommentSection = ({postId,comments,refetch}) => {
    const[input,setInput]=useState('')
    


    const handleDelete=async(commentId)=>{

         try {
            const token=getAuthToken()
            const {data}=await deleteComment(commentId,token)
            console.log(data)

            if(data.success){
                await refetch()
                toast.success(data.message)
            }
            
        } catch (error) {
            console.error("error",error)
            toast.error("Something went wrong")
            
        }

    }
const getInitials=(name)=>name.split(' ')?.map((elem)=>elem[0])?.join('')


    const handleAddComment=async ()=>{
        if(!input){
            toast.error("please enter a comment");
            return;
        };
        try {
            const token=getAuthToken()
            const {data}=await addComment(postId,{text:input},token)
            console.log(data)

            if(data.success){
                await refetch()
                toast.success(data.message)
            }
            
        } catch (error) {
            console.error("error",error)
            toast.error("Something went wrong")
            
        }

    }
  return (

<div className="comment-section bg-[#ECE5D8] p-4 rounded-lg mt-4 shadow-md w-full max-w-2xl mx-auto">

  {/* All Comments */}
  {
    comments.map((comment) => (
      <div key={comment._id} className="comment-item flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 sm:gap-4 mb-4">
        <div className="flex items-start gap-3 w-full">
          <div className="user-avatar comment-initials w-10 h-10 min-w-[2.5rem] bg-[#321b15] text-white flex items-center justify-center rounded-full font-semibold text-sm">
            <span>{getInitials(comment?.user?.name)}</span>
          </div>
          <div className="flex-1">
            <p className="text-sm text-[#321b15] break-words">{comment.text}</p>
          </div>
        </div>
        <FaTrash 
          onClick={() => handleDelete(comment._id)} 
          className="text-[#a94438] hover:text-red-700 cursor-pointer self-end sm:self-auto" 
        />
      </div>
    ))
  }

  {/* Comment Input */}
  <div className="commet-input-wrapper flex flex-col sm:flex-row gap-2 mt-2">
    <input
      type="text"
      placeholder="Add a comment"
      value={input}
      onChange={(e) => setInput(e.target.value)}
      className="flex-1 px-3 py-2 border border-[#ccc] rounded-md focus:outline-none focus:ring-2 focus:ring-[#321b15] w-full sm:w-auto"
    />
    <button
      type="submit"
      onClick={handleAddComment}
      className="bg-[#321b15] text-white px-4 py-2 rounded-md hover:bg-[#4e3933] transition w-full sm:w-auto"
    >
      Send
    </button>
  </div>
</div>



  )
}

export default CommentSection