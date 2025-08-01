import axios from "axios"
import { API_ENDPOINTS } from "./endpoints"
export const userSignup=(data)=>
    axios.post(API_ENDPOINTS.SIGN_UP,data)
export const userLogin=(data)=>axios.post(API_ENDPOINTS.LOGIN_IN,data)

export const userLogOut=(token)=>{
   return axios.delete(API_ENDPOINTS.LOG_Out,{
        headers:{
            Authorization: 'Bearer '+token
        }
    })
}
