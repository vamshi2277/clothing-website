import React from "react";
import { RiAccountCircleLine } from "react-icons/ri";
import { Link } from "react-router-dom";

const BottomNavBar = () => {
  return (
    <div className="bottom-nav">
      <Link to="/">Brand</Link>
      <Link to="/clothing">Clothing</Link>
      <Link to="/footwear">Footwear</Link>
      <Link to="accessories">Accessories</Link>
      <Link to="/profile" className="profile">
<RiAccountCircleLine />
        {/* <span>profile</span> */}
      </Link>
    </div>
  );
};

export default BottomNavBar;
