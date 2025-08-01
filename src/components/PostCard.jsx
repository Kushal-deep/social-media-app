import React, { useState ,useEffect} from "react";
import {
  FaComment,
  FaEdit,
  FaHeart,
  FaRegHeart,
  FaShare,
  FaTrash,
} from "react-icons/fa";
import { deletePost, likePost, UnLikePost } from "../services/Post";
import { getAuthToken } from "../helpers/localstorage";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { UseAuth } from "./context/AuthContext";
import CommentSection from "./CommentSection";
import { getCommentsByPostId } from "../services/comment";

const PostCard = ({ post, refech }) => {
  const navigate = useNavigate();
  const { user } = UseAuth();

  const [showcomment,setShowCommet]=useState(false)

  const [comments,setComments]=useState([])

  const handlePostDelete = async (id) => {
    try {
      const token = getAuthToken();
      const { data } = await deletePost(id, token);
      console.log({ data });

      if (!data.success) return;

      await refech();
      toast.success(data.message);
    } catch (error) {
      console.log("error", error);
      toast.error("someting went wrong!!");
    }
  };
  const handlePostEdit = (id) => {
    navigate(`/edit-post/${id}`);
  };

  const handleLike = async () => {
    const postId = post._id;
    const token = getAuthToken();

    try {
      const { data } = await likePost(postId, token);

      if (data.success) {
        await refech();
        toast.success(data.message);
      }
    } catch (error) {
      console.error("error", error);
      toast.error("something went wrong");
    }
  };

  const handleDisLike = async () => {
    const postId = post._id;
    const token = getAuthToken();

    try {
      const { data } = await UnLikePost(postId, token);

      if (data.success) {
        await refech();
        toast.success(data.message);
      }
    } catch (error) {
      console.error("error", error);
      toast.error("something went wrong");
    }
  };



      const fetchComments =async ()=>{
          try {
              const token=getAuthToken()
              const {data}=await getCommentsByPostId(post._id,token)
              console.log(data)
              setComments(data.data)
  
            
          } catch (error) {
              console.error("error",error)
              toast.error("Something went wrong")
              
          }
      }
      useEffect(()=>{
          fetchComments()
      },[])
  

  return (
    <div className="bg-[#ECE5D8] rounded-xl shadow-md p-4 mb-6 w-full sm:max-w-md md:max-w-xl">

      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#321b15] rounded-full"></div>
          <div className="text-sm text-[#321b15]">
            {/* <p className="font-semibold">Username</p> */}
            <p className="text-[10px] sm:text-xs md:text-sm text-[#6b4c41]">

              {post.createdAt.split("T")[0]}
            </p>
          </div>
        </div>
        {window.location.href.includes("/my-posts") && (
          <div className="flex gap-2 item-center">
            <FaTrash
              onClick={() => handlePostDelete(post._id)}
              className="text-[#a94438] hover:text-red-700 cursor-pointer"
            />

            <FaEdit
              onClick={() => handlePostEdit(post._id)}
              className="text-[#a94438] hover:text-red-700 cursor-pointer"
            />
          </div>
        )}
      </div>

      {/* Image */}
      {post?.image && (
        <div className="rounded-lg  overflow-hidden mb-3">
          <img
            src={post.image}
            alt="post"
           className="w-full h-48 sm:h-60 md:h-72 object-cover rounded-lg"
          />
        </div>
      )}

      {/* Caption */}
      {post?.text && (
        <p className="text-[#321b15] mb-3 whitespace-pre-line">{post.text}</p>
      )}

      {/* Actions */}
      <div className="flex flex-wrap gap-4 justify-around border-t pt-2 text-[#321b15] text-sm font-medium">

       

        <button type="button"
  className="hover:text-[#6b4c41] cursor-pointer flex"
  onClick={(e) => {
    e.preventDefault(); // ✅ Prevent default behavior
    post.likes.includes(user?.userId) ? handleDisLike() : handleLike();
  }}
>
  {post.likes.includes(user?.userId) ? <FaHeart/> : <FaRegHeart />}
  ({post.likesCount})
</button>


        <button type="button" className="hover:text-[#6b4c41] cursor-pointer">
          <FaComment  onClick={()=>setShowCommet((prev)=>!prev)}/>
        </button>
        <button type="button" className="hover:text-[#6b4c41] cursor-pointer">
          <FaShare />
        </button>
      </div>
     { showcomment && 
    ( 
    <div className="max-h-72 overflow-y-auto mt-2">
      <CommentSection postId={post._id} comments={comments} refetch={fetchComments}/>
    </div>
  )
     
     }
    </div>
  );
};

export default PostCard;
