import axios from "axios"
import { API_ENDPOINTS } from "./endpoints"

export const getCommentsByPostId =(postId,token)=>axios.get(API_ENDPOINTS.GET_COMMETS_BY_POSTID(postId),{
    headers:{
        'Authorization':'Bearer '+token
    },
    

})

export const addComment =(postId,payload,token)=>axios.post(API_ENDPOINTS.ADD_COMMET(postId),payload,{
    headers:{
        'Authorization':'Bearer '+token
    },
    withCredentials:true

})

export const deleteComment =(commentId,token)=>axios.delete(API_ENDPOINTS.DeLETE_COMMET(commentId),{
    headers:{
        'Authorization':'Bearer '+token
    },
    withCredentials:true

})

