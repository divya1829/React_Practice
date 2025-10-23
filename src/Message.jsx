import React, { useState } from 'react';
function Message(props) {
  // Using state to manage counter
  const [count, setCount] = useState(0);
  return (
    <div>
      <h2>{props.text}</h2> {/* Using prop */}
      <p>Current Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment +</button>
          </div>
  );
}
export default Message;

