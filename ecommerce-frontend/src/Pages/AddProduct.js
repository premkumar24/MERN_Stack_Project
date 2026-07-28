import { use, useContext, useState } from "react"
import styles from './addProduct.module.css';
import { NotificationContext } from "../context/notificationContext";
import { Navigate, useNavigate } from "react-router-dom";
import { SocketContext } from "../context/socketContext";
import api from "../axios";

function AddProduct({ action = "Add", productObj = { "id": "", "name": "", "cost": "", "image": "" }, closeModal }) {

    const [product, setProduct] = useState(productObj);
    const [selectedFile, setSelectedFile] = useState(null);
    const { addNotification } = useContext(NotificationContext);
    const { sendNotification } = useContext(SocketContext);

    const navigate = useNavigate();

    const handleInput = (event) => {
        const { value, name } = event.target;
        console.log("value " + value);
        console.log("name " + name);
        setProduct((prevProd) => (
            { ...prevProd, [name]: value }
        ))
    }

    const uploadFile = (event) => {
        const file = event.target.files[0];
        setSelectedFile(file);
        setProduct((prev) => ({ ...prev, "image": event.target.files[0].name }))
    }

    const handleSubmit = (e, action) => {
        e.preventDefault();
        console.log(selectedFile);
        const formData = new FormData();
        if (productObj.id != "" && productObj.id != null && action == "Update")
            formData.append("id", productObj.id);
        formData.append("name", product.name);
        formData.append("cost", product.cost);
        formData.append("image", selectedFile);
        if (action == "Add")
            api.post("product/addProduct", formData).then((res) => {
                addNotification(res.data.message,"success");
                sendNotification("A new Product has added !");
                navigate("/product");
            }).catch((error) => {
                addNotification(error.message,"error");
            })
        else
            api.put("product", formData).then((res) => {
                closeModal();
                addNotification(res.data.message,"success");
                navigate("/product");
            }).catch((error) => {
                addNotification(error.message,"error");
            })
    }

    return (
        <div className={styles.addProductContainer}>
            <h2>{action} Product</h2>
            <form onSubmit={(e) => handleSubmit(e, action)}>
                <div className={styles.formGroup}>
                    <label>Name</label>
                    <input name="name" value={product.name} type="text" onChange={(e) => handleInput(e)} />
                </div>

                <div className={styles.formGroup}>
                    <label>Cost</label>
                    <input name="cost" value={product.cost} type="number" onChange={(e) => handleInput(e)} />
                </div>

                <div className={styles.formGroup}>
                    <label>Image</label>
                    <input name="image" value={product.Image} type="file" onChange={(e) => uploadFile(e)} />
                </div>
                <button className={styles.btnSubmit} >{action} Product</button>
            </form>
        </div>
    )
}

export default AddProduct