import { NavLink } from "react-router-dom";
import AppRouter from '../router';
import styles from './navbar.module.css';
import { AuthContext } from "../context/authContext";
import { useContext, useEffect, useState } from "react";
import Notification from "./Notification";
import { jwtDecode } from "jwt-decode";

function Navbar() {

    const { auth, setAuth } = useContext(AuthContext);

    const logout = () => {
        setAuth({ name: "", role: "", userId: "" });
        localStorage.clear();
    }

    const IsActiveClass = (isActive) => {
        return isActive ? styles.active : ""
    }

    useEffect(() => {
        console.log("Updating displayName:", auth.name);
        //setDisplayName(auth.name); 
    }, [auth]);


    return (
        <>
            <header className={styles.appHeader}>
                <div className={styles.container}>
                    <h1>E-Commerce</h1>
                    {auth && auth.name && <h2>Hi {auth.name} !</h2>}
                    <nav>
                        <NavLink to="/home" className={({ isActive }) => IsActiveClass(isActive)}>Home</NavLink>
                        <NavLink to="/cart" className={({ isActive }) => IsActiveClass(isActive)}>Cart</NavLink>
                        <NavLink to="/order" className={({ isActive }) => IsActiveClass(isActive)}>Orders</NavLink>
                        <NavLink to="/product" className={({ isActive }) => IsActiveClass(isActive)}>Products</NavLink>
                        {auth && auth.role == 'admin' && <NavLink to="/admin" className={({ isActive }) => IsActiveClass(isActive)}>Admin</NavLink>}
                        {auth && auth.name && <NavLink to="/chat" className={({ isActive }) => IsActiveClass(isActive)}>Customer Support</NavLink>}
                        {!auth.name && <NavLink to="/login" className={({ isActive }) => IsActiveClass(isActive)}>Login</NavLink>}
                        {!auth.name && <NavLink to="/register" className={({ isActive }) => IsActiveClass(isActive)}>Register</NavLink>}
                        {auth && auth.name && <NavLink to="/login" className={({ isActive }) => IsActiveClass(isActive)} onClick={logout}>Logout</NavLink>}

                    </nav >
                </div >
            </header >
            <div className={styles.appLayout}>
                <aside className={styles.appSidebar}>
                    <ul>
                        <li> <NavLink to="/home" className={({ isActive }) => IsActiveClass(isActive)}>Home</NavLink></li>
                        <li> <NavLink to="/cart" className={({ isActive }) => IsActiveClass(isActive)}>Cart</NavLink></li>
                        <li> <NavLink to="/order" className={({ isActive }) => IsActiveClass(isActive)}>Orders</NavLink></li>
                        <li>  <NavLink to="/product" className={({ isActive }) => IsActiveClass(isActive)}>Products</NavLink></li>
                        {auth && auth.role == 'admin' && <li> <NavLink to="/admin" className={({ isActive }) => IsActiveClass(isActive)}>Admin</NavLink></li>}
                        {!auth.name && <li>  <NavLink to="/login" className={({ isActive }) => IsActiveClass(isActive)}>Login</NavLink></li>}
                        {!auth.name && <li> <NavLink to="/register" className={({ isActive }) => IsActiveClass(isActive)}>Register</NavLink></li>}
                        {auth && auth.name && <li>  <NavLink to="/chat" className={({ isActive }) => IsActiveClass(isActive)}>Customer Support</NavLink></li>}
                    </ul>
                </aside>
                <main className={styles.appContent}>
                    <Notification></Notification>
                    <AppRouter></AppRouter>
                </main>
            </div>
            <footer className={styles.appFooter}>
                <p>&copy; 2025 E-Commerce. All Rights Reserved.</p>
            </footer>
        </>
    )
}

export default Navbar;