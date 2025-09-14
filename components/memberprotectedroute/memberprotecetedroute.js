import Cookies from "js-cookie"
import {jwtDecode} from "jwt-decode"
import { Navigate } from "react-router-dom"
export const MemberProtectedRoute=({children})=>{
    
const token=Cookies.get("jwtToken")
    if (token){
        const jwtToken=jwtDecode(token)
        if (jwtToken.role==="Member")
        return children
        
    }
    else{
        return <Navigate to="/" replace/>
    }

}