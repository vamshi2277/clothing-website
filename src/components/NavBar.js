import React from "react";
import TopNavBar from "./TopNavBar";
import BottomNavBar from "./BottomNavBar";
import DesktopNav from "./DesktopNav";
import "../Styles/Navbar.css";

const NavBar = () => {
  return (
    <>
      <div className="mobile-nav">
        <TopNavBar />
        <BottomNavBar />
      </div>
      <div className="desktop-nav">
        <DesktopNav />
      </div>
    </>
  );
};

export default NavBar;
