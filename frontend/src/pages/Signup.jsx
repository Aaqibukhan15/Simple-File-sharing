import React, { useState } from 'react';
import styles from './Auth.module.css';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useNavigate } from 'react-router-dom';

const Signup = () => {
    const [formData, setFormData] = useState({
        firstname: '',
        lastname: '',
        email: '',
        password: '',
        number: ''
    });
    const navigate = useNavigate();
    const handleChange = (e) => {
        // const {name,value} =e.target;
        // console.log(name,value)
        // const copysignup = [...formData];
        // copysignup[name] = value;
        // setFormData(copysignup)
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };
const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.firstname || !formData.lastname || !formData.email || !formData.password || !formData.number) {
        toast.error('Please fill in all fields!');
        return;
    }

    try {
        const url = "http://localhost:3000/auth/signup";
        const response = await fetch(url, {
            method: "POST",
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                Firstname: formData.firstname,
                Lastname: formData.lastname,
                email: formData.email,
                password: formData.password,
                number: formData.number
            })
        });

        const result = await response.json();
        console.log('Status:', response.status);
        console.log('Result:', result);

        if (response.ok) {
            toast.success('Signup successful!');
            setTimeout(() => {
                navigate('/login');
            }, 1000);
        } else {
            // if backend sends detailed validation errors
            if (result.error && result.error.details && result.error.details.length > 0) {
                // show first validation message
                toast.error(result.error.details[0].message);
            } else if (result.message) {
                toast.error(result.message);
            } else {
                toast.error('Signup failed');
            }
        }

    } catch (err) {
        toast.error('Server error: ' + err.message);
    }
};



    return (
        <div className={styles.container}>
            <h2>Signup</h2>
            <form onSubmit={handleSubmit} className={styles.form}>
                <input
                    type="text"
                    name="firstname"
                    placeholder="First Name"
                    value={formData.firstname}
                    onChange={handleChange}
                    className={styles.input}
                />
                <input
                    type="text"
                    name="lastname"
                    placeholder="Last Name"
                    value={formData.lastname}
                    onChange={handleChange}
                    className={styles.input}
                />
                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleChange}
                    className={styles.input}
                />
                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={formData.password}
                    onChange={handleChange}
                    className={styles.input}
                />
                <input
                    type="text"
                    name="number"
                    placeholder="Phone Number"
                    value={formData.number}
                    onChange={handleChange}
                    className={styles.input}
                />
                <button type="submit" className={styles.button}>Signup</button>
            </form>
        </div>
    );
};

export default Signup;
