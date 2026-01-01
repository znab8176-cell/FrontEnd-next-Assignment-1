'use client'

import { useState } from 'react';
import '@/components/AddProduct.css';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';

function AddProduct() {
  const [product, setProduct] = useState({ title: '', price: '', image: '' });
  const [status, setStatus] = useState(null);
  const router = useRouter();
  const auth = useAuth();

  const handleChange = (e) => setProduct({ ...product, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('saving');
    try {
      const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:5000'}/api/products`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({ title: product.title, price: Number(product.price), image: product.image }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus({ error: data.message || 'Failed to create product' });
        return;
      }
      setStatus('saved');
      setTimeout(() => router.push('/products'), 800);
    } catch (err) {
      setStatus({ error: err.message });
    }
  };

  return (
    <div className="addproduct-page">
      <div className="addproduct-card">
        <h2>Add New Product</h2>
        
        {status === 'saved' && <div className="success">Product saved (demo)</div>}

        <form onSubmit={handleSubmit} className="addproduct-form">
          <label>
            Title
            <input name="title" value={product.title} onChange={handleChange} required />
          </label>
          <label>
            Price
            <input name="price" value={product.price} onChange={handleChange} required />
          </label>
          <label>
            Image URL
            <input name="image" value={product.image} onChange={handleChange} placeholder="https://..." />
          </label>

          <div className="actions">
            <button className="btn btn-primary" type="submit">Save Product</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddProduct;

