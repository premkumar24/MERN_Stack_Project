import axios from "axios";
import { jwtDecode } from "jwt-decode";
import { useNavigate } from "react-router-dom";
import { NotificationContext } from "./context/notificationContext";
import { useContext } from "react";


const api = axios.create({
    baseURL: process.env.REACT_APP_API_BASE_URL
});

//const navigate = useNavigate();
//export const setUpInterceptor = (navigate,addNotification) =>{
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('authToken');
        if (config.url.includes("login") || config.url.includes("register")) {
            return config;
        }
        else {
            if (token != null && token !="" && token !=undefined) {
                const decoded = jwtDecode(token);
                const expiryTime = decoded.exp * 1000;
                const currenTime = Date.now();
                if (currenTime > expiryTime) {
                    localStorage.clear();
                    const navigate = useNavigate();
                    const { addNotification } = useContext(NotificationContext);
                    //addNotification("Token Expired !","error");
                    //navigate("/login");
                    return;
                }
                else {
                    config.headers['Authorization'] = `Bearer ${token}`;
                    return config;
                }
            }
            else{
                console.log("Invalid Token")
                //addNotification("Denied Access !","error");
                //navigate("/login");
                return;
            }
        }
        
    },
    (error) => {
        return Promise(error);
    }
)
//}

export default api;