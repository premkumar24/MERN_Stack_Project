import { Children, createContext, useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

    //const [auth,setAuth] = useState({name:"",role:"",userId:""});
    const [auth, setAuth] = useState(() => {
        const token = localStorage.getItem("authToken");
        if (token) {
            const decodedToken = jwtDecode(token);
            return { name: decodedToken.name, userId: decodedToken.id, role: decodedToken.role }
        }
        else{
            return {name:"",role:"",userId:""}
        }
    })

    const setAuthenticated = (decodedToken) =>{
        setAuth((prevAuth)=>({...prevAuth,name: decodedToken.name, userId: decodedToken.id, role: decodedToken.role}));
    } 

    useEffect(() => {
        console.log("use effect in auth")
        const token = localStorage.getItem('authToken');
        var decodedToken = null;
        if (token) {
            decodedToken = jwtDecode(token);
            setAuth({ name: decodedToken.name, userId: decodedToken.id, role: decodedToken.role });
        }

    }, [])


    return (
        <AuthContext.Provider value={{ auth, setAuth , setAuthenticated }}>
            {children}
        </AuthContext.Provider>
    )
}