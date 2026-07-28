import { useContext, useEffect, useState } from "react";
import api from "../axios";
import { NotificationContext } from '../context/notificationContext';
import { AuthContext } from "../context/authContext";
import styles from './cart.module.css';

function Cart() {

    const [cart, setCart] = useState([]);
    const { addNotification } = useContext(NotificationContext);
    const { auth, setAuth } = useContext(AuthContext);
    const [reload,setReload] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        setIsLoading((prevload) => !prevload);
        if (auth?.userId)
            api.get(`cart/${auth.userId}`).then((res) => {
                setCart(res.data.cartItems);
                setIsLoading((prevload) => !prevload);
            }).catch((error) => {
                addNotification(error.message,"error");
            })
    }, [auth?.userId,reload])

    const increaseQuantity = (cartItem) => {
        setCart((prevCart) => (
            prevCart.map((items) => (
                items.Id == cartItem.Id ? ({ ...items, Quantity: items.Quantity + 1 }) : (items)
            ))
        ))
    }

    const decreaseQuantity = (cartItems) => {
        setCart((prevCart) => (
            prevCart.map((items) => (
                items.Id == cartItems.Id ? ({ ...items, Quantity: Math.max(items.Quantity - 1, 1) }) : (items)
            ))
        ))
    }

    const getQuantity = () => {
        return cart.length;
    }

    const getPrice = () =>{
        var sum = 0;
        cart.forEach((items)=>{
            sum = sum + items.Cost * items.Quantity
        })
        return sum;
    }

    const removeCart = (id,obj) =>{
        setIsLoading((prevload) => !prevload);
        api.delete(`cart?id=${id}&obj=${obj}`).then((res)=>{
            addNotification(res.data.message,"success");
            setIsLoading((prevload) => !prevload);
            setReload((prevload)=>!prevload);
        }).catch((error)=>{
            setIsLoading((prevload) => !prevload);
            addNotification(error.message,"error");
        })
    }

    const checkOut = () =>{
        var obj = {
            "userId" : auth.userId,
            "orderItems" : cart,
            "TotalCost" : getPrice()
        }
        api.post("order",obj).then((res)=>{
            addNotification(res.data.message,"success");
            removeCart(auth.userId,"UserId")
            setReload((prevload)=>!prevload);
        }).catch((error)=>{
            addNotification(error.message,"error");
        })
    }

    return (
        <div className={styles.container}>
            <h3>Your Cart</h3>
            <div className={styles.gridShow}>
                <div className="col-md-8">
                    {!isLoading && cart && cart.length == 0 && <div className={styles.emptyCart}> No cart Items !</div>}
                    {isLoading && cart && cart.length == 0 && <div className={styles.emptyCart}> Loading ...</div>}
                    {cart.map((items, index) => (
                        <div key={index} className={styles.cartItem}>
                            <img src={"data:image/jpeg;base64," + items.Image} />
                            <div className={styles.itemDetails}>
                                <h3>{items.Name}</h3>
                                <p>Price : ₹ {items.Cost}</p>
                                <div className={styles.quantityControls}>
                                    <button onClick={() => decreaseQuantity(items)}>-</button>
                                    <span>{items.Quantity}</span>
                                    <button onClick={() => increaseQuantity(items)}>+</button>
                                </div>
                                <button className={styles.btnRemove} onClick={() => removeCart(items.Id,"Id")}>Remove</button>
                            </div>
                        </div>
                    ))}
                </div>
                {cart && cart.length > 0 && <div className={styles.colMd4}>
                    <h4>Order Summary</h4>
                    <p>Total Quantity : {getQuantity()}</p>
                    <p>Total Price : {getPrice()}</p>
                    <button className={styles.btnBuy} onClick={()=>checkOut()}>Proceed to CheckOut</button>
                </div>}
            </div>
        </div>
    )
}

export default Cart;