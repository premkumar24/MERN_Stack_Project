import { useContext, useEffect, useState } from "react"
import api from "../axios";
import { AuthContext } from "../context/authContext";
import { NotificationContext } from "../context/notificationContext";
import styles from './cart.module.css';
import TableGrid from "./TableGrid";
function Order() {

    const [order, setOrder] = useState([]);
    const { auth } = useContext(AuthContext);
    const { addNotification } = useContext(NotificationContext);
    const [isLoading, setIsLoading] = useState(false)
    const headers = ["Product Name", "Product Cost", "Quantity", "Ordered At"];

    useEffect(() => {
        setIsLoading(true)
        if (auth.userId)
            api.get(`order/${auth.userId}`).then((res) => {
                setIsLoading(false)
                setOrder(res.data.orders);
            }).catch((error) => {
                addNotification(error.message,"error");
            })
    }, [auth])


    return (
        <div>
            <h2>Order List</h2>
            <div className={styles.noOrders}>
                {order && !isLoading && order.length == 0 && <p>No Orders Yet !</p>}
            </div>
            {order && order.length > 0 && <TableGrid headers={headers} data={order} />}
        </div>
    )
}

export default Order