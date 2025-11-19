import React from "react";
import { Link } from "react-router-dom";
import { RiAccountCircleLine } from "react-icons/ri";
import { MdOutlineShoppingBag } from "react-icons/md";
import { FaRegHeart } from "react-icons/fa";
const DesktopNav = () => {
  return (
    <div className="nav-desktop">
      <div className="nav-left">
        <Link to="/" id="nav-brand">
          Brand
        </Link>
        <Link to="/clothing">Clothing</Link>
        <Link to="/footwear">Footwear</Link>
        <Link to="/accessories">Accessories</Link>
        <Link to="/perfumes">Perfumes</Link>
      </div>
      <div className="nav-right">
        <input type="search" className="search-input" placeholder="Search" />
        <Link to="/wishlist" className="icon-link">
          <FaRegHeart />
          <span>Wishlist</span>
        </Link>
        <Link to="/bag" className="icon-link">
          <MdOutlineShoppingBag />
          <span>Cart</span>
        </Link>
        <Link to="/profile" className="icon-link">
          <RiAccountCircleLine />
          <span>Profile</span>
        </Link>
      </div>
    </div>
  );
};

export default DesktopNav;
