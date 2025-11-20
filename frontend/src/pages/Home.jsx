import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import FileSharing from './FileSharing'; // ✅ Import FileSharing
import Navbar from './Navbar';

const Home = () => {
    const [loggedInUser, setloggedInUser] = useState('');
    const navigate = useNavigate();
    const [products, setproducts] = useState([]);

    useEffect(() => {
        setloggedInUser(localStorage.getItem('loggedInUser'));
    }, []);

    const handelLogout = (e) => {
        localStorage.removeItem('token');
        localStorage.removeItem('loggedInUser');
        toast.success('Logout successful!');
        setTimeout(() => {
            navigate('/login');
        });
    };

    const fetchProducts = async () => {
        try {
            const url = "http://localhost:3000/products";
            const headers = {
                headers: {
                    'Authorization': localStorage.getItem('token')
                }
            };
            const response = await fetch(url, headers);
            const result = await response.json();
            setproducts(result);
        } catch (err) {
            toast.error(err.message);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    return (
        <div>
            <Navbar/>
            <h1>
                Welcome, {loggedInUser} 
                <button onClick={handelLogout}>Logout</button>
            </h1>
{/* 
            <div>
                <h2>Products</h2>
                {products.length > 0 ? (
                    products.map((item, index) => (
                        <ul key={index}>
                            <li>{item.name}: {item.price}</li>
                        </ul>
                    ))
                ) : (
                    <p>No products found.</p>
                )}
            </div> */}

            {/* ✅ Add FileSharing component below */}
            <div>
                {/* <h2>File Sharing</h2> */}
                <FileSharing />
            </div>
        </div>
    );
};

export default Home;
