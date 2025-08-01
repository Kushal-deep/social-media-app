export const saveToLocalStorage =(data,token='auth_token')=>{
    localStorage.setItem(token,data)

}

export const getAuthToken=(token='auth_token')=>{
   return localStorage.getItem(token)
}