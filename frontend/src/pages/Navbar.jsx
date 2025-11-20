import React, { useEffect, useState } from 'react'
import styles from './Navbar.module.css'
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify'; // make sure you have this import


const Navbar = () => {
    const [loggedInUser, setloggedInUser] = useState('');
    const navigate = useNavigate();

    const handelLogout = (e) => {
        localStorage.removeItem('token');
        localStorage.removeItem('loggedInUser');
        toast.success('Logout successful!');
        setTimeout(() => {
            navigate('/login');
        });
    };
    useEffect(() => {
        setloggedInUser(localStorage.getItem('loggedInUser'));
    }, []);

    return (
        <div className={styles.nav}>
            <div className={styles.right}>
                <h1>Welcome, {loggedInUser} </h1>

            </div>
            <div className={styles.left}>
                <button onClick={handelLogout}>Logout</button>

            </div>
        </div>
    )
}

export default Navbar
