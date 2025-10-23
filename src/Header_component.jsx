import React from "react";
import { useNavigate } from "react-router-dom";
import './Header_component.css';

const Header_component = () => {
  const navigate = useNavigate();

  return (
    <div className="parent">
      <div className="child">
        <div className="addData">
          <button onClick={() => navigate('/add-data')}>Add Data</button>
        </div>
        <div className="viewData">
          <button onClick={() => navigate('/view-data')}>View Data</button>
        </div>
      </div>
    </div>
  );
};

export default Header_component;