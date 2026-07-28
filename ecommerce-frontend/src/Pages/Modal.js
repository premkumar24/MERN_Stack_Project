import AddProduct from './AddProduct';
import styles from './product.module.css';

function Modal({ product, closeModal, removeProduct, action }) {
    const productObj = {"id":product.Id,"name":product.Name,"cost":product.Cost,"image":product.Image}
    return (
        <div className={styles.modal}>
            <div className={styles.modalContent}>
                {action == "delete" && <div>
                    <h3>Confirm Deletion</h3>
                    <p>Are you sure want to delete <strong>{product.Name}</strong> ?</p>
                    <button onClick={() => removeProduct(product)}>Yes, Delete</button>
                    <button onClick={closeModal}>Close</button>
                </div>}
                {action == "update" && <div><button onClick={closeModal}>X</button> <AddProduct productObj = {productObj} closeModal = {closeModal} action='Update'/></div>}
            </div>
        </div>
    )
}

export default Modal