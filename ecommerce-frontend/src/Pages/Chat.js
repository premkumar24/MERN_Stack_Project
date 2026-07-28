import { useContext, useEffect, useState } from "react";
import { SocketContext } from "../context/socketContext";
import { AuthContext } from "../context/authContext";
import api from "../axios";
import styles from './chat.module.css';

function Chat() {

    const { sendMessage, message } = useContext(SocketContext);
    const { auth } = useContext(AuthContext);
    const [senderId, setSenderId] = useState("");
    const [recieverId, setRecieverId] = useState("");
    const [selectedUser,setSelectedUser] = useState({});
    const [userList, setUserList] = useState([]);
    const [messages, setMessages] = useState([]);
    const [msg, setMsg] = useState("");

    useEffect(() => {
        if (auth.role != null && auth.role != "") {
            let role = auth.role;
            if (role != 'admin')
                getOldChats(auth.userId);
            else getDistinctChat();
        }
    }, [auth.role])

    useEffect(() => {
        if(auth.role != 'admin' || (auth.role == 'admin' && (message.SenderId == selectedUser._id || message.RecieverId == selectedUser._id)))
        setMessages((prevMsg) => [...prevMsg, message]);
    }, [message])

    const getOldChats = (senderId) => {

        api.get(`chat/${senderId}`).then((res) => {
            setMessages(res.data.chat);
            setSenderId(res.data.SenderId);
            setRecieverId(res.data.RecieverId);
        }).catch((error) => {
            console.log(error.message)
        })
    }

    const getDistinctChat = () => {
        api.get(`chat`).then((res) => {
            setUserList(res.data.users);
        }).catch((error) => {
            console.log(error.message)
        })
    }

    const selectUser = (user) => {
        setSelectedUser(user)
        getOldChats(user._id);
    }

    const sendText = () => {
        if (msg.trim())
            sendMessage(senderId, recieverId, msg);
        setMsg("");
    }

    return (
        <div className={styles.chatMain}>
            {auth && auth.role == 'admin' &&
                <div>
                    <aside className={styles.appSidebar}>
                        <ul>
                            {userList.map((items, index) => (
                                <li><a key={index} onClick={() => selectUser(items)}>{items.Name}</a></li>
                            ))}
                        </ul>
                    </aside>
                </div>
            }
            <div className={styles.chatContainer}>
                <div className={styles.chatBox}>
                    {messages.map((items, index) => (
                        <div>
                            {items && items.Message && <p key={index} className={items.SenderId == senderId ? styles.myMessage : styles.otherMessage}>{items.Message}</p>}
                        </div>
                    ))}
                </div>

                <div className={styles.chatInput}>
                    <input name="chat" value={msg} onChange={(e) => setMsg(e.target.value)} />
                    {senderId != '' && recieverId != '' && <button onClick={sendText}>Send</button>}
                </div>
            </div>
        </div>
    )
}

export default Chat;