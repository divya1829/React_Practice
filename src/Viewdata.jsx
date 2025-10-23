import React, { useContext, useEffect } from 'react';
// import { ProductContext } from '../context/ProductContext';
import { ProductContext } from './ProductContext';
import './Viewdata.css';

function Viewdata() {
  const { products } = useContext(ProductContext);

  useEffect(() => {
    console.log('Products:', products);
  }, [products]);

  return (
    <div className="view-container">
      <h1>Product List</h1>
      <div className="card-container">
        {products.length === 0 ? (
          <p>No products added yet.</p>
        ) : (
          products.map((product, index) => (
            <div key={index} className="card">
              <img src={product.image} alt={product.name} />
              <h3>{product.name}</h3>
              <p>₹ {product.price}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Viewdata;