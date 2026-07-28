import { createContext, useContext, useEffect, useState } from "react";
import { io } from "socket.io-client";
import { NotificationContext } from "./notificationContext";
import { AuthContext } from "./authContext";

export const SocketContext = createContext();

export const SocketProvider = ({ children }) => {

    const [socket, setSocket] = useState(null);
    const [message, setMessage] = useState({});
    const { addNotification } = useContext(NotificationContext);
    const { auth } = useContext(AuthContext);

    useEffect(() => {
        const socketUrl = process.env.REACT_APP_SOCKET_URL;
        const socketConn = io(socketUrl)
        setSocket(socketConn);

        socketConn.on("connect", () => {
            console.log("A User connected");
        })

        socketConn.emit("userConnect", auth.userId);

        socketConn.on("recieveNotification", (notification) => {
            addNotification(notification,"info");
        })

        socketConn.on("recieveMessage", (message) => {
            setMessage(message);
        })

        return () => socketConn.disconnect();
    }, [auth])

    const sendMessage = (senderId, recieverId, message) => {
        if (socket)
            socket.emit("sendMessage", senderId, recieverId, message)
    }

    const sendNotification = (notification) => {
        if (socket)
            socket.emit("sendNotification", notification)
    }

   

    return (
        <SocketContext.Provider value={{ sendMessage, sendNotification, message }}>
            {children}
        </SocketContext.Provider>
    )
}