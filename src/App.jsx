import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Home from "./pages/Home"; // or your landing page
import Signup from "./pages/Signup";
// import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";

function App() {
  return (
    <Router>
      {/* <Navbar /> */}
      <Routes>
         <Route path="/" element={<Login />} />
        <Route path="/home" element={<Home />} />
         {/* <Route path="/product/:id" element={<ProductDetails products={products} />} /> */}
        {/* <Route path="/cart" element={<Cart />} /> */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </Router>
  );
}

export default App;
