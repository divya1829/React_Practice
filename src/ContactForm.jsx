import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function ContactForm() {
  const [name, setName] = useState('');
  const navigate = useNavigate(); // 1. Initialize the navigate function

  const handleSubmit = (event) => {
    event.preventDefault();
    if (name.trim() === '') {
      alert('Please enter your name!');
      return;
    }
    
    // Process the form data (e.g., send it to an API)
    console.log('Form submitted with name:', name);
    
    // 2. Redirect the user to the "/thank-you" route
    navigate('/thank-you'); 
  };

  return (
    <div>
      <h2>Contact Form</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Name: </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{ marginLeft: '10px', padding: '5px' }}
          />
        </div>
        <button type="submit" style={{ marginTop: '15px' }}>
          Submit
        </button>
      </form>
    </div>
  );
}

export default ContactForm;