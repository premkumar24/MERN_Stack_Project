import { useContext, useState } from "react"
import { useNavigate } from "react-router-dom";
import styles from './login.module.css';
import api from "../axios";
import { AuthContext } from "../context/authContext";
import { jwtDecode } from "jwt-decode";
import { NotificationContext } from '../context/notificationContext';


function Login() {

    const { auth, setAuth, setAuthenticated } = useContext(AuthContext);
    const [credentials, setCredentials] = useState({ "email": "", "password": "" });
    const [error, setError] = useState({ email: "", password: "" });
    const [message, setMessage] = useState("");

    const navigate = useNavigate();
    const { addNotification } = useContext(NotificationContext);

    const login = () => {
        
        api.post("auth/login", credentials).then((res) => {
            if (res.data.message.includes("Success")) {
                setMessage(res.data.message);
                addNotification(res.data.message, "success")
                localStorage.setItem('authToken', res.data.token);
                var decodedToken = jwtDecode(res.data.token);
                //setAuth({ name: decodedToken.name, userId: decodedToken.id, role: decodedToken.role });
                //setAuth((prevAuth)=>({...prevAuth,name: decodedToken.name, userId: decodedToken.id, role: decodedToken.role}));
                setAuthenticated(decodedToken);
                console.log("Auth " + JSON.stringify(auth));
                navigate("/product");
            } else {
                setMessage(res.data.message);
                addNotification(res.data.message, "error");
            }

        }).catch((error) => {
            console.log(error);
        })

    }

    const handleInput = (e) => {
        const { name, value } = e.target;
        setCredentials({ ...credentials, [name]: value });
        setError({ ...error, [name]: "" });
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        const validateObj = validateError();
        if (Object.keys(validateObj).length > 0) {
            setError(validateObj);
        }
        else {
            login();
        }
    }

    const validateError = () => {
        var errorObj = {};
        if (!credentials.email || !credentials.email.endsWith("@gmail.com")) errorObj.email = "Email must be valid";
        if (!credentials.password || credentials.password.length < 6) errorObj.password = "password must contain atleast 6 characters";
        return errorObj;
    }

    const isFormValid = !Object.values(error).some((error) => error) && Object.values(credentials).every((val) => val);

    return (
        <div className={styles.loginContainer}>
            <h2 className={styles.loginTitle}>Login</h2>
            <form onSubmit={handleSubmit}>
                <div className={styles.formGroup}>
                    <label>Email</label>
                    <input type="email" id="email" name="email" onChange={handleInput} placeholder="Enter your email" />
                    {error.email && <small className={styles.error}>Please enter a valid email address.</small>}
                </div>

                <div className={styles.formGroup}>
                    <label>Password</label>
                    <input type="password" id="password" name="password" onChange={handleInput} placeholder="Enter your password" />
                    {error.password && <small className={styles.error}>Please enter a password.</small>}
                </div>
                <button className={styles.btnSubmit} disabled={!isFormValid}>Login</button><br />
                {message && <small className={styles.success}>{message}</small>}
            </form>
        </div>
    )
}

export default Login