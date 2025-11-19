import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import Home from "./components/Home"
import Clothing from "./components/Clothing"
import FootWear from "./components/FootWear"
import Accessories from "./components/Accessories"
import Perfumes from "./components/Perfumes"
import Wishlist from "./components/Wishlist"
import Bag from "./components/Bag"
import Profile from "./components/Profile"
import NavBar from "./components/NavBar";

function App() {
  return(
    <BrowserRouter>
    <NavBar/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path="/clothing" element={<Clothing/>}/>
        <Route path="/footwear" element={<FootWear/>}/>
        <Route path="/accessories" element={<Accessories/>}/>
        <Route path="/perfumes" element={<Perfumes/>}/>
        <Route path="/wishlist" element={<Wishlist/>}/>
        <Route path="/bag" element={<Bag/>}/>
        <Route path="/profile" element={<Profile/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App;
