import React from 'react';
import { Link } from 'react-router-dom';

function ThankYou() {
  return (
    <div>
      <h2>✅ Thank You!</h2>
      <p>Your form has been submitted successfully.</p>
      <Link to="/">Return to Home</Link>
    </div>
  );
}

export default ThankYou;