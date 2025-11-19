import React from "react";
import { MdOutlineShoppingBag } from "react-icons/md";
import { FaRegHeart } from "react-icons/fa";
import { Link } from "react-router-dom";

const TopNavBar = () => {
  return (
    <div className="container">
      <div className="top-nav">
        <div className="brand-name">
          <Link to="/" className="brand-link">Brand</Link>
        </div>
        <div className="cart">
          <Link to="/wishlist" className="wishList">
            <FaRegHeart />
          </Link>
          <Link to="/bag" className="bag">
            <MdOutlineShoppingBag />
          </Link>
        </div>
      </div>
      <div className="search">
        <input type="search" className="search-box" placeholder="search" />
        {/* <CiSearch className="search-icon"/> */}
      </div>
    </div>
  );
};

export default TopNavBar;
