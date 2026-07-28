import api from "../axios";
import { useContext, useEffect, useState } from "react";
import styles from './product.module.css';
import { AuthContext } from '../context/authContext';
import { NotificationContext } from "../context/notificationContext";
import Modal from './Modal';

function Product() {

    const { addNotification } = useContext(NotificationContext);
    const { auth } = useContext(AuthContext);
    const [product, setProduct] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [reload, setReload] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState({});
    const [action, setAction] = useState("");

    var isLoading = false;

    const addToCart = (productItem) => {
        let obj = { "userId": auth.userId, "productId": productItem.Id, "quantity": productItem.quantity }
        api.post("cart", obj).then((res) => {
            addNotification(res.data.message,"success");
        }).catch((error) => {
            addNotification(error.message,"error");
        })
    }

    const increaseQuantity = (productId) => {
        setProduct((prevProduct) =>
            prevProduct.map((items) => items.Id == productId ? { ...items, quantity: items.quantity + 1 } : items)
        )
    }

    const decreaseQuantity = (productId) => {
        setProduct((prevProduct) => (
            prevProduct.map((items) => ((items.Id == productId) ? ({ ...items, quantity: (Math.max(items.quantity - 1), 1) }) : (items)))
        ))
    }

    const handleInputValue = (event, productId) => {
        const { value } = event.target;
        console.log("value " + value)
        setProduct((prevProduct) => (
            prevProduct.map((items) => ((items.Id == productId) ? ({ ...items, quantity: value }) : (items)))
        ))
    }

    const openDeleteModal = (productItem) => {
        setSelectedProduct(productItem);
        setAction("delete")
        setIsModalOpen(true);
    }

    const closeModal = () => {
        setIsModalOpen(false);
        setAction("")
        setSelectedProduct({});
    }

    const removeProduct = (productItem) => {
        setIsModalOpen(false);
        api.delete(`product/${productItem.Id}`).then((res) => {
            addNotification(res.data.message,"success");
            setSelectedProduct({});
            setReload((prevReload) => !prevReload)
        }).catch((error) => {
            addNotification(error.message,"error");
            setSelectedProduct({});
        })

    }

    const openUpdateModal = (productItem) => {
        if (auth.role == "admin") {
            setSelectedProduct(productItem);
            setAction("update");
            setIsModalOpen(true);
        } else { ; }
    }

    useEffect(() => {
        const fetchProduct = () => {
            isLoading = true
            api.get("product").then((res) => {
                let products = res.data.products;
                products = products.map((items) => (
                    { ...items, quantity: 1 }
                ))
                setProduct(products);
                isLoading = false
            })
                .catch((error) => {
                    console.log(error);
                    isLoading = false
                })
        }
        fetchProduct();
    }, [reload])


    return (
        <div className={styles.productGridContainer}>
            {isLoading &&
                <div className={styles.loadingSpinner}>
                    <p>Loading products...</p>
                </div>
            }
            {!isLoading && product.length > 0 &&
                <div className={styles.productGrid}>
                    {product.map((items) => (
                        <div className={styles.productCard} key={items.Id}>
                            <img src={'data:image/png;base64,' + items.Image} className={styles.productImage} onClick={() => openUpdateModal(items)} alt={items.Name} />
                            <h3 className={styles.productTitle}>{items.Name}</h3>
                            <p className={styles.productPrice}>$ {items.Cost.toFixed(2)}</p>
                            <div className={styles.quantitySelector}>
                                <button onClick={() => decreaseQuantity(items.Id)}>-</button>
                                <input type="number" onChange={(e) => handleInputValue(e, items.Id)} value={items.quantity} />
                                <button onClick={() => increaseQuantity(items.Id)}>+</button>
                            </div>
                            <button className={styles.btnAddToCart} onClick={() => addToCart(items)}>Add to Cart</button>
                            {auth && auth.role == 'admin' && <button onClick={() => openDeleteModal(items)} className={styles.deleteBtn}>🗑️</button>}
                        </div>
                    ))}
                </div>
            }
            {isModalOpen && <Modal product={selectedProduct} closeModal={closeModal} removeProduct={removeProduct} action={action} />}
        </div>
    )
}

export default Product;