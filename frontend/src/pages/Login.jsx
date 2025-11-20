import React, { useState } from 'react';
import styles from './Auth.module.css';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
    const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();


    if (!formData.email || !formData.password ) {
        toast.error('Please fill in all fields!');
        return;
    }

    try {
        const url = "http://localhost:3000/auth/login";
        const response = await fetch(url, {
            method: "POST",
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                email: formData.email,
                password: formData.password,
            })
        });

        const result = await response.json();
        console.log('Status:', response.status);
        console.log('Result:', result);

        if (response.ok) {
            toast.success('Signup successful!');
            localStorage.setItem('token', result.jwtToken);
            localStorage.setItem('loggedInUser', result.Firstname);
            setTimeout(() => {
                navigate('/home');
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
      <h2>Login</h2>
      <form onSubmit={handleSubmit} className={styles.form}>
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
        <button type="submit" className={styles.button}>Login</button>
      </form>
    </div>
  );
};

export default Login;
