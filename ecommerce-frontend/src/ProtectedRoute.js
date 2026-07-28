import { useContext } from "react"
import { AuthContext } from "./context/authContext"
import { Navigate, Outlet } from "react-router-dom";

const ProtectedRoute = () =>{
    const {auth} = useContext(AuthContext);

   return auth.name ? <Outlet/> : <Navigate to = "/login"/>
}

export default ProtectedRoute;