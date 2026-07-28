import { useContext } from "react";
import { NotificationContext } from "../context/notificationContext";
import styles from './notification.module.css'

function Notification() {
    const { notifications } = useContext(NotificationContext);

    return (

        <>
            {notifications && notifications[0] && <div className={`${styles.notification} ${styles[notifications[0].type]}`}>{notifications[0].message}</div >}
        </>

    )
}

export default Notification;