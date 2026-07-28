import { createContext, useState } from "react";

export const NotificationContext = createContext();

export const NotificationProvider = ({ children }) => {
    const [notifications, setNotifications] = useState([]);
    
    const addNotification = (message,type) => {
        setNotifications((prev)=>[...prev,{message,type}]);

        setTimeout(()=>{
            setNotifications((prev)=>prev.filter((items)=>items.message!==message))
        },3000)

    }
    return (
        <NotificationContext.Provider value = {{notifications,addNotification}}>
            {children}
        </NotificationContext.Provider>
    )
}