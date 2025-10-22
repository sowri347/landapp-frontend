import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import LandBuyingPage from "./pages/LandBuyingPage";
import CheckoutPage from "./pages/checkoutPage";
import PredictorPage from "./pages/PredictorPage";
import "./styles/styles.css";

function App() {
    const [cart, setCart] = useState([]);  // This tracks selected lands in the cart

    return (
        <Router>
            {/* Pass cart to Navbar */}
            <Navbar cart={cart} />

            <div className="container mt-4">
                <h1 className="mb-4 text-center">Land Buying Platform</h1>
                <Routes>
                    {/* ✅ Pass cart to HomePage */}
                    <Route path="/" element={<HomePage cart={cart} />} />

                    {/* Pass cart & setCart to LandBuyingPage and CheckoutPage */}
                    <Route path="/land" element={<LandBuyingPage cart={cart} setCart={setCart} />} />
                    <Route path="/checkout" element={<CheckoutPage cart={cart} setCart={setCart} />} />
                    <Route path="/predictor" element={<PredictorPage />} />
                </Routes>
            </div>
        </Router>
    );
}

export default App;
