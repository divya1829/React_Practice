import React, { useState, useContext } from "react";
import { ProductContext } from "./ProductContext";
import "./Adddata.css";

function Adddata() {
  const { addProduct } = useContext(ProductContext);

  const [formData, setFormData] = useState({
    name: "",
    brand: "",
    price: "",
    size: "",
    description: "",
  });

  const [imagePath, setImagePath] = useState(null);

  // handle all text field changes
  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prevData) => ({ ...prevData, [id]: value }));
  };

  // handle image upload and preview
  const handleImage = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        setImagePath(reader.result);
      };
    }
  };

  // submit handler
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.price) {
      alert("Please enter product name and price!");
      return;
    }

    const newProduct = {
      ...formData,
      image: imagePath,
    };

    addProduct(newProduct);
    alert("✅ Product added successfully!");

    // clear the form after submit
    setFormData({
      name: "",
      brand: "",
      price: "",
      size: "",
      description: "",
    });
    setImagePath(null);
  };

  // clear button handler
  const handleClear = () => {
    setFormData({
      name: "",
      brand: "",
      price: "",
      size: "",
      description: "",
    });
    setImagePath(null);
  };

  return (
    <div className="form-container">
      <h1>Add Product</h1>

      <label>Name:</label>
      <input
        id="name"
        type="text"
        placeholder="Enter product name"
        value={formData.name}
        onChange={handleChange}
      />

      <label>Brand:</label>
      <input
        id="brand"
        type="text"
        placeholder="Enter brand"
        value={formData.brand}
        onChange={handleChange}
      />

      <label>Price:</label>
      <input
        id="price"
        type="text"
        placeholder="Enter price"
        value={formData.price}
        onChange={handleChange}
      />

      <label>Size:</label>
      <input
        id="size"
        type="text"
        placeholder="Enter size"
        value={formData.size}
        onChange={handleChange}
      />

      <label>Description:</label>
      <textarea
        id="description"
        placeholder="Enter description"
        value={formData.description}
        onChange={handleChange}
      ></textarea>

      <label>Upload Image:</label>
      <input type="file" accept="image/*" onChange={handleImage} />

      {imagePath && (
        <img
          src={imagePath}
          alt="Preview"
          style={{
            width: "120px",
            height: "120px",
            marginTop: "10px",
            borderRadius: "10px",
          }}
        />
      )}

      <div style={{ marginTop: "20px" }}>
        <button type="button" onClick={handleSubmit}>
          Submit
        </button>
        &nbsp;&nbsp;
        <button type="button" onClick={handleClear}>
          Clear
        </button>
      </div>
    </div>
  );
}

export default Adddata;