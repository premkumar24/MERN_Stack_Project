import { use, useContext, useEffect, useState } from "react";
import api from "../axios";
import { Navigate, useNavigate } from "react-router-dom";
import styles from './Register.module.css';
import { NotificationContext } from "../context/notificationContext";

function Register() {
    const [user, setUser] = useState({ name: "", email: "", password: "", phone: "", address: "" });
    const [error, setError] = useState({ name: "", email: "", password: "", phone: "", address: "" });
    const [isTouch, setIsTouch] = useState({ name: false, email: false, password: false, phone: false, address: false });
    const { addNotification } = useContext(NotificationContext);
    const [message, setMessage] = useState("");
    const navigate = useNavigate();

    const handleInput = (e) => {
        const { name, value } = e.target;
        setUser({ ...user, [name]: value });
        setError({ ...error, [name]: "" });
        setIsTouch({ ...isTouch, [name]: true });
        if (user.password.length < 5 && e.target.name == "password") {
            setError({ ...error, [name]: "Password must contain minimum 6 characters" });
        }
    }

    const handleRegister = () => {

        api.post("auth/register", user).then((res) => {
            setMessage(res.data.message);
            if(res.data.message.includes("Success")){
                addNotification(res.data.message, "success");
                navigate("/login");
            }
            else{
                addNotification(res.data.message, "error");
            }
            
        })
            .catch((error) => {
                addNotification(error.message, "error");
            })


    }

    const validateError = () => {
        var errorObj = {};
        if (!user.name) errorObj.name = "Name is mandatory";
        if (user.name.length < 4) errorObj.name = "Name must contain 4 characters";
        if (!user.email) errorObj.email = "Name is mandatory";
        if (!user.email.endsWith("@gmail.com")) errorObj.email = "Domain is missing";
        if (!user.password) errorObj.password = "Password is mandatory";
        if (user.password.length < 6) errorObj.password = "Password must contain minimum 6 characters";
        return errorObj;
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        const errorInfo = validateError();
        if (Object.keys(errorInfo).length > 0) {
            setError({ errorInfo });
        } else {
            handleRegister();
        }
    }

    const isFormValid = !Object.values(error).some((err) => err) && Object.values(user).every((field) => field)

    return (
        <div className={styles.registerContainer}>
            <h2 className={styles.registerTitle}>Register</h2>
            <form onSubmit={handleSubmit}>

                <div className={styles.formGroup}>
                    <label >Full Name</label>
                    <input type="text" id="name" name="name" value={user.name} onChange={handleInput} placeholder="Enter your full name" />
                    {isTouch.name && user.name.length < 4 && <small className={styles.error}>Name must be atleast 4 characters</small>}
                </div>

                <div className={styles.formGroup}>
                    <label>Email</label>
                    <input type="email" id="email" name="email" value={user.email} onChange={handleInput} placeholder="Enter your Email" />
                    {isTouch.email && !user.email.endsWith("@gmail.com") && <small className={styles.error}>Email must be valid</small>}
                </div>

                <div className={styles.formGroup}>
                    <label>Phone</label>
                    <input type="tel" id="phone" name="phone" value={user.phone} onChange={handleInput} placeholder="Enter your Phone Number" />
                    {isTouch.phone && user.phone.length < 10 && <small className={styles.error}>Phone Number must be valid</small>}
                </div>

                <div className={styles.formGroup}>
                    <label>Address</label>
                    <input type="text" id="address" name="address" value={user.address} onChange={handleInput} placeholder="Enter your Address" />
                    {isTouch.address && user.address.length < 10 && <small className={styles.error}>Address must have atleast 10 letters</small>}
                </div>

                <div className={styles.formGroup}>
                    <label>Password</label>
                    <input type="password" id="password" name="password" value={user.password} onChange={handleInput} placeholder="Enter your Password" />
                    {isTouch.password && user.password.length < 6 && <small className={styles.error}>Password must have atleast 6 characters</small>}
                </div>

                <button type="submit" className={styles.btnSubmit} disabled={!isFormValid}>Register</button><br />
                {message && <small className={styles.success}>{message}</small>}
            </form>
        </div>
    );
}

export default Register;